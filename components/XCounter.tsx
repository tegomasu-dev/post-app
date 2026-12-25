import { X_LIMIT, countX } from "@/lib/countX";

// Xの文字数を「日本語で何文字分 / 140」で表示する
export function XCounter({ text }: { text: string }) {
  const weight = countX(text);
  const over = weight > X_LIMIT;

  return (
    <p
      className={`mt-2 text-right text-sm ${over ? "font-bold text-red-600" : ""}`}
    >
      {Math.ceil(weight / 2)} / {X_LIMIT / 2}文字
      {over && `（${Math.ceil((weight - X_LIMIT) / 2)}文字超えています）`}
    </p>
  );
}
