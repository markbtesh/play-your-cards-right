"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { validateCommentPreview, type CommentDraft, type CommentErrors } from "@/lib/comment-preview";
import { sampleThreads } from "@/lib/sample-comments";
import type { Person } from "@/lib/authors";
import { PersonAvatar } from "./person-avatar";

type Posted = { id: string; name: string; body: string; at: string };
type Item = { id: string; name: string; body: string; author?: boolean; mine?: Posted; replies?: Item[] };

const isPosted = (value: unknown): value is Posted =>
  typeof value === "object" && value !== null && ["id", "name", "body", "at"].every((key) => typeof (value as Record<string, unknown>)[key] === "string");
const timeLabel = (iso: string) => {
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 1440) return `${Math.round(minutes / 60)} hr ago`;
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

// Reader questions under posts and news. A reader's own comments are kept in this browser only.
export function CommentPreview({ slug, topic, kind, author }: { slug: string; topic: string; kind: "blog" | "news"; author: Person }) {
  const storageKey = `pycr:comments:${slug}`;
  const [mine, setMine] = useState<Posted[]>([]);
  const [draft, setDraft] = useState<CommentDraft>({ name: "", body: "" });
  const [errors, setErrors] = useState<CommentErrors>({});
  const [sort, setSort] = useState<"top" | "newest">("top");
  const [helpful, setHelpful] = useState<string[]>([]);
  const nameRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]");
      setMine(Array.isArray(saved) ? saved.filter(isPosted) : []);
    } catch { setMine([]); }
  }, [storageKey]);

  const samples: Item[] = (kind === "blog" ? sampleThreads[topic] || [] : []).map((thread, index) => ({
    id: `sample-${index}`, name: thread.name, body: thread.body,
    replies: [{ id: `sample-${index}-reply`, name: author.name, author: true, body: thread.reply }],
  }));
  const own: Item[] = mine.map((comment) => ({ id: comment.id, name: comment.name, body: comment.body, mine: comment }));
  const items = sort === "top" ? [...samples, ...own] : [...own.slice().reverse(), ...samples];
  const count = items.reduce((total, item) => total + 1 + (item.replies?.length || 0), 0);

  function change(field: keyof CommentDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }
  function ask(text: string) {
    change("body", text);
    bodyRef.current?.focus();
  }
  function post(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateCommentPreview(draft);
    setErrors(result.errors);
    if (result.errors.body) { bodyRef.current?.focus(); return; }
    if (result.errors.name) { nameRef.current?.focus(); return; }
    const next = [...mine, { id: Date.now().toString(36), name: result.value.name, body: result.value.body, at: new Date().toISOString() }];
    setMine(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* The comment still shows for this visit. */ }
    setDraft((current) => ({ ...current, body: "" }));
    setSort("newest");
  }
  function remove(id: string) {
    const next = mine.filter((comment) => comment.id !== id);
    setMine(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Ignore unavailable storage. */ }
  }

  const renderItem = (item: Item) => <li key={item.id} className="discussion-item" data-author={item.author || undefined}>
    <p className="discussion-meta">
      {item.author && <PersonAvatar person={author} size={26} />}
      <strong>{item.name}</strong>
      {item.author && <span className="discussion-badge">Author</span>}
      {item.mine && <span className="discussion-time"><time dateTime={item.mine.at}>{timeLabel(item.mine.at)}</time> · Only visible to you</span>}
    </p>
    <p className="discussion-body">{item.body}</p>
    <div className="discussion-actions">
      <button type="button" aria-pressed={helpful.includes(item.id)} onClick={() => setHelpful((current) => current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id])}>Helpful</button>
      <button type="button" onClick={() => ask(`@${item.name} `)}>Reply</button>
      {item.mine && <button type="button" onClick={() => remove(item.id)}>Delete</button>}
    </div>
    {item.replies && <ol className="discussion-replies">{item.replies.map(renderItem)}</ol>}
  </li>;

  return (
    <section className="discussion" id="comments" aria-labelledby="discussion-heading">
      <header className="discussion-head">
        <span className="ed-kicker">{count ? `${count} ${count === 1 ? "comment" : "comments"}` : "Discussion"}</span>
        <h2 id="discussion-heading">Reader questions<span>.</span></h2>
        {items.length > 1 && <div className="discussion-sort" role="group" aria-label="Sort comments">
          <button type="button" aria-pressed={sort === "top"} onClick={() => setSort("top")}>Top</button>
          <button type="button" aria-pressed={sort === "newest"} onClick={() => setSort("newest")}>Newest</button>
        </div>}
      </header>

      <div className="discussion-main">
        <form className="discussion-composer" onSubmit={post} noValidate>
          <label htmlFor="comment-body"><PersonAvatar person={author} size={30} />Ask {author.name.split(" ")[0]}</label>
          <textarea ref={bodyRef} id="comment-body" name="body" rows={4} maxLength={1200} value={draft.body}
            onChange={(event) => change("body", event.target.value)}
            aria-invalid={Boolean(errors.body)} aria-describedby={errors.body ? "comment-body-error" : "comment-guideline"} />
          {errors.body && <p id="comment-body-error" className="discussion-error">{errors.body}</p>}
          <div className="discussion-compose-row">
            <label htmlFor="comment-name">Display name</label>
            <input ref={nameRef} id="comment-name" name="name" autoComplete="nickname" maxLength={40} value={draft.name} onChange={(event) => change("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "comment-name-error" : undefined} />
            <button type="submit">Post</button>
          </div>
          {errors.name && <p id="comment-name-error" className="discussion-error">{errors.name}</p>}
          <p id="comment-guideline" className="discussion-guideline">{draft.body.length > 1000 && <span>{draft.body.length.toLocaleString("en-US")} / 1,200</span>}Don’t post account numbers or card details.</p>
        </form>

        {items.length > 0 && <ol className="discussion-thread">{items.map(renderItem)}</ol>}
      </div>
    </section>
  );
}
