"use client";

import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useNarrow } from "@/lib/hooks";
import { AboutArrow, AboutBody } from "@/components/home/AboutParts";
import { AboutMobile } from "@/components/home/AboutMobile";

export function About() {
  const narrow = useNarrow();
  return narrow ? <AboutMobile /> : <AboutDesktop />;
}

function AboutDesktop() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="onh-gutter-x bg-onh-bone py-[clamp(72px,9vw,150px)] text-onh-black"
    >
      <div
        className="onh-shell grid items-center"
        style={{ gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)" }}
      >
        {/* Irregular pair: a wide photograph top-left and a portrait one
            dropped lower right, overlapping its corner. All positions are in
            % of the box, so the composition holds at every width. */}
        <div className="relative [aspect-ratio:1/0.94]">
          <Reveal
            from="translateY(24px)"
            className="absolute top-0 left-0 w-[82%] overflow-hidden bg-onh-panel [aspect-ratio:3/2]"
          >
            <div className="absolute inset-0 grayscale contrast-[1.1]">
              <ImageSlot id="onh-about" sizes="40vw" />
            </div>
          </Reveal>
          <Reveal
            delay={0.12}
            from="translateY(40px)"
            className="absolute top-[40%] right-0 w-[42%] overflow-hidden border-[clamp(6px,0.7vw,10px)] border-onh-bone bg-onh-panel [aspect-ratio:3/4]"
          >
            <div className="absolute inset-0 grayscale contrast-[1.1]">
              <ImageSlot id="onh-about-2" sizes="22vw" />
            </div>
          </Reveal>
        </div>

        <div
          className="grid content-center gap-[clamp(20px,3vw,52px)] pl-[clamp(28px,4vw,72px)]"
          style={{ gridTemplateColumns: "minmax(0,.62fr) minmax(0,1fr)" }}
        >
          <div className="onh-kicker col-span-full text-onh-black">
            {t.aboutKicker}
          </div>

          <Reveal
            as="h2"
            from="translateY(24px)"
            className="col-span-full mt-[clamp(16px,2vw,30px)] mb-0 text-[clamp(36px,5vw,84px)] leading-[0.88] font-black tracking-[-0.025em] uppercase"
            style={{ textWrap: "balance" }}
          >
            {t.aboutTitle}
          </Reveal>

          <div className="flex flex-col gap-[clamp(14px,1.8vw,26px)] pt-[clamp(18px,2.4vw,38px)]">
            <AboutArrow />
            <div className="text-[11px] font-bold tracking-[0.16em] uppercase">
              {t.aboutMark}
            </div>
            <div
              className="border-t border-[rgba(10,10,10,.3)] pt-[clamp(8px,1.2vw,16px)] text-[clamp(16px,1.6vw,23px)] font-extrabold tracking-[-0.01em] uppercase"
              style={{ textWrap: "balance" }}
            >
              {t.aboutQuote}
            </div>
          </div>

          <AboutBody className="border-t border-[rgba(10,10,10,.3)] pt-[clamp(18px,2.4vw,38px)]" />
        </div>
      </div>
    </section>
  );
}
