import Link from "next/link";

export default function ResultPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <p>結果画面は、次の段階で作ります。</p>
      <Link href="/" className="mt-4 inline-block py-3 underline">
        戻る
      </Link>
    </main>
  );
}
