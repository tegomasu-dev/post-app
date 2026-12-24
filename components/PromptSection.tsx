"use client";

import { CopyButton } from "@/components/CopyButton";
import { useDraft, type Platform } from "@/components/DraftProvider";
import { TONES, buildPrompt } from "@/lib/prompt";

// AIに貼り付ける指示文のエリア
export function PromptSection({ platform }: { platform: Platform }) {
  const { answers, tone, setTone } = useDraft();
  const prompt = buildPrompt(answers, platform, tone);

  return (
    <section className="mt-8 border-t border-gray-300 pt-6">
      <h2 className="font-bold">AIに文章を作ってもらう場合</h2>
      <p className="mt-2 text-sm">
        指示文をコピーしてAIに貼り、できた文を上の手直し欄の文と入れ替えてください。
      </p>

      <p className="mt-4 font-bold">雰囲気</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {TONES.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tone === t}
            onClick={() => setTone(t)}
            className="min-h-11 rounded-lg border border-emerald-700 aria-pressed:bg-emerald-700 aria-pressed:text-white"
          >
            {t}
          </button>
        ))}
      </div>

      <p className="mt-4 rounded-lg bg-amber-100 p-3 text-sm text-amber-950">
        指示文をAIに貼ると、回答の内容がそのAIのサービスに送られます。名前などが入っていないか確認してください。
      </p>

      <p className="mt-4 whitespace-pre-wrap wrap-break-word rounded-lg border border-dashed border-gray-400 p-3 text-sm">
        {prompt}
      </p>
      <div className="mt-4">
        <CopyButton text={prompt} label="指示文をコピー" />
      </div>
    </section>
  );
}
