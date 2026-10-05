import { FormEvent, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import { isAdmin } from "@/lib/admin";
import { supabase, hasSupabaseConfig } from "@/lib/supabase";

export const Route = createFileRoute("/admin/login")({ component: Login });

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault(); setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setLoading(false); return toast.error(`Falha no login: ${error.message}`); }
    if (!(await isAdmin())) { await supabase.auth.signOut(); setLoading(false); return toast.error("Login aceito, mas esta conta não está cadastrada em admin_users no Supabase."); }
    setLoading(false); toast.success("Login realizado."); navigate({ to: "/admin/dashboard" });
  }

  return <main className="flex min-h-screen items-center justify-center bg-[#080808] px-4 text-white"><div className="w-full max-w-md">
    <div className="mb-8 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black"><LockKeyhole className="h-5 w-5" /></div><h1 className="mt-5 text-3xl font-black">Painel administrativo</h1><p className="mt-2 text-sm text-zinc-500">Acesso restrito à equipe.</p></div>
    {!hasSupabaseConfig && <div className="mb-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200">Configure as variáveis do Supabase antes de entrar.</div>}
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-white/10 bg-white/[.03] p-6">
      <label className="block text-sm">E-mail<input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-white/30" /></label>
      <label className="block text-sm">Senha<input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-white/30" /></label>
      <button disabled={loading || !hasSupabaseConfig} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 font-bold text-black disabled:opacity-40">{loading ? "Entrando..." : "Entrar"} <ArrowRight className="h-4 w-4" /></button>
    </form>
  </div></main>;
}
