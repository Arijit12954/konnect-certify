import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
export function Nav() {
  return <header className="sticky top-0 z-30 border-b border-[#60452f]/10 bg-[#f8f5ef]/90 backdrop-blur-xl">
    <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-10">
      <Link href="/"><Brand /></Link>
      <nav className="hidden items-center gap-8 text-[12px] font-medium text-[#6f6258] md:flex">
        <a href="#how-it-works" className="hover:text-[#302019]">How it works</a><a href="#features" className="hover:text-[#302019]">Features</a><Link href="/dashboard" className="hover:text-[#302019]">Dashboard</Link>
      </nav>
      <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-[#302019] px-4 py-2.5 text-[11px] font-semibold tracking-wide text-white transition hover:bg-[#795548]">Open workspace <ArrowUpRight size={14}/></Link>
    </div>
  </header>;
}