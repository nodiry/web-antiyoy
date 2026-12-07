import { t } from "../lib/i18n";
import type { Lang } from "../lib/lang";
import { MAX_ARMIES, UNIT_ORDER, UNIT_STATS } from "../lib/constants";
import { Brand, Cooked, SiteLinks } from "./Brand";
import { LangMenu } from "./LangMenu";

const FEATURES = [
  ["🗺", "Three map sizes", "Small, medium and large hex maps, generated fresh every game."],
  ["⚔", "Up to {n} armies", "Play against several AI opponents at once."],
  ["💰", "Real economy", "Every tile earns gold, farms earn more, and every unit costs upkeep."],
  ["📱", "Phone and desktop", "Touch controls on mobile, keyboard shortcuts on desktop."],
] as const;

const STEPS = [
  "Buy units and place them on your land.",
  "Move into enemy tiles to capture them. Stronger units win.",
  "Build farms for income and towers for defense.",
  "Take every enemy capital to win.",
];

export default function Landing({ lang, onLang }: { lang: Lang; onLang: (lang: Lang) => void }) {
  return (
    <div className="h-full overflow-y-auto overscroll-none bg-gray-950 text-gray-300">
      <header className="sticky top-0 z-20 border-b border-gray-800 bg-gray-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4">
          <Brand href="https://glasscube.uz" />
          <nav className="flex shrink-0 items-center">
            <LangMenu lang={lang} setLang={onLang} />
            <SiteLinks />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4">
        <section className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-yellow-400">
              {t("Hex strategy in your browser")}
            </p>
            <h1 className="break-keep text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              {t("Conquer the map, one hex at a time")}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-gray-400">
              {t("Grow your provinces, keep your armies fed and take every enemy capital. Turn-based, quick to learn, hard to master.")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#play"
                className="rounded-xl bg-yellow-500 px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-yellow-400"
              >
                {t("Play now")}
              </a>
              <a
                href="#how"
                className="rounded-xl border border-gray-700 px-6 py-3 text-sm font-medium text-gray-300 transition-colors hover:border-gray-500 hover:text-white"
              >
                {t("How to play")}
              </a>
            </div>
            <p className="mt-6 text-xs text-gray-500">
              {t("A browser port of Antiyoy, the hex strategy game by yiotro. No sign-up, your game is saved in the browser.")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {UNIT_ORDER.map((u) => {
              const s = UNIT_STATS[u];
              return (
                <div key={u} className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
                  <img src={s.sprite} alt="" className="h-12 w-12 object-contain [image-rendering:pixelated]" />
                  <p className="mt-3 text-sm font-bold text-white">{t(s.label)}</p>
                  <p className="mt-1 text-xs text-gray-500">
                    {t("Strength {n}", { n: s.strength })} · <span className="text-yellow-400">{s.cost}💰</span>
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-3 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(([icon, title, desc]) => (
            <div key={title} className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
              <div className="text-2xl">{icon}</div>
              <p className="mt-3 text-sm font-bold text-white">{t(title, { n: MAX_ARMIES.large })}</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">{t(desc)}</p>
            </div>
          ))}
        </section>

        <section id="how" className="scroll-mt-20 pb-20">
          <h2 className="text-2xl font-black text-white">{t("How to play")}</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {STEPS.map((step, i) => (
              <li key={step} className="flex gap-4 rounded-2xl border border-gray-800 bg-gray-900 p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-500 text-sm font-bold text-black">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-gray-300">{t(step)}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <a
              href="#play"
              className="inline-block rounded-xl bg-yellow-500 px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-yellow-400"
            >
              {t("Play now")}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800 px-4 py-8">
        <Cooked />
      </footer>
    </div>
  );
}
