import type { Language } from "../types";

/** Sentence ends a learner would want spoken as one breath. */
const BREAK = /[。！？!?；;\n]/;
const PAUSE = /[，、,]/;
/** Chrome drops an utterance that runs too long. Keep pieces short. */
const MAX_CHARS = 80;

export type SpeechChunk = { text: string; start: number; end: number };

/** Spoken pieces of a story. Punctuation stays with its sentence. */
export function speechChunks(body: string, lang: Language = "zh"): SpeechChunk[] {
  const chunks: SpeechChunk[] = [];
  let start = 0;
  for (let i = 0; i < body.length; i++) {
    if (!BREAK.test(body[i]) && !(lang === "en" && body[i] === ".")) continue;
    chunks.push(...splitLong(body, start, i + 1));
    start = i + 1;
  }
  chunks.push(...splitLong(body, start, body.length));
  return chunks;
}

function splitLong(body: string, start: number, end: number): SpeechChunk[] {
  const raw = body.slice(start, end);
  const lead = raw.length - raw.trimStart().length;
  const spoken = raw.trim();
  if (!spoken) return [];
  const from = start + lead;
  const to = from + spoken.length;
  if (spoken.length <= MAX_CHARS) return [{ text: spoken, start: from, end: to }];

  let breakAt = -1;
  // Break at most MAX_CHARS in, so the first piece always fits and recursion ends.
  const limit = Math.min(MAX_CHARS - 1, spoken.length - 1);
  for (let i = limit; i >= 12; i--) {
    if (PAUSE.test(spoken[i])) {
      breakAt = i + 1;
      break;
    }
  }
  if (breakAt < 0) return [{ text: spoken, start: from, end: to }];
  return [...splitLong(body, from, from + breakAt), ...splitLong(body, from + breakAt, to)];
}

export type VoiceLike = { lang: string };

/** A Mandarin voice. Cantonese (zh-HK) is not a stand-in. */
export function mandarinVoice<T extends VoiceLike>(voices: T[]): T | null {
  const lang = (voice: T) => voice.lang.toLowerCase().replaceAll("_", "-");
  // Some Android engines name Mandarin "cmn-CN" or "cmn-Hans-CN" instead of "zh-CN".
  const zh = voices.filter((voice) => {
    const code = lang(voice);
    return (code.startsWith("zh") || code.startsWith("cmn")) && !code.startsWith("zh-hk") && !code.includes("yue");
  });
  return (
    zh.find((voice) => lang(voice).startsWith("zh-cn") || lang(voice).startsWith("cmn-cn") || lang(voice).startsWith("cmn-hans")) ??
    zh.find((voice) => lang(voice).startsWith("zh-tw")) ??
    zh[0] ??
    null
  );
}

export type SpeakSupport = "hidden" | "ready" | "none";

/** Prefer US English, then another installed English voice. Never cross languages. */
export function speechVoice<T extends VoiceLike>(voices: T[], lang: Language = "zh"): T | null {
  if (lang === "zh") return mandarinVoice(voices);
  const code = (v: T) => v.lang.toLowerCase().replaceAll("_", "-");
  return voices.find((v) => code(v) === "en-us") ??
    voices.find((v) => code(v) === "en" || code(v).startsWith("en-")) ?? null;
}

/**
 * No speech engine: hide the control.
 * Engine, but no Mandarin voice once the list is known: explain, do not offer Play.
 * List not loaded yet: show Play. Chrome's list is empty until voiceschanged.
 */
export function speakSupport(
  hasSynth: boolean,
  voices: VoiceLike[],
  voicesKnown: boolean,
  lang: Language = "zh",
): SpeakSupport {
  if (!hasSynth) return "hidden";
  if (voices.length === 0 && !voicesKnown) return "ready";
  return speechVoice(voices, lang) ? "ready" : "none";
}

export type VoiceProblem = "no-engine" | "no-voice" | "failed";
export type VoiceHelp = { title: string; steps: string };

export type Platform = "ios" | "android" | "desktop";

export function platformOf(userAgent: string, maxTouchPoints = 0): Platform {
  if (/iPhone|iPad|iPod/i.test(userAgent) || (/Macintosh/i.test(userAgent) && maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(userAgent)) return "android";
  return "desktop";
}

/**
 * What to tell a reader when read-aloud can't speak. Mobile browsers only speak with a voice
 * the phone itself has installed, so the fix is usually a one-time voice download in system settings.
 */
export function voiceHelp(problem: VoiceProblem, platform: Platform, lang: Language = "zh"): VoiceHelp {
  const language = lang === "en" ? "English" : "Mandarin";
  if (problem === "no-engine") {
    return {
      title: "Read-aloud isn’t available in this browser.",
      steps:
        platform === "ios"
          ? "Open Duki in Safari (not inside another app’s browser) to hear stories."
          : platform === "android"
            ? "Open Duki in Chrome (not inside another app’s browser) to hear stories."
            : "Try a current Chrome, Edge or Safari to hear stories.",
    };
  }
  const lead = problem === "failed" ? `The phone didn’t speak. It may be missing a ${language} voice.` : `No ${language} voice found on this device.`;
  if (lang === "en") return { title: lead, steps: "Install an English text-to-speech voice in your system settings, then reload this page." };
  const steps =
    platform === "ios"
      ? "iPhone/iPad: Settings › Accessibility › Spoken Content › Voices › Chinese › download a Mandarin voice (e.g. Tingting). Then reload this page."
      : platform === "android"
        ? "Android: Settings › System › Languages › Text-to-speech output › Google Text-to-speech › Install voice data › Chinese (Mandarin). Then reload this page."
        : "Windows: Settings › Time & language › Speech › Add voices › Chinese (Simplified). Mac: System Settings › Accessibility › Spoken Content › System voice › Manage voices › Chinese. Then reload this page.";
  return { title: lead, steps };
}

export function tokensInRange(
  tokens: { text: string }[],
  start: number,
  end: number,
): { from: number; to: number } {
  let pos = 0;
  let from = -1;
  let to = -1;
  for (let i = 0; i < tokens.length; i++) {
    const next = pos + tokens[i].text.length;
    if (next > start && pos < end) {
      if (from < 0) from = i;
      to = i + 1;
    }
    pos = next;
  }
  return { from, to };
}
