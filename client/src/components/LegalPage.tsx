/**
 * Shared layout for the Privacy Policy and Terms of Use pages.
 * Same navy hero and stripe motif as the rest of the site, then plain
 * readable sections.
 */
import { useEffect, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export type LegalSection = { heading: string; body: ReactNode };

export default function LegalPage({
  title,
  lastUpdated,
  intro,
  sections,
}: {
  title: string;
  lastUpdated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  useEffect(() => {
    document.title = `${title} | 7Band Inc.`;
  }, [title]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="bg-[#0D2B4E] pt-32 pb-16">
        <div className="container">
          <div className="max-w-3xl">
            <div className="band-stripe mb-5">
              {[40, 28, 20, 32, 16, 24, 36].map((w, i) => (
                <span key={i} style={{ width: `${w}px` }} />
              ))}
            </div>
            <Badge className="bg-[#D4A017]/20 text-[#D4A017] border-[#D4A017]/30 mb-4 text-xs font-semibold tracking-wider uppercase">
              Legal
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              {title}
            </h1>
            <p className="text-white/70">Last updated: {lastUpdated}</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white flex-1">
        <div className="container">
          <div className="max-w-3xl space-y-10 text-gray-700 leading-relaxed [&_a]:text-[#1A7A4A] [&_a]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_p+p]:mt-3 [&_p+ul]:mt-3 [&_ul+p]:mt-3">
            <div className="text-lg">{intro}</div>
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="text-2xl font-black text-[#0D2B4E] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {s.heading}
                </h2>
                {s.body}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
