import { useEffect, useRef, useState } from "react";
import { chunkAt } from "../lib/tracker";
import { platformOf, speechVoice, speakSupport, speechChunks, voiceHelp, type SpeakSupport, type VoiceProblem } from "../lib/speech";
import type { Language } from "../types";

type Range = { start: number; end: number };

type Props = {
  body: string;
  lang?: Language;
  onSpeaking: (range: Range | null, opts?: { quiet?: boolean }) => void;
  /** Move the place (and the tracker) to this character offset; keeps playing if it was playing. */
  startRequest?: { offset: number; n: number } | null;
  /** TEST preview: show the tracker on the current sentence (and re-show it when this changes). */
  previewKey?: string | null;
};

const RATE = 0.85;
/** If a phone never starts speaking within this long, say so instead of failing silently. */
const START_WAIT_MS = 6000;

export function VoicePlayer({ body, lang = "zh", onSpeaking, startRequest = null, previewKey = null }: Props) {
  const chunks = speechChunks(body, lang);
  const [support, setSupport] = useState<SpeakSupport>(() =>
    speakSupport(
      typeof window !== "undefined" && Boolean(window.speechSynthesis),
      window.speechSynthesis?.getVoices() ?? [],
      false,
      lang,
    ),
  );
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [index, setIndex] = useState(0);
  // Chrome (notably on Android) can drop an utterance's events once the object is garbage collected,
  // which ends read-aloud after a sentence. Keep a reference to the one being spoken.
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const startTimerRef = useRef<number | null>(null);
  const onSpeakingRef = useRef(onSpeaking);
  onSpeakingRef.current = onSpeaking;
  const playingRef = useRef(false);
  const indexRef = useRef(0);
  const runRef = useRef(0);

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const check = () => setSupport(speakSupport(true, synth.getVoices(), true, lang));
    if (synth.getVoices().length) check();
    synth.addEventListener("voiceschanged", check);
    return () => synth.removeEventListener("voiceschanged", check);
  }, [lang]);

  useEffect(() => {
    indexRef.current = 0;
    setIndex(0);
    return () => stop(true);
    // Fresh story, fresh place.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [body, lang]);

  function clearStartTimer() {
    if (startTimerRef.current !== null) window.clearTimeout(startTimerRef.current);
    startTimerRef.current = null;
  }

  // Double-tap: jump to the sentence holding that spot.
  useEffect(() => {
    if (!startRequest) return;
    const at = chunkAt(speechChunks(body, lang), startRequest.offset);
    if (at < 0) return;
    const wasPlaying = playingRef.current;
    stop(false);
    indexRef.current = at;
    setIndex(at);
    show(at, true);
    if (wasPlaying) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startRequest]);

  // TEST preview: the tracker is visible without having to play (a phone may have no voice).
  useEffect(() => {
    if (previewKey === null || playingRef.current) return;
    show(indexRef.current, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewKey, body]);

  function stop(reset: boolean) {
    clearStartTimer();
    runRef.current += 1;
    playingRef.current = false;
    window.speechSynthesis?.cancel();
    if (reset) {
      indexRef.current = 0;
      setIndex(0);
    }
    setPlaying(false);
    onSpeakingRef.current(null);
  }

  /** quiet: mark the sentence without scrolling to it (it is already where the reader is looking). */
  function show(at: number, quiet = false) {
    const chunk = speechChunks(body, lang)[at];
    onSpeakingRef.current(chunk ? { start: chunk.start, end: chunk.end } : null, quiet ? { quiet: true } : undefined);
  }

  function play() {
    const synth = window.speechSynthesis;
    if (!synth) return;
    // A phone's voice list can be empty or incomplete even when the engine can speak the language,
    // so try with the language tag alone and only report a problem if nothing is spoken.
    const voice = speechVoice(synth.getVoices(), lang);
    const pieces = speechChunks(body, lang);
    if (!pieces.length) return;
    if (indexRef.current >= pieces.length) {
      indexRef.current = 0;
      setIndex(0);
    }
    const run = runRef.current + 1;
    runRef.current = run;
    playingRef.current = true;
    setPlaying(true);
    setFailed(false);

    const speak = () => {
      if (runRef.current !== run) return;
      const at = indexRef.current;
      const chunk = pieces[at];
      if (!chunk) {
        indexRef.current = 0;
        setIndex(0);
        playingRef.current = false;
        setPlaying(false);
        onSpeakingRef.current(null);
        return;
      }
      setIndex(at);
      onSpeakingRef.current({ start: chunk.start, end: chunk.end });
      const utter = new SpeechSynthesisUtterance(chunk.text);
      if (voice) {
        try {
          utter.voice = voice;
        } catch {
          /* a webview that rejects the voice object: the language tag below still picks one */
        }
      }
      utter.lang = lang === "en" ? "en-US" : "zh-CN";
      utter.rate = RATE;
      utter.onstart = () => {
        if (runRef.current !== run) return;
        clearStartTimer();
        setFailed(false);
      };
      utter.onend = () => {
        if (runRef.current !== run) return;
        clearStartTimer();
        indexRef.current = at + 1;
        speak();
      };
      utter.onerror = (event) => {
        if (event.error === "interrupted" || event.error === "canceled") return;
        if (runRef.current !== run) return;
        clearStartTimer();
        playingRef.current = false;
        setPlaying(false);
        setFailed(true);
        onSpeakingRef.current(null);
      };
      utterRef.current = utter;
      clearStartTimer();
      startTimerRef.current = window.setTimeout(() => {
        if (runRef.current !== run) return;
        stop(false);
        setFailed(true);
      }, START_WAIT_MS);
      synth.speak(utter);
    };
    speak();
  }

  function skip(delta: number) {
    const pieces = speechChunks(body, lang);
    if (!pieces.length) return;
    const next = Math.min(pieces.length - 1, Math.max(0, indexRef.current + delta));
    const wasPlaying = playingRef.current;
    stop(false);
    indexRef.current = next;
    setIndex(next);
    show(next);
    if (wasPlaying) play();
  }

  if (chunks.length === 0) return null;

  const platform = platformOf(
    typeof navigator === "undefined" ? "" : navigator.userAgent,
    typeof navigator === "undefined" ? 0 : navigator.maxTouchPoints,
  );
  const problem: VoiceProblem | null =
    support === "hidden" ? "no-engine" : failed ? "failed" : support === "none" ? "no-voice" : null;
  const help = problem ? voiceHelp(problem, platform, lang) : null;
  const note = help ? (
    <p className="voice-help" role="status" data-voice-problem={problem}>
      <strong>{help.title}</strong>
      {help.steps}
    </p>
  ) : null;

  // No speech engine at all: nothing to press, so explain why.
  if (support === "hidden") return note;

  return (
    <>
    {note}
    <div className="voice-player">
      <button type="button" className="voice-play" onClick={() => skip(-1)} disabled={index === 0}>
        Back
      </button>
      <button
        type="button"
        className="voice-play"
        onClick={() => (playingRef.current ? stop(false) : play())}
      >
        {playing ? "Pause" : "Play"}
      </button>
      <button
        type="button"
        className="voice-play"
        onClick={() => skip(1)}
        disabled={index >= chunks.length - 1}
      >
        Ahead
      </button>
      <span className="voice-place">
        {index + 1} / {chunks.length}
      </span>
    </div>
    </>
  );
}
