import { partners } from "@/data/partners";

export function LogoCloud() {
  return (
    <section className="border-b border-border bg-background/28 py-8">
      <div className="section-shell flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="text-sm font-medium text-muted-foreground">Trusted by growing brands</p>
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
          {partners.map((partner) => (
            <div
              className="rounded-md border border-border bg-white/5 px-4 py-3 text-center text-sm font-semibold text-muted-foreground"
              key={partner.name}
            >
              {partner.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
