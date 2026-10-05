import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Laptop,
  MessageCircle,
  Package,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const services = [
  {
    icon: Smartphone,
    title: "Compra e venda",
    text: "Celulares, iPhones e eletrônicos novos e usados, com opções para diferentes perfis e bolsos.",
  },
  {
    icon: Wrench,
    title: "Conserto e manutenção",
    text: "Assistência para smartphones, computadores e notebooks, com atendimento especializado.",
  },
  {
    icon: RefreshCw,
    title: "Troca e avaliação",
    text: "Avalie seu aparelho e veja as possibilidades de troca por outro dispositivo.",
  },
  {
    icon: ShieldCheck,
    title: "Acessórios e proteção",
    text: "Capinhas, películas, carregadores e acessórios para deixar seu aparelho protegido.",
  },
  {
    icon: Package,
    title: "Venda parcelada",
    text: "Facilidade para comprar seu próximo aparelho sem complicação.",
  },
  {
    icon: Laptop,
    title: "Computadores e notebooks",
    text: "Manutenção, upgrades, formatação e soluções para seu computador.",
  },
];

function Index() {
  const whatsapp = "https://wa.me/";

  return (
    <main className="min-h-screen overflow-hidden bg-[#05070b] text-white selection:bg-cyan-400 selection:text-black">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#05070b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#inicio" className="text-xl font-black tracking-tight">
            NEX<span className="text-cyan-400">PHONE</span><span className="text-white/50">.BR</span>
          </a>
          <div className="hidden items-center gap-7 text-sm text-white/70 md:flex">
            <a href="#servicos" className="transition hover:text-white">Serviços</a>
            <a href="#como-funciona" className="transition hover:text-white">Como funciona</a>
            <a href="#sobre" className="transition hover:text-white">A NexPhone</a>
          </div>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-bold text-black transition hover:bg-cyan-300"
          >
            Fale conosco
          </a>
        </div>
      </nav>

      <section id="inicio" className="relative flex min-h-screen items-center px-5 pb-16 pt-28 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_15%_80%,rgba(59,130,246,0.12),transparent_28%)]" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-semibold text-cyan-300">
              <Sparkles className="h-4 w-4" />
              Tecnologia, assistência e negócios em um só lugar
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Seu eletrônico.
              <br />
              <span className="text-cyan-400">Do jeito certo.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/60 sm:text-xl">
              A NexPhone.br compra, vende, troca, conserta e protege seus eletrônicos.
              De iPhones e celulares a computadores e notebooks — a gente resolve.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-extrabold text-black transition hover:-translate-y-0.5 hover:bg-cyan-300"
              >
                Falar com a NexPhone
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-bold text-white transition hover:bg-white/5"
              >
                Ver o que fazemos
                <ChevronRight className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/50">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-cyan-400" /> Atendimento especializado</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-cyan-400" /> Soluções para vários eletrônicos</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-[3rem] bg-cyan-400/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl">
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.02] p-7">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-black">
                    <Smartphone className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/50">NEXPHONE.BR</span>
                </div>
                <p className="mt-10 text-sm uppercase tracking-[0.22em] text-white/40">Muito mais que celular</p>
                <p className="mt-2 text-3xl font-black">Tudo em tecnologia.</p>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  {["Celulares", "iPhones", "Notebooks", "Computadores"].map((item) => (
                    <div key={item} className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm font-semibold text-white/80">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="border-t border-white/10 bg-white/[0.025] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">O que fazemos</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Da compra ao conserto. E muito mais.</h2>
            <p className="mt-5 text-white/55">Se envolve tecnologia, provavelmente a NexPhone.br pode ajudar.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <article key={title} className="group rounded-2xl border border-white/10 bg-black/20 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.04]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/50">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">Simples assim</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Você chama. A gente resolve.</h2>
            <p className="mt-5 max-w-xl leading-7 text-white/55">
              Seja para comprar um aparelho, vender o seu, trocar, fazer um reparo ou encontrar um acessório, fale com a NexPhone.br.
            </p>
          </div>
          <div className="space-y-3">
            {[
              ["01", "Conte o que você precisa", "Explique seu aparelho, problema ou o que está procurando."],
              ["02", "Receba a orientação", "A equipe avalia a melhor solução para o seu caso."],
              ["03", "Resolva com a NexPhone", "Compra, venda, troca, manutenção ou serviço: tudo em um só lugar."],
            ].map(([number, title, text]) => (
              <div key={number} className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="text-sm font-black text-cyan-400">{number}</span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-white/50">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="px-5 pb-24 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-cyan-400/15 bg-gradient-to-br from-cyan-400/10 to-white/[0.02] p-8 sm:p-12">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">NexPhone.br</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Tecnologia sem complicação.</h2>
            <p className="mt-5 text-lg leading-8 text-white/60">
              Nosso objetivo é facilitar sua relação com a tecnologia: encontrar o aparelho certo, recuperar o que já é seu, melhorar seu computador ou simplesmente proteger o que você usa todos os dias.
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-extrabold text-black transition hover:bg-cyan-300"
            >
              <MessageCircle className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-bold text-white/70">NEX<span className="text-cyan-400">PHONE</span>.BR</span>
          <span>Celulares • Computadores • Assistência • Eletrônicos</span>
        </div>
      </footer>
    </main>
  );
}
