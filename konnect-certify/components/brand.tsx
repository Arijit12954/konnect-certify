import Image from "next/image";
export function Brand({ small = false }: { small?: boolean }) {
  return <div className="flex items-center gap-3">
    <div className={`relative overflow-hidden rounded-full bg-[#080808] ring-1 ring-[#c5a572]/35 ${small ? "h-9 w-9" : "h-11 w-11"}`}>
      <Image src="/images/campus-konnect-logo.webp" alt="Campus Konnect" fill className="object-contain p-0.5" />
    </div>
    <div className="leading-tight"><div className="text-[12px] font-bold tracking-[.19em] text-[#302019]">CAMPUS KONNECT</div><div className="mt-1 text-[9px] tracking-[.22em] text-[#91775a]">CONNECT BEYOND CAMPUS</div></div>
  </div>;
}