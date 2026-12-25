// Xの文字数の数え方（目安）
// 日本語と絵文字は2、半角英数字は1、URLは長さに関係なく23。上限は280。

export const X_LIMIT = 280;
const URL_WEIGHT = 23;

// 1文字を「1」と数える文字コードの範囲（それ以外は2）
const LIGHT_RANGES = [
  [0, 4351],
  [8192, 8205],
  [8208, 8223],
  [8242, 8247],
];

const EMOJI = /\p{Emoji_Presentation}|\p{Regional_Indicator}|\uFE0F|\u20E3/u;
const URL_PATTERN = /https?:\/\/[!-~]+/g;

function charWeight(char: string): number {
  const code = char.codePointAt(0)!;
  return LIGHT_RANGES.some(([from, to]) => code >= from && code <= to) ? 1 : 2;
}

export function countX(text: string): number {
  const normalized = text.normalize("NFC");
  const urlCount = normalized.match(URL_PATTERN)?.length ?? 0;
  const rest = normalized.replace(URL_PATTERN, "");

  let total = urlCount * URL_WEIGHT;
  // 見た目の1文字ずつに分ける（家族の絵文字などを1つとして数えるため）
  for (const { segment } of new Intl.Segmenter().segment(rest)) {
    if (EMOJI.test(segment)) {
      total += 2;
    } else {
      for (const char of segment) total += charWeight(char);
    }
  }
  return total;
}
