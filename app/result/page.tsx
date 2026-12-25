"use client";

import Link from "next/link";
import { useState } from "react";
import { ConfirmChecklist } from "@/components/ConfirmChecklist";
import { CopyButton } from "@/components/CopyButton";
import { useDraft, type Platform } from "@/components/DraftProvider";
import { HighlightPreview } from "@/components/HighlightPreview";
import { PromptSection } from "@/components/PromptSection";
import { XCounter } from "@/components/XCounter";
import { HASHTAGS, appendHashtags } from "@/lib/templates";

const PLATFORMS: { key: Platform; label: string }[] = [
  { key: "instagram", label: "Instagram用" },
  { key: "x", label: "X用" },
];

export default function ResultPage() {
  const { drafts, updateDraft, tags, toggleTag } = useDraft();
  const [platform, setPlatform] = useState<Platform>("instagram");

  // 回答せずに開いた場合や、再読み込みした場合
  if (!drafts) {
    return (
      <main className="mx-auto w-full max-w-md px-4 py-8">
        <p>下書きがまだありません。先に4つの質問に答えてください。</p>
        <Link href="/" className="mt-4 inline-block py-3 underline">
          質問の画面へ
        </Link>
      </main>
    );
  }

  const finalText =
    platform === "instagram"
      ? appendHashtags(drafts.instagram, tags)
      : drafts.x;

  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <Link href="/" className="inline-block py-2 underline">
        ← 戻る
      </Link>
      <h1 className="mt-2 text-xl font-bold">下書き</h1>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {PLATFORMS.map((p) => (
          <button
            key={p.key}
            type="button"
            aria-pressed={platform === p.key}
            onClick={() => setPlatform(p.key)}
            className="min-h-12 rounded-lg border border-emerald-700 font-bold aria-pressed:bg-emerald-700 aria-pressed:text-white"
          >
            {p.label}
          </button>
        ))}
      </div>

      <label className="mt-4 flex flex-col gap-2">
        <span className="font-bold">手直しできます</span>
        <textarea
          rows={10}
          value={drafts[platform]}
          onChange={(e) => updateDraft(platform, e.target.value)}
          className="w-full rounded-lg border border-gray-400 p-3 text-base"
        />
      </label>
      {platform === "x" && <XCounter text={finalText} />}

      {platform === "instagram" && (
        <div className="mt-4">
          <p className="font-bold">ハッシュタグ（タップで付け外し）</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {HASHTAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={tags.includes(tag)}
                onClick={() => toggleTag(tag)}
                className="min-h-11 rounded-full border border-emerald-700 px-4 aria-pressed:bg-emerald-700 aria-pressed:text-white"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      <section className="mt-6">
        <h2 className="font-bold">コピーされる文</h2>
        <HighlightPreview text={finalText} />
        <ConfirmChecklist />
        <div className="mt-4">
          <CopyButton text={finalText} label="下書きをコピー" />
        </div>
      </section>

      <PromptSection platform={platform} />
    </main>
  );
}
