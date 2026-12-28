import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Layers3, ShieldCheck, WandSparkles } from "lucide-react";
import { Nav } from "@/components/nav";

const features = [
  { icon: WandSparkles, title: "Personalised at scale", text: "Turn a participant list into individual certificates with consistent layouts and dynamic fields." },
  { icon: Layers3, title: "One workspace, every event", text: "Organise workshops, talks, hackathons and competitions from a single event library." },
  { icon: ShieldCheck, title: "Built for trust", text: "Give every issued certificate a unique reference and a path to verification." }
];

export default function Home() {
  return <main className="overflow-hidden">
    <Nav/>
    <section className="relative mx-auto grid min-h-[690px] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[.92fr_1.08fr] md:px-10 md:py-20">
      <div className="relative z-10">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#c5a572]/50 bg-white/55 px-3 py-2 text-[10px] font-semibold uppercase tracking-[.19em] text-[#806548]"><span className="h-1.5 w-1.5 rounded-full bg-[#a27a4d]"/> The certificate workspace by Campus Konnect</div>
        <h1 className="serif max-w-[620px] text-[54px] leading-[.99] tracking-[-.045em] text-[#302019] md:text-[76px]">Every milestone,<br/><em className="font-normal text-[#98744e]">beautifully</em> certified.</h1>
        <p className="mt-7 max-w-[470px] text-[14px] leading-7 text-[#776b61]">A smarter way to create, distribute and manage certificates for the moments that move student communities forward.</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link href="/dashboard" className="inline-flex items-center gap-3 rounded-full bg-[#302019] px-6 py-4 text-[12px] font-semibold text-white shadow-lg shadow-[#302019]/15 transition hover:-translate-y-0.5 hover:bg-[#60452f]">Explore workspace <ArrowUpRight size={16}/></Link>
          <a href="#how-it-works" className="inline-flex items-center gap-2 rounded-full border border-[#c5a572]/60 px-6 py-4 text-[12px] font-semibold text-[#60452f] hover:bg-white/60">Discover the flow <ArrowDown size={14}/></a>
        </div>
        <div className="mt-14 flex items-center gap-5 border-t border-[#60452f]/15 pt-6 text-[10px] uppercase tracking-[.16em] text-[#958477]"><span>Events</span><span className="h-px w-8 bg-[#c5a572]"/><span>Certificates</span><span className="h-px w-8 bg-[#c5a572]"/><span>Community</span></div>
      </div>
      <div className="relative mx-auto w-full max-w-[560px]">
        <div className="absolute -inset-8 rounded-[40px] bg-[#c5a572]/15 blur-3xl"/>
        <div className="relative rotate-[1.2deg] rounded-[24px] border border-white/80 bg-white p-2 shadow-[0_35px_90px_rgba(48,32,25,.20)]">
          <div className="relative aspect-[.68] overflow-hidden rounded-[17px] bg-[#302019] md:aspect-[.82]">
            <Image src="/images/hero-reference.webp" alt="Laptop displaying a warm, premium website interface" fill priority className="object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#21150f]/55 via-transparent to-transparent"/>
            <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-[#fffaf0]/90 p-4 backdrop-blur-md">
              <div className="text-[9px] uppercase tracking-[.2em] text-[#96744f]">Konnect Certify</div><div className="serif mt-1 text-2xl text-[#302019]">Make every achievement count.</div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-7 -left-7 hidden rounded-2xl border border-[#dfd1bf] bg-[#fffdf8] p-4 shadow-xl md:block"><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-[#806548]"><BadgeCheck size={15}/> Designed for communities</div><div className="serif mt-2 text-xl text-[#302019]">One link. One certificate.</div></div>
      </div>
    </section>
    <section id="how-it-works" className="border-y border-[#60452f]/10 bg-[#eee6db] px-5 py-20 md:px-10">
      <div className="mx-auto max-w-7xl"><div className="text-[10px] font-bold uppercase tracking-[.22em] text-[#98744e]">A clear, simple workflow</div><h2 className="serif mt-4 max-w-2xl text-4xl leading-tight text-[#302019] md:text-5xl">From event setup to a certificate in a few thoughtful steps.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">{["Create an event","Share a claim link","Generate & verify"].map((t,i)=><div key={t} className="rounded-2xl border border-[#d7c8b6] bg-[#faf7f1] p-7"><div className="serif text-4xl text-[#b18d60]">0{i+1}</div><h3 className="mt-7 text-sm font-bold text-[#3c2a20]">{t}</h3><p className="mt-3 text-[12px] leading-6 text-[#81736a]">{["Set event details, choose a certificate design and configure the fields participants need to provide.","Publish a unique event claim page and distribute it through your communities and channels.","Participants personalise and download their certificate; administrators can track issuance and verification."][i]}</p></div>)}</div>
      </div>
    </section>
    <section id="features" className="mx-auto max-w-7xl px-5 py-20 md:px-10"><div className="text-[10px] font-bold uppercase tracking-[.22em] text-[#98744e]">Purpose-built for Campus Konnect</div><div className="mt-5 grid gap-10 md:grid-cols-[.8fr_1.2fr]"><h2 className="serif text-4xl leading-tight text-[#302019] md:text-5xl">Less admin.<br/>More recognition.</h2><div className="grid gap-4 md:grid-cols-3">{features.map(({icon:Icon,title,text})=><div key={title} className="border-t border-[#cdbba4] pt-5"><Icon size={20} strokeWidth={1.5} className="text-[#98744e]"/><h3 className="mt-5 text-[13px] font-bold text-[#3d2b20]">{title}</h3><p className="mt-3 text-[12px] leading-6 text-[#81736a]">{text}</p></div>)}</div></div></section>
    <footer className="border-t border-[#60452f]/10 px-5 py-8 md:px-10"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-[10px] tracking-wide text-[#8b7c70] md:flex-row"><span>© {new Date().getFullYear()} Campus Konnect. Connect beyond campus.</span><span>KONNECT CERTIFY · POWERED BY CAMPUS KONNECT</span></div></footer>
  </main>;
}