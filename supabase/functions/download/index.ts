// Vérifie le paiement auprès de Stripe, puis renvoie des liens de téléchargement valables 10 minutes.
// Secret à définir dans Supabase : STRIPE_KEY (clé restreinte, lecture seule).
import { createClient } from "npm:@supabase/supabase-js@2";

// Lien de paiement Stripe -> dossier du coffre « apps » (bac à sable)
const LINKS: Record<string, string> = {
  plink_1Ut0Me0NAojNdDOV5eOpw5j0: "mindflow-studio",
  plink_1Ut0Mi0NAojNdDOVo0rcMS0Z: "bud-premium",
  plink_1Ut0Mj0NAojNdDOVIPwhfhbt: "carta-studio-pro",
  plink_1Ut0Mk0NAojNdDOVRxGouZzb: "mg-tracker",
  plink_1Ut0Mm0NAojNdDOVz8rilL8D: "lawnnotifier",
  plink_1Ut0Mn0NAojNdDOVnmmxQkqc: "orkestral",
  plink_1Ut0Mp0NAojNdDOV6twPuStD: "orkestral",
  plink_1Ut0Mq0NAojNdDOV32RS1d8s: "lumina-tv",
  plink_1Ut0Ms0NAojNdDOVampoRrks: "lumina-tv",
};

const head = {
  "Access-Control-Allow-Origin": "https://lahbib-colab.github.io",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};
const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: head });

Deno.serve(async (req) => {
  if (req.method !== "GET") return reply(405, { error: "method" });
  const id = new URL(req.url).searchParams.get("session_id") ?? "";
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(id)) return reply(400, { error: "session" });

  const key = Deno.env.get("STRIPE_KEY");
  if (!key) return reply(503, { error: "not_configured" });

  const r = await fetch(
    `https://api.stripe.com/v1/checkout/sessions/${id}?expand[]=subscription&expand[]=payment_intent.latest_charge`,
    { headers: { Authorization: `Bearer ${key}` } },
  );
  if (r.status === 404) return reply(404, { error: "session" });
  if (!r.ok) {
    console.error("stripe", r.status, await r.text());
    return reply(502, { error: "stripe" });
  }
  const s = await r.json();
  const app = LINKS[s.payment_link];
  const paid = s.status === "complete" && s.payment_status !== "unpaid";
  const active = s.mode !== "subscription" || ["active", "trialing"].includes(s.subscription?.status);
  const refunded = s.payment_intent?.latest_charge?.refunded === true;
  if (!app || !paid || !active || refunded) return reply(403, { error: "unpaid" });

  const store = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!).storage.from("apps");
  const { data: list, error } = await store.list(app);
  if (error) return reply(500, { error: "storage" });

  const files = [];
  for (const f of list.filter((f) => f.id && !f.name.startsWith("."))) {
    const { data } = await store.createSignedUrl(`${app}/${f.name}`, 600, { download: true });
    if (data) files.push({ name: f.name, url: data.signedUrl });
  }
  return reply(200, { app, files });
});
