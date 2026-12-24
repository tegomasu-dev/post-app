"use client";

// 回答と下書きを、入力画面と結果画面で共有する入れ物。
// ブラウザの中だけで持つので、再読み込みすると消える。
import { createContext, useContext, useState } from "react";
import {
  HASHTAGS,
  buildInstagramDraft,
  buildXDraft,
  type Answers,
} from "@/lib/templates";

export type Platform = "instagram" | "x";
type Drafts = Record<Platform, string>;

type DraftContextValue = {
  answers: Answers;
  updateAnswer: (key: keyof Answers, value: string) => void;
  drafts: Drafts | null; // まだ作っていないときは null
  createDrafts: () => void;
  updateDraft: (platform: Platform, text: string) => void;
  tags: string[]; // Instagram用に選んだハッシュタグ
  toggleTag: (tag: string) => void;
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
  const [tags, setTags] = useState<string[]>([]);

  function updateAnswer(key: keyof Answers, value: string) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  function createDrafts() {
    setDrafts({
      instagram: buildInstagramDraft(answers),
      x: buildXDraft(answers),
    });
  }

  function updateDraft(platform: Platform, text: string) {
    setDrafts((current) => current && { ...current, [platform]: text });
  }

  // 付いていれば外し、なければ付ける。並び順は候補の順にそろえる
  function toggleTag(tag: string) {
    setTags((current) =>
      HASHTAGS.filter((t) =>
        t === tag ? !current.includes(t) : current.includes(t),
      ),
    );
  }

  return (
    <DraftContext
      value={{
        answers,
        updateAnswer,
        drafts,
        createDrafts,
        updateDraft,
        tags,
        toggleTag,
      }}
    >
      {children}
    </DraftContext>
  );
}

export function useDraft() {
  const value = useContext(DraftContext);
  if (!value) throw new Error("DraftProvider の中で使ってください");
  return value;
}
