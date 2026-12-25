// 投稿前に見直してほしい言葉（効果を言い切る表現になりやすいもの）
// 言葉を増やすときは、この一覧に足す
const CHECK_WORDS = [
  "治る",
  "治り",
  "治っ",
  "治ら",
  "治れ",
  "治せ",
  "治し",
  "治す",
  "痩せ",
  "やせ",
  "ヤセ",
  "改善",
  "予防",
];

// かっこで囲むと、split の結果に見つかった言葉も残る
const PATTERN = new RegExp(`(${CHECK_WORDS.join("|")})`, "g");

export type TextPart = { text: string; needsCheck: boolean };

// 文を「ふつうの部分」と「見直してほしい言葉」に分ける
export function splitByCheckWords(text: string): TextPart[] {
  return text
    .split(PATTERN)
    .map((part, index) => ({ text: part, needsCheck: index % 2 === 1 }))
    .filter((part) => part.text !== "");
}
