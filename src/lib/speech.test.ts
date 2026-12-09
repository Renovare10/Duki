import { describe, expect, it } from "vitest";
import { mandarinVoice, platformOf, speakSupport, speechChunks, tokensInRange, voiceHelp } from "./speech";

describe("phone voices and messages", () => {
  it("finds a Mandarin voice an Android engine names cmn-CN or cmn-Hans-CN", () => {
    expect(mandarinVoice([{ lang: "en-US" }, { lang: "cmn-CN" }])?.lang).toBe("cmn-CN");
    expect(mandarinVoice([{ lang: "cmn-Hans-CN" }])?.lang).toBe("cmn-Hans-CN");
    expect(mandarinVoice([{ lang: "zh_CN" }])?.lang).toBe("zh_CN");
  });

  it("still never uses Cantonese as Mandarin", () => {
    expect(mandarinVoice([{ lang: "zh-HK" }, { lang: "yue-HK" }])).toBeNull();
  });

  it("detects the platform from the user agent", () => {
    expect(platformOf("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1")).toBe("ios");
    expect(platformOf("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15", 5)).toBe("ios");
    expect(platformOf("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15", 0)).toBe("desktop");
    expect(platformOf("Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/126.0 Mobile Safari/537.36")).toBe("android");
  });

  it("says what to install on each platform instead of hiding the control", () => {
    expect(voiceHelp("no-voice", "android").steps).toMatch(/Text-to-speech output/);
    expect(voiceHelp("no-voice", "ios").steps).toMatch(/Spoken Content/);
    expect(voiceHelp("failed", "android").title).toMatch(/didn’t speak/);
    expect(voiceHelp("no-engine", "ios").steps).toMatch(/Safari/);
    expect(voiceHelp("no-voice", "android", "en").steps).toMatch(/English/);
  });

  it("no speech engine is its own state, not silence", () => {
    expect(speakSupport(false, [], true)).toBe("hidden");
  });
});

describe("English speech", () => {
  it("splits English at full stops and keeps offsets into the original text", () => {
    const body = "A cat sleeps. The bag is warm.";
    const chunks = speechChunks(body, "en");
    expect(chunks.map((c) => c.text)).toEqual(["A cat sleeps.", "The bag is warm."]);
    expect(chunks.every((c) => body.slice(c.start, c.end) === c.text)).toBe(true);
  });

  it("offers English speech without requiring a Mandarin voice", () => {
    expect(speakSupport(true, [{ lang: "en-US" }], true, "en")).toBe("ready");
    expect(speakSupport(true, [{ lang: "zh-CN" }], true, "en")).toBe("none");
  });
});

describe("speechChunks", () => {
  it("keeps the stop with its sentence", () => {
    expect(speechChunks("我是学生。她是老师。")).toEqual([
      { text: "我是学生。", start: 0, end: 5 },
      { text: "她是老师。", start: 5, end: 10 },
    ]);
  });

  it("breaks on a question, an exclamation, and a line break", () => {
    expect(speechChunks("你好吗？\n我很好！").map((chunk) => chunk.text)).toEqual([
      "你好吗？",
      "我很好！",
    ]);
  });

  it("drops blank pieces", () => {
    expect(speechChunks("  第一句。\n\n第二句。  ").map((chunk) => chunk.text)).toEqual([
      "第一句。",
      "第二句。",
    ]);
  });

  it("keeps a short story with no stops as one chunk", () => {
    expect(speechChunks("没有句号")).toEqual([{ text: "没有句号", start: 0, end: 4 }]);
  });

  it("splits a long sentence at a comma so the voice is not cut off", () => {
    const head = "甲".repeat(40);
    const tail = "乙".repeat(40);
    const body = `${head}，${tail}。`;
    const chunks = speechChunks(body);
    expect(chunks.map((chunk) => chunk.text)).toEqual([`${head}，`, `${tail}。`]);
    expect(chunks[0].start).toBe(0);
    expect(chunks[1].start).toBe(head.length + 1);
  });
});

describe("mandarinVoice", () => {
  it("prefers mainland Mandarin and will not use Cantonese as a stand-in", () => {
    const voices = [{ lang: "en-US" }, { lang: "zh-HK" }, { lang: "zh-TW" }, { lang: "zh-CN" }];
    expect(mandarinVoice(voices)?.lang).toBe("zh-CN");
  });

  it("returns null when the only Chinese voice is Cantonese", () => {
    expect(mandarinVoice([{ lang: "zh-HK" }, { lang: "en-US" }])).toBeNull();
  });
});

describe("speakSupport", () => {
  it("hides the control when the browser cannot speak", () => {
    expect(speakSupport(false, [], true)).toBe("hidden");
  });

  it("shows Play while the voice list is still empty", () => {
    expect(speakSupport(true, [], false)).toBe("ready");
  });

  it("explains instead of offering Play once it knows there is no Mandarin voice", () => {
    expect(speakSupport(true, [{ lang: "en-US" }], true)).toBe("none");
  });
});

describe("tokensInRange", () => {
  it("marks the tokens that overlap a spoken sentence", () => {
    const tokens = [{ text: "我是" }, { text: "学生" }, { text: "。" }, { text: "她" }];
    expect(tokensInRange(tokens, 0, 5)).toEqual({ from: 0, to: 3 });
  });
});

describe("speechChunks on long sentences", () => {
  it("terminates when a comma sits exactly at the length limit", () => {
    const body = "我".repeat(80) + "，" + "你".repeat(60) + "。";
    const chunks = speechChunks(body);
    // Used to recurse forever (a 81-char piece re-split at the same comma).
    expect(chunks.map((c) => c.text).join("")).toBe(body);
  });

  it("splits a long comma-chained sentence into short pieces", () => {
    const body = Array.from({ length: 40 }, () => "他走到门口看了看天").join("，") + "。";
    const chunks = speechChunks(body);
    expect(chunks.length).toBeGreaterThan(4);
    expect(chunks.every((c) => c.text.length <= 80)).toBe(true);
    expect(chunks.map((c) => body.slice(c.start, c.end)).join("")).toBe(body);
  });
});
