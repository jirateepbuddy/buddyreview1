import Image from "next/image";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";

const creators = [
  {
    name: "Ryuko",
    category: "Beauty",
    image: "/home/hero-portrait.avif"
  },
  {
    name: "Cheese",
    category: "Lifestyle",
    image: "/home/services-01.avif"
  },
  {
    name: "Yam",
    category: "Food",
    image: "/home/services-02.avif"
  },
  {
    name: "Maihom",
    category: "Family",
    image: "/home/services-03.avif"
  },
  {
    name: "PuiFai",
    category: "Fashion",
    image: "/home/services-04.avif"
  },
  {
    name: "Mind",
    category: "Travel",
    image: "/home/services-02.avif"
  },
  {
    name: "Phillip",
    category: "Tech",
    image: "/home/services-03.avif"
  },
  {
    name: "Kan",
    category: "Commerce",
    image: "/home/services-01.avif"
  }
];

export function CreatorOrbitSection({ locale }: { locale: Locale }) {
  const orbitCreators = [...creators, ...creators];
  const reverseCreators = [...creators]
    .reverse()
    .concat([...creators].reverse());

  return (
    <section className="w-full overflow-x-clip py-12 md:py-20">
      <div className="mx-auto grid w-full max-w-[100vw] gap-10 overflow-hidden">
        <div className="section-shell">
          <MotionFadeUp className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <h2 className="max-w-4xl text-center text-4xl leading-tight font-semibold text-balance text-[#160a4f] md:text-6xl">
              {locale === "th"
                ? "Influencers ในระบบ Buddy Review"
                : "Creators inside Buddy Review"}
            </h2>
            <p className="text-muted-foreground mt-5 max-w-2xl text-center text-base leading-7 md:text-lg">
              {locale === "th"
                ? "ตัวอย่างกลุ่มครีเอเตอร์ในระบบที่รองรับหลายสไตล์ หลายแพลตฟอร์ม และหลายโจทย์รีวิว"
                : "A sample of creator profiles across styles, platforms, and review objectives."}
            </p>
            <div className="text-brand-violet mx-auto mt-6 flex max-w-xl flex-wrap justify-center gap-2 text-sm font-semibold">
              {["Beauty", "Lifestyle", "Food", "Family", "Fashion"].map(
                (item) => (
                  <span
                    className="border-brand-violet/15 rounded-full border bg-white/70 px-3 py-1"
                    key={item}
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </MotionFadeUp>
        </div>

        <MotionFadeUp transition={{ delay: 0.08, duration: 0.6 }}>
          <div className="relative w-screen max-w-[100vw] overflow-hidden py-6">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#fff8fd] to-transparent md:w-48" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#fff8fd] to-transparent md:w-48" />
            <div className="relative grid w-full max-w-[100vw] gap-8 overflow-hidden">
              <div className="flex w-max animate-[creator-orbit_34s_linear_infinite] items-center gap-5 hover:[animation-play-state:paused]">
                {orbitCreators.map((creator, index) => (
                  <CreatorAvatar
                    creator={creator}
                    index={index}
                    key={`${creator.name}-${index}`}
                  />
                ))}
              </div>
              <div className="flex w-max animate-[creator-orbit-reverse_38s_linear_infinite] items-center gap-5 hover:[animation-play-state:paused]">
                {reverseCreators.map((creator, index) => (
                  <CreatorAvatar
                    creator={creator}
                    index={index}
                    key={`${creator.name}-reverse-${index}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </MotionFadeUp>
      </div>
    </section>
  );
}

type Creator = (typeof creators)[number];

function CreatorAvatar({
  creator,
  index
}: {
  creator: Creator;
  index: number;
}) {
  return (
    <article className="flex w-36 shrink-0 flex-col items-center text-center">
      <div
        className="relative overflow-hidden rounded-full border-4 border-white shadow-[0_18px_40px_rgba(45,19,125,0.16)]"
        style={{
          height: index % 3 === 0 ? 128 : 112,
          width: index % 3 === 0 ? 128 : 112
        }}
      >
        <Image
          alt={`${creator.name} creator profile`}
          className="object-cover"
          fill
          sizes="128px"
          src={creator.image}
        />
      </div>
      <p className="mt-4 text-center text-base font-semibold text-[#160a4f]">
        {creator.name}
      </p>
      <p className="text-brand-pink text-center text-xs font-semibold">
        {creator.category}
      </p>
    </article>
  );
}
