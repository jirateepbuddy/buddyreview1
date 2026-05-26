const trustedBrands = [
  "Mitsubishi",
  "OPPO",
  "eBay",
  "JBL",
  "Dentiste",
  "Maybelline",
  "LH Bank",
  "Laneige",
  "Freshlight",
  "Joico",
  "Srichand",
  "Watsons",
  "Nissin",
  "Viu",
  "LDC Dental",
  "Grab"
];

export function LogoCloud() {
  const marqueeBrands = [...trustedBrands, ...trustedBrands];

  return (
    <section className="border-b border-white/10 bg-white/[0.03] py-8">
      <div className="section-shell flex flex-col gap-5">
        <p className="text-sm font-medium tracking-[0.24em] text-white/60 uppercase">
          Trusted by growing brands
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-[brand-marquee_34s_linear_infinite] gap-3 hover:[animation-play-state:paused]">
            {marqueeBrands.map((brand, index) => (
              <div
                className="flex h-14 min-w-36 items-center justify-center rounded-[1rem] border border-white/10 bg-white/6 px-5"
                key={`${brand}-${index}`}
              >
                <span className="text-center text-xs font-semibold text-white/72">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
