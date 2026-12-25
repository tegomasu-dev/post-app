const ITEMS = [
  "事業者名（関わっている会社やお店の名前）が分かるようにした",
  "勧誘の目的（申し込みや購入をすすめること）がある場合は、はっきり書いた",
  "PR表記（広告であることの表示）を確認した",
];

// 商品や仕事に関わる投稿のための確認欄（チェックは保存しない）
export function ConfirmChecklist() {
  return (
    <fieldset className="mt-4 rounded-lg border border-gray-400 p-3">
      <legend className="px-1 font-bold">投稿前の確認</legend>
      <p className="text-sm">商品や仕事に関わる投稿の場合は、確認してください。</p>
      {ITEMS.map((item) => (
        <label key={item} className="flex min-h-11 items-center gap-3 py-2 text-sm">
          <input type="checkbox" className="size-6 shrink-0 accent-emerald-700" />
          <span>{item}</span>
        </label>
      ))}
      <p className="mt-2 text-xs">
        言葉の色付けとこの確認欄は補助です。法律や会社の規約に合うことは保証しません。
      </p>
    </fieldset>
  );
}
