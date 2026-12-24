"use client";

import { useRouter } from "next/navigation";
import { useDraft } from "@/components/DraftProvider";
import type { Answers } from "@/lib/templates";

const QUESTIONS: {
  key: keyof Answers;
  label: string;
  example: string;
  rows: number;
}[] = [
  { key: "habit", label: "今日やった健康習慣", example: "例：朝に10分歩いた", rows: 2 },
  { key: "feeling", label: "やってみて感じたこと", example: "例：気分がすっきりした", rows: 3 },
  { key: "audience", label: "誰に伝えたい", example: "例：忙しい人", rows: 1 },
  { key: "message", label: "ひとことで言うと", example: "例：まずは10分から", rows: 1 },
];

export default function Home() {
  const router = useRouter();
  const { answers, updateAnswer, createDrafts } = useDraft();

  const emptyCount = QUESTIONS.filter((q) => !answers[q.key].trim()).length;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault(); // 入力内容をどこにも送らない
    if (emptyCount > 0) return;
    createDrafts();
    router.push("/result");
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <h1 className="text-xl font-bold">健康習慣の投稿下書きメーカー</h1>
      <p className="mt-2 text-sm">4つの質問に、短い文で答えてください。</p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
        {QUESTIONS.map((q, index) => (
          <label key={q.key} className="flex flex-col gap-2">
            <span className="font-bold">
              {index + 1}. {q.label}
            </span>
            <textarea
              rows={q.rows}
              value={answers[q.key]}
              onChange={(e) => updateAnswer(q.key, e.target.value)}
              placeholder={q.example}
              className="w-full rounded-lg border border-gray-400 p-3 text-base"
            />
          </label>
        ))}

        <button
          type="submit"
          disabled={emptyCount > 0}
          className="min-h-14 rounded-full bg-emerald-700 text-lg font-bold text-white disabled:bg-gray-400"
        >
          下書きを作る
        </button>
        {emptyCount > 0 && (
          <p className="text-center text-sm">
            あと{emptyCount}つ答えると、ボタンを押せます。
          </p>
        )}
      </form>
    </main>
  );
}
