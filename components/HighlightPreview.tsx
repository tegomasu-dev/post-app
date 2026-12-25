import { splitByCheckWords } from "@/lib/checkWords";

// コピーされる文を表示して、見直してほしい言葉に色を付ける
export function HighlightPreview({ text }: { text: string }) {
  const parts = splitByCheckWords(text);
  const found = parts.some((part) => part.needsCheck);

  return (
    <>
      <p className="mt-2 whitespace-pre-wrap wrap-break-word rounded-lg border border-dashed border-gray-400 p-3">
        {parts.map((part, index) =>
          part.needsCheck ? (
            <mark
              key={index}
              className="bg-yellow-300 font-bold text-black underline"
            >
              {part.text}
            </mark>
          ) : (
            part.text
          ),
        )}
      </p>
      {found && (
        <p role="status" className="mt-2 text-sm font-bold text-red-600">
          色が付いた言葉は、効果を言い切る表現になっていないか見直してください。
        </p>
      )}
    </>
  );
}
