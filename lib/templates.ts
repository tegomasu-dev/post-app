// 4つの質問への回答
export type Answers = {
  habit: string; // 今日やった健康習慣
  feeling: string; // やってみて感じたこと
  audience: string; // 誰に伝えたい
  message: string; // ひとことで言うと
};

// Instagram用のハッシュタグの候補
export const HASHTAGS = [
  "#健康習慣",
  "#セルフケア",
  "#今日の記録",
  "#暮らしを整える",
];

// 末尾の句読点を取る（型で「。」を足すときに重ならないようにする）
function trimPunctuation(text: string): string {
  return text.trim().replace(/[。．.、,\s]+$/, "");
}

// 文の終わりに「。」を付ける。「！」「？」などで終わる場合はそのまま
function toSentence(text: string): string {
  const body = trimPunctuation(text);
  return /[！？!?…]$/.test(body) ? body : `${body}。`;
}

export function buildInstagramDraft(answers: Answers): string {
  // 「忙しい人へ」「忙しい人に」と入力されても「へへ」「にへ」にならないようにする
  const audience = trimPunctuation(answers.audience).replace(/[へに]$/, "");

  return [
    `今日は、${toSentence(answers.habit)}`,
    toSentence(answers.feeling),
    `${audience}へ。${toSentence(answers.message)}`,
  ].join("\n\n");
}

export function buildXDraft(answers: Answers): string {
  return [answers.message.trim(), answers.feeling.trim()].join("\n\n");
}

// 下書きの後ろに、選んだハッシュタグを付ける
export function appendHashtags(draft: string, tags: string[]): string {
  if (tags.length === 0) return draft;
  return `${draft}\n\n${tags.join(" ")}`;
}
