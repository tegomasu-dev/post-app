"use client";

import { useState } from "react";

// 渡された文をコピーするボタン
export function CopyButton({ text, label }: { text: string; label: string }) {
  // コピーした文を覚えておく。中身が変わったら表示を元に戻す
  const [result, setResult] = useState<{ text: string; ok: boolean } | null>(
    null,
  );
  const current = result?.text === text ? result : null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setResult({ text, ok: true });
    } catch {
      setResult({ text, ok: false });
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleCopy}
        className="min-h-14 w-full rounded-full bg-emerald-700 text-lg font-bold text-white"
      >
        {label}
      </button>
      <p role="status" className="mt-2 text-center text-sm">
        {current?.ok === true && "コピーしました"}
        {current?.ok === false &&
          "コピーできませんでした。上の文を長押しして選び、コピーしてください。"}
      </p>
    </div>
  );
}
