import type { Metadata } from "next";
import { DraftProvider } from "@/components/DraftProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "健康習慣の投稿下書きメーカー",
  description: "4つの質問に答えて、InstagramとXの投稿の下書きを作ります。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <DraftProvider>{children}</DraftProvider>
      </body>
    </html>
  );
}
