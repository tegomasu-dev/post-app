"use client";

// 回答と下書きを、入力画面と結果画面で共有する入れ物。
// ブラウザの中だけで持つので、再読み込みすると消える。
import { createContext, useContext, useState } from "react";
import { buildInstagramDraft, buildXDraft, type Answers } from "@/lib/templates";

type Drafts = { instagram: string; x: string };

type DraftContextValue = {
  answers: Answers;
  updateAnswer: (key: keyof Answers, value: string) => void;
  drafts: Drafts | null; // まだ作っていないときは null
  createDrafts: () => void;
};

const emptyAnswers: Answers = {
  habit: "",
  feeling: "",
  audience: "",
  message: "",
};

const DraftContext = createContext<DraftContextValue | null>(null);

export function DraftProvider({ children }: { children: React.ReactNode }) {
  const [answers, setAnswers] = useState(emptyAnswers);
  const [drafts, setDrafts] = useState<Drafts | null>(null);

  function updateAnswer(key: keyof Answers, value: string) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  function createDrafts() {
    setDrafts({
      instagram: buildInstagramDraft(answers),
      x: buildXDraft(answers),
    });
  }

  return (
    <DraftContext value={{ answers, updateAnswer, drafts, createDrafts }}>
      {children}
    </DraftContext>
  );
}

export function useDraft() {
  const value = useContext(DraftContext);
  if (!value) throw new Error("DraftProvider の中で使ってください");
  return value;
}
