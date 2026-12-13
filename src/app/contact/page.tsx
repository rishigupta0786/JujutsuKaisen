import type { Metadata } from "next";
import Image from "next/image";
import TiltCard from "@/components/TiltCard";

export const metadata: Metadata = { title: "Contact" };

const links = [
  {
    label: "Twitter",
    href: "https://x.com/RishiGupta786?t=z_Y2Sgnjs8F3fJhDXYcFlA&s=080",
    img: "/asset/twitter.png",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rishi-gupta-ba5609296/",
    img: "/asset/in.png",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rishi__gupt_a/?utm_source=qr&igsh=MXBzcWtra29oYnI0OA%3D%3D",
    img: "/asset/i.png",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 pt-36 sm:px-8">
      <p className="rise text-center text-xs uppercase tracking-[0.6em] text-bone/50">Find me</p>
      <h1 className="rise mb-16 mt-4 text-center font-abcd text-6xl text-crimson [animation-delay:.1s] sm:text-7xl">
        CONTACT
      </h1>

      <div className="grid gap-8 md:grid-cols-3">
        {links.map((l, i) => (
          <TiltCard key={l.label} className="card rise" style={{ "--h": [200, 215, 330][i], "--d": `${-i * 2}s`, animationDelay: `${0.15 + i * 0.1}s` } as React.CSSProperties}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="block p-4">
              <div className="art tilt-layer relative aspect-square overflow-hidden rounded-xl [--z:40px]">
                <Image
                  src={l.img}
                  alt=""
                  fill
                  sizes="(max-width:768px) 90vw, 30vw"
                  className="object-cover"
                />
              </div>
              <p className="tilt-layer mt-5 text-center font-newfont text-2xl uppercase tracking-widest [--z:25px]">
                {l.label}
              </p>
            </a>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
