import Link from "next/link";
import RevealSection from "@/components/ui/RevealSection";
import { getContent } from "@/lib/i18n";
import type { HomeContent, Locale, ZoneContent } from "@/lib/types";
import { LOCATIONS } from "@/lib/constants";

const pillClass =
  "rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-sm text-white/80 transition-colors duration-200 hover:border-primary/30 hover:bg-white/5";

export default async function Zones({ locale }: { locale: Locale }) {
  const [home, zones] = await Promise.all([
    getContent<HomeContent>(locale, "home"),
    getContent<ZoneContent[]>(locale, "zones"),
  ]);

  // LOCATIONS order is the display order; `extended` splits the groups.
  const bySlug = new Map(zones.map((zone) => [zone.slug, zone]));
  const pick = (extended: boolean) =>
    LOCATIONS.filter((location) => location.extended === extended)
      .map((location) => bySlug.get(location.slug))
      .filter((zone): zone is ZoneContent => zone !== undefined);

  const groups = [
    {
      key: "regular",
      copy: home.zones.regular,
      zones: pick(false),
      badgeClass: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
      note: home.zones.neighbourhoodsNote,
    },
    {
      key: "on-request",
      copy: home.zones.onRequest,
      zones: pick(true),
      badgeClass: "border-orange-400/30 bg-orange-400/10 text-orange-300",
      note: undefined,
    },
  ];

  return (
    <section className="px-4 py-24 sm:px-6 sm:py-28">
      <RevealSection className="mx-auto max-w-4xl text-center">
        <span className="text-sm font-medium uppercase tracking-wide text-primary-bright">
          {home.zones.label}
        </span>
        <h2 className="mt-2 font-heading text-3xl text-white sm:text-4xl">
          {home.zones.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/70">{home.zones.subtitle}</p>

        <div className="mt-10 grid grid-cols-1 gap-5 text-left">
          {groups.map((group) => (
            <div
              key={group.key}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
            >
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${group.badgeClass}`}
              >
                {group.copy.badge}
              </span>
              <h3 className="mt-3 font-heading text-xl text-white">{group.copy.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.zones.map((zone) => (
                  <Link key={zone.slug} href={`/${locale}/zonas/${zone.slug}`} className={pillClass}>
                    {zone.name}
                  </Link>
                ))}
              </div>
              {group.note && <p className="mt-4 text-sm text-white/50">{group.note}</p>}
            </div>
          ))}
        </div>
      </RevealSection>
    </section>
  );
}
