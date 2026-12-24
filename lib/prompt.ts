// AIに貼り付ける指示文を作る（このアプリからは何も送信しない）
import type { Answers } from "@/lib/templates";
import type { Platform } from "@/components/DraftProvider";

export const TONES = ["やさしい", "元気", "落ち着いた"] as const;
export type Tone = (typeof TONES)[number];

export function buildPrompt(
  answers: Answers,
  platform: Platform,
  tone: Tone,
): string {
  const name = platform === "instagram" ? "Instagram" : "X";

  const rules = [
    "健康効果を断定しない",
    "会社名や商品名を入れない",
    "回答に書かれていない体験を足さない",
    "ハッシュタグは付けない",
    // Xは、ハッシュタグを後から足せるように短めにする
    ...(platform === "x" ? ["日本語で100文字以内にする"] : []),
    "質問の項目名は書かず、自然な文章にする",
    "投稿する文章だけを出力する",
  ];

  return [
    `次の回答をもとに、${name}に投稿する日本語の文章を1つ書いてください。`,
    `雰囲気：${tone}`,
    "",
    "【回答】",
    `・今日やった健康習慣：${answers.habit.trim()}`,
    `・やってみて感じたこと：${answers.feeling.trim()}`,
    `・誰に伝えたい：${answers.audience.trim()}`,
    `・ひとことで言うと：${answers.message.trim()}`,
    "",
    "【守ること】",
    ...rules.map((rule) => `・${rule}`),
  ].join("\n");
}
