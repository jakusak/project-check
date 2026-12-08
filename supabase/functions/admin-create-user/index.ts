import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return json({ error: "Account service unavailable" }, 500);
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: { user: caller }, error } = await admin.auth.getUser(authorization.slice(7));
  if (error || !caller) return json({ error: "Unauthorized" }, 401);
  const { data: roles, error: roleError } = await admin.from("user_roles")
    .select("role").eq("user_id", caller.id).in("role", ["admin", "super_admin"]);
  if (roleError || !roles?.length) return json({ error: "Admin access required" }, 403);
  const body = await req.json().catch(() => null);
  if (typeof body?.email !== "string") return json({ error: "Email is required" }, 400);
  const email = body.email.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Valid email is required" }, 400);
  const { data: existing, error: lookupError } = await admin.from("profiles").select("id").eq("email", email).maybeSingle();
  if (lookupError) return json({ error: "Unable to check account" }, 500);
  let userId = existing?.id;
  if (!userId) {
    const { data, error: createError } = await admin.auth.admin.createUser({ email, email_confirm: false });
    if (createError || !data.user) return json({ error: createError?.message ?? "Unable to create account" }, 400);
    userId = data.user.id;
  }
  const { error: assignmentError } = await admin.from("user_roles").upsert({ user_id: userId, role: "user" }, { onConflict: "user_id,role" });
  if (assignmentError) return json({ error: "Account created but role assignment failed" }, 500);
  return json({ success: true, user_id: userId, password_setup_required: true });
});