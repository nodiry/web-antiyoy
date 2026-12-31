import { COOKED } from "../lib/kitchen";
import { getLang } from "../lib/i18n";
import { APP, COMPANY, COMPANY_URL, LOGO, REPO } from "../brand";


export const GithubIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
  </svg>
);

export const navLink =
  "flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-gray-400 transition-colors hover:bg-gray-800 hover:text-white";

export function Brand({ href }: { href: string }) {
  return (
    <a href={href} className="flex min-w-0 items-center gap-2">
      <img src={LOGO} alt="" className="h-6 w-6 shrink-0" />
      <span className="truncate text-sm font-bold tracking-tight text-white">
        {COMPANY ? (
          <>
            {COMPANY} <span className="font-medium text-gray-400">{APP}</span>
          </>
        ) : (
          APP
        )}
      </span>
    </a>
  );
}

export function SiteLinks() {
  return (
    <>
      {REPO && (
        <a href={REPO} target="_blank" rel="noreferrer" className={navLink}>
          <GithubIcon />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      )}
      {COMPANY_URL && (
        <a href={COMPANY_URL} className={navLink}>
          {new URL(COMPANY_URL).host}
        </a>
      )}
    </>
  );
}

export function Cooked() {
  const [before, after] = COOKED[getLang()];
  if (!COMPANY) return null;
  return (
    <p className="text-center text-xs text-gray-500">
      {before}
      {COMPANY_URL ? (
        <a href={COMPANY_URL} className="text-gray-300 underline underline-offset-4 hover:text-white">
          {COMPANY}
        </a>
      ) : (
        COMPANY
      )}
      {after}
    </p>
  );
}
