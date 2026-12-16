"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bookmark, Heart, MessageCircle, MoreHorizontal, Send, SquarePen } from "lucide-react";
import { POST_CATEGORIES, seedPosts, type Comment, type Post } from "@/data/posts";
import { timeAgo } from "@/lib/date";
import { update, useAppState, useProfile } from "@/lib/store";
import { useNowMinute } from "@/lib/useClock";
import { PageHeader, Segmented, card, screen, useToast } from "@/components/ui";

const FILTERS = ["전체", ...POST_CATEGORIES] as const;
type Filter = (typeof FILTERS)[number];


export default function CommunityScreen() {
  const s = useAppState();
  const [filter, setFilter] = useState<Filter>("전체");
  const [toast, showToast] = useToast();

  const posts = [...s.myPosts, ...seedPosts].filter((p) => filter === "전체" || p.category === filter);

  return (
    <div className={screen}>
      <PageHeader
        title="커뮤니티"
        action={
          <Link
            href="/community/write"
            aria-label="글쓰기"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-white drop-shadow-[0_3px_5px_rgb(52_70_156/0.45)] active:bg-white/30"
          >
            <SquarePen size={28} strokeWidth={2.2} />
          </Link>
        }
      />

      <Segmented label="게시판 분류" options={FILTERS} value={filter} onChange={setFilter} />

      <div className="mt-3 space-y-3">
        {posts.length === 0 && (
          <p className={`${card} px-5 py-10 text-center text-[14px] font-semibold text-navy-soft`}>
            아직 글이 없어요. 첫 글을 남겨보세요!
          </p>
        )}
        {posts.map((p) => (
          <PostCard key={p.id} post={p} onToast={showToast} />
        ))}
      </div>

      {toast}
    </div>
  );
}

function PostCard({ post, onToast }: { post: Post; onToast: (m: string) => void }) {
  const s = useAppState();
  const now = useNowMinute();
  const [showAll, setShowAll] = useState(false);
  const me = useProfile();
  const [draft, setDraft] = useState("");

  const liked = !!s.liked[post.id];
  const saved = !!s.bookmarked[post.id];
  const comments = [...post.comments, ...(s.myComments[post.id] ?? [])];
  const commentCount = comments.reduce((n, c) => n + 1 + (c.replies?.length ?? 0), 0);
  const visible = showAll ? comments : comments.slice(0, 1);
  const isMine = s.myPosts.some((p) => p.id === post.id);
  const myCommentIds = new Set((s.myComments[post.id] ?? []).map((c) => c.id));

  function editComment(id: string, text: string) {
    update((st) => ({
      ...st,
      myComments: {
        ...st.myComments,
        [post.id]: (st.myComments[post.id] ?? []).map((c) => (c.id === id ? { ...c, text, editedAt: Date.now() } : c)),
      },
    }));
    onToast("댓글을 수정했어요");
  }

  function deleteComment(id: string) {
    if (!window.confirm("이 댓글을 삭제할까요?")) return;
    update((st) => ({
      ...st,
      myComments: { ...st.myComments, [post.id]: (st.myComments[post.id] ?? []).filter((c) => c.id !== id) },
    }));
    onToast("댓글을 삭제했어요");
  }

  function toggle(key: "liked" | "bookmarked") {
    update((st) => ({ ...st, [key]: { ...st[key], [post.id]: !st[key][post.id] } }));
    if (key === "bookmarked") onToast(saved ? "저장을 취소했어요" : "게시글을 저장했어요");
  }

  function addComment(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const c: Comment = { id: `mc-${Date.now()}`, author: me.nickname, avatar: me.avatar, createdAt: Date.now(), text };
    update((st) => ({
      ...st,
      myComments: { ...st.myComments, [post.id]: [...(st.myComments[post.id] ?? []), c] },
    }));
    setDraft("");
    setShowAll(true);
  }

  function more() {
    if (isMine) {
      if (window.confirm("이 글을 삭제할까요?")) {
        update((st) => ({ ...st, myPosts: st.myPosts.filter((p) => p.id !== post.id) }));
        onToast("글을 삭제했어요");
      }
    } else {
      onToast("신고·차단 기능은 준비 중이에요");
    }
  }

  return (
    <article className={`${card} px-4 pb-3 pt-4`}>
      <header className="flex items-center gap-2.5">
        <Image
          src={post.avatar}
          alt=""
          width={66}
          height={64}
          className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
        />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-extrabold leading-tight">{post.author}</p>
          <p className="text-[12px] font-medium text-navy-soft">
            <When post={post} now={now} /> · {post.category}
          </p>
        </div>
        <button type="button" onClick={more} aria-label="더보기" className="rounded-full p-1 active:bg-line">
          <MoreHorizontal size={22} />
        </button>
      </header>

      <h2 className="mt-3 text-[19px] font-black leading-snug">{post.title}</h2>
      <p className="mt-1 whitespace-pre-line text-[14px] font-medium leading-relaxed">{post.body}</p>

      {post.image && (
        // 사용자가 올린 사진은 data URL이라 next/image 대신 img 사용
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.image} alt="" className="mt-3 aspect-[3/1.05] w-full rounded-[14px] object-cover" />
      )}

      <div
        className={`mt-3 flex items-center gap-5 text-[14px] font-semibold ${
          comments.length > 0 || showAll ? "border-b border-line pb-2.5" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => toggle("liked")}
          aria-pressed={liked}
          className="flex items-center gap-1.5 active:scale-90"
        >
          <Heart size={20} className={liked ? "fill-rose-500 text-rose-500" : ""} />
          좋아요 {post.likes + (liked ? 1 : 0)}
        </button>
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="flex items-center gap-1.5 active:scale-90"
        >
          <MessageCircle size={20} />
          댓글 {commentCount}
        </button>
        <button
          type="button"
          onClick={() => toggle("bookmarked")}
          aria-pressed={saved}
          aria-label="저장"
          className="ml-auto active:scale-90"
        >
          <Bookmark size={20} className={saved ? "fill-navy" : ""} />
        </button>
      </div>

      {comments.length > 0 && (
        <ul className="mt-2.5 space-y-2.5">
          {visible.map((c) => (
            <li key={c.id}>
              <CommentRow
                c={c}
                now={now}
                mine={myCommentIds.has(c.id)}
                onEdit={(text) => editComment(c.id, text)}
                onDelete={() => deleteComment(c.id)}
              />
              {c.replies?.map((r) => (
                <div key={r.id} className="ml-4 mt-2 flex gap-1.5">
                  <span aria-hidden className="mt-0 h-4 w-3 shrink-0 rounded-bl-md border-b-2 border-l-2 border-line" />
                  <CommentRow c={r} now={now} />
                </div>
              ))}
            </li>
          ))}
        </ul>
      )}
      {comments.length > 1 && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="mt-2 text-[12px] font-bold text-brand"
        >
          {showAll ? "댓글 접기" : `댓글 ${commentCount}개 모두 보기`}
        </button>
      )}

      {showAll && (
        <form onSubmit={addComment} className="mt-2.5 flex items-center gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="댓글을 남겨보세요"
            aria-label="댓글 입력"
            className="h-9 min-w-0 flex-1 rounded-full border border-line bg-white px-4 text-[13px] outline-none focus:border-brand"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="댓글 등록"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white disabled:bg-line"
          >
            <Send size={16} />
          </button>
        </form>
      )}
    </article>
  );
}

function CommentRow({
  c,
  now,
  mine = false,
  onEdit,
  onDelete,
}: {
  c: Comment;
  now: number | null;
  mine?: boolean;
  onEdit?: (text: string) => void;
  onDelete?: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(c.text);

  function startEdit() {
    setText(c.text);
    setEditing(true);
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    const next = text.trim();
    if (!next) return;
    if (next !== c.text) onEdit?.(next);
    setEditing(false);
  }

  return (
    <div className="flex min-w-0 flex-1 gap-2">
      <Image src={c.avatar} alt="" width={60} height={58} className="h-7 w-7 shrink-0 rounded-full object-cover" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-1">
          <p className="text-[13px] font-extrabold leading-tight">
            {c.author}{" "}
            <span className="ml-1 text-[11px] font-medium text-navy-soft">
              <When post={c} now={now} />
              {c.editedAt && " · 수정됨"}
            </span>
          </p>
          {mine && !editing && (
            <span className="ml-auto flex shrink-0 gap-2 text-[11px] font-bold text-navy-soft">
              <button type="button" onClick={startEdit} className="active:text-brand">
                수정
              </button>
              <button type="button" onClick={onDelete} className="active:text-rose-500">
                삭제
              </button>
            </span>
          )}
        </div>
        {editing ? (
          <form onSubmit={save} className="mt-1 flex items-center gap-1.5">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setEditing(false)}
              autoFocus
              aria-label="댓글 수정"
              className="h-8 min-w-0 flex-1 rounded-full border border-brand bg-white px-3 text-[13px] outline-none"
            />
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="h-8 shrink-0 rounded-full px-2.5 text-[12px] font-bold text-navy-soft active:bg-line"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!text.trim()}
              className="h-8 shrink-0 rounded-full bg-brand px-3 text-[12px] font-bold text-white disabled:bg-line"
            >
              저장
            </button>
          </form>
        ) : (
          <p className="whitespace-pre-line break-words text-[13px] font-medium leading-snug">{c.text}</p>
        )}
      </div>
    </div>
  );
}

/** "2시간 전". 시간은 브라우저에서만 계산 (서버 렌더 땐 예시 시간 그대로) */
function When({ post, now }: { post: { minutesAgo?: number; createdAt?: number }; now: number | null }) {
  if (post.createdAt) return <>{now ? timeAgo(post.createdAt, now) : "방금 전"}</>;
  return <>{timeAgo(0, (post.minutesAgo ?? 0) * 60000)}</>;
}
