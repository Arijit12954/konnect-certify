"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Download, Award, ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";

export default function ClaimPage({params}:{params:Promise<{slug:string}>}) {
 const [name,setName]=useState(""); const [ready,setReady]=useState(false);
 const [slug,setSlug]=useState("event");
 useState(()=>{params.then(p=>setSlug(p.slug))});
 const title=slug.split("-").map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(" ");
 function download(){
  if(!name.trim())return;
  const c=document.createElement("canvas");c.width=1600;c.height=1131;const x=c.getContext("2d");if(!x)return;
  x.fillStyle="#fffdf8";x.fillRect(0,0,1600,1131);x.strokeStyle="#60452f";x.lineWidth=14;x.strokeRect(28,28,1544,1075);x.strokeStyle="#c5a572";x.lineWidth=3;x.strokeRect(52,52,1496,1027);
  x.textAlign="center";x.fillStyle="#60452f";x.font="bold 30px Arial";x.fillText("CAMPUS KONNECT",800,170);x.fillStyle="#9a7449";x.font="22px Arial";x.fillText("PRESENTS",800,215);
  x.fillStyle="#302019";x.font="bold 82px Georgia";x.fillText("CERTIFICATE",800,370);x.fillStyle="#9a7449";x.font="28px Arial";x.fillText("OF PARTICIPATION",800,420);
  x.fillStyle="#796a5a";x.font="24px Arial";x.fillText("THIS CERTIFICATE IS PROUDLY PRESENTED TO",800,560);x.fillStyle="#38291f";x.font="bold 58px Arial";x.fillText(name.trim(),800,660);
  x.strokeStyle="#a17a4c";x.beginPath();x.moveTo(270,690);x.lineTo(1330,690);x.stroke();x.fillStyle="#5f5145";x.font="26px Arial";x.fillText(`for participating in ${title}`,800,780);x.font="20px Arial";x.fillText("Issued by Campus Konnect",800,835);
  x.fillStyle="#60452f";x.font="italic 34px Georgia";x.fillText("Campus Konnect",1230,970);x.font="bold 18px Arial";x.fillText("AUTHORISED SIGNATORY",1230,1010);
  const a=document.createElement("a");a.download=`${slug}-${name.trim().replace(/[^a-z0-9]+/gi,"-")}.png`;a.href=c.toDataURL("image/png");a.click();setReady(true);
 }
 return <main className="min-h-screen bg-[#f8f5ef]"><header className="border-b border-[#60452f]/10 bg-white/70"><div className="mx-auto flex h-[74px] max-w-5xl items-center justify-between px-5"><Link href="/"><Brand small/></Link><Link href="/" className="flex items-center gap-2 text-[11px] text-[#806f60]"><ArrowLeft size={14}/> Home</Link></div></header><div className="mx-auto max-w-5xl px-5 py-16"><div className="mx-auto max-w-xl text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#eee4d7] text-[#896744]"><Award size={22}/></div><div className="mt-6 text-[10px] font-bold uppercase tracking-[.2em] text-[#98744e]">Your achievement deserves recognition</div><h1 className="serif mt-3 text-4xl text-[#302019]">{title}</h1><p className="mt-4 text-sm leading-7 text-[#81736a]">Enter your name as you would like it to appear on your certificate.</p><div className="mt-9 rounded-2xl border border-[#e5dacc] bg-white p-6 text-left shadow-[0_15px_45px_rgba(48,32,25,.06)]"><label className="text-[10px] font-bold tracking-widest text-[#806f60]">FULL NAME</label><input value={name} onChange={e=>{setName(e.target.value);setReady(false)}} placeholder="Your full name" className="mt-2 w-full rounded-lg border border-[#d9cbb9] p-4 text-sm outline-none focus:border-[#98744e]"/><button onClick={download} disabled={!name.trim()} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#302019] py-4 text-xs font-semibold text-white disabled:opacity-40"><Download size={15}/> Generate & download certificate</button>{ready&&<p className="mt-3 text-center text-xs text-[#64805a]">Your certificate download has started.</p>}</div><div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-[#9a8c7f]"><ShieldCheck size={13}/> Powered by Campus Konnect · Konnect Certify</div></div></div></main>;
}