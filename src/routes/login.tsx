import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, LockKeyhole } from "lucide-react";

import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Acesso administrativo | RanchoFácil" },
      { name: "description", content: "Acesso protegido à gestão do RanchoFácil." },
      { property: "og:title", content: "Acesso administrativo | RanchoFácil" },
      { property: "og:description", content: "Acesso protegido à gestão do RanchoFácil." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setMessage("E-mail ou senha não conferem. Tente novamente.");
      return;
    }
    setMessage("Acesso confirmado. A liberação do perfil de administrador será concluída na próxima etapa.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-hero px-5 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" /> Voltar ao site</Link>
        <div className="rounded-3xl border bg-card p-7 shadow-xl shadow-primary/10 sm:p-9">
          <Brand />
          <span className="mt-8 flex size-11 items-center justify-center rounded-xl bg-secondary text-primary"><LockKeyhole className="size-5" /></span>
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight">Área administrativa</h1>
          <p className="mt-2 text-sm text-muted-foreground">Entre com o e-mail e a senha da sua conta.</p>
          <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
            <div><Label htmlFor="email" className="mb-2">E-mail</Label><Input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.currentTarget.value)} className="h-12 rounded-xl" /></div>
            <div><Label htmlFor="password" className="mb-2">Senha</Label><Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.currentTarget.value)} className="h-12 rounded-xl" /></div>
            {message && <p className="rounded-xl bg-muted p-3 text-sm text-muted-foreground" role="status">{message}</p>}
            <Button type="submit" disabled={loading} className="h-12 w-full rounded-xl font-bold">{loading ? "Entrando..." : "Entrar"}</Button>
          </form>
        </div>
      </div>
    </main>
  );
}
