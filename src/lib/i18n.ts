import { DICT } from "./dict";
import { detectLang, saveLang, type Lang } from "./lang";

let current: Lang = detectLang();
document.documentElement.lang = current;

export const getLang = () => current;

export function setLang(lang: Lang) {
  current = lang;
  saveLang(lang);
  document.documentElement.lang = lang;
}

export function t(text: string, vars?: Record<string, string | number>): string {
  const out = current === "en" ? text : DICT[text]?.[current] ?? text;
  return vars ? out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : out;
}

const LOG_ENDS = [
  " captured a tile",
  ": a unit starved",
  ": an isolated tile was abandoned!",
  ": a new capital was established!",
  ": provinces merged!",
  " has been eliminated!",
  " wins!",
];

export function tLog(msg: string) {
  const end = LOG_ENDS.find((e) => msg.endsWith(e));
  return end ? t(`{name}${end}`, { name: t(msg.slice(0, -end.length)) }) : t(msg);
}
