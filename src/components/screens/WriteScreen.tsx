"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { POST_CATEGORIES, type Post, type PostCategory } from "@/data/posts";
import { update } from "@/lib/store";
import { PageHeader, card, screen } from "@/components/ui";
import { ME } from "@/components/screens/CommunityScreen";

const TITLE_MAX = 40;
const BODY_MAX = 500;

export default function WriteScreen() {
  const router = useRouter();
  const [category, setCategory] = useState<PostCategory>("발견템");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const canSubmit = title.trim().length > 0 && body.trim().length > 0 && !busy;

  async function pickImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      setImage(await shrinkImage(file));
    } catch {
      alert("사진을 불러오지 못했어요. 다른 사진으로 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    const post: Post = {
      id: `my-${Date.now()}`,
      category,
      author: ME.name,
      avatar: ME.avatar,
      createdAt: Date.now(),
      title: title.trim(),
      body: body.trim(),
      image: image ?? undefined,
      likes: 0,
      comments: [],
    };
    update((st) => ({ ...st, myPosts: [post, ...st.myPosts] }));
    router.push("/community");
  }

  return (
    <form onSubmit={submit} className={screen}>
      <PageHeader title="글쓰기" back={{ href: "/community", label: "커뮤니티" }} />

      <section className={`${card} space-y-4 px-4 py-4`}>
        <fieldset>
          <legend className="text-[13px] font-extrabold">분류</legend>
          <div className="mt-2 flex gap-2">
            {POST_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-1.5 text-[13px] font-bold transition ${
                  category === c ? "bg-brand text-white" : "border border-line bg-white text-navy"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="text-[13px] font-extrabold">제목</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value.slice(0, TITLE_MAX))}
            placeholder="어떤 걸 발견했나요?"
            className="mt-2 h-11 w-full rounded-[12px] border border-line bg-white px-3.5 text-[15px] font-semibold outline-none placeholder:font-medium placeholder:text-navy/35 focus:border-brand"
          />
        </label>

        <label className="block">
          <span className="flex justify-between text-[13px] font-extrabold">
            내용
            <span className="font-medium text-navy-soft">
              {body.length}/{BODY_MAX}
            </span>
          </span>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value.slice(0, BODY_MAX))}
            placeholder="매장, 가격, 상태 등을 자유롭게 적어주세요"
            rows={5}
            className="mt-2 w-full resize-none rounded-[12px] border border-line bg-white px-3.5 py-3 text-[14px] leading-relaxed outline-none placeholder:text-navy/35 focus:border-brand"
          />
        </label>

        <div>
          <span className="text-[13px] font-extrabold">사진</span>
          <div className="mt-2">
            {image ? (
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="첨부한 사진" className="aspect-[3/1.6] w-full rounded-[14px] object-cover" />
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  aria-label="사진 삭제"
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-navy/70 text-white"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex h-24 w-full flex-col items-center justify-center gap-1 rounded-[14px] border-2 border-dashed border-[#c3cff8] bg-white text-navy-soft active:bg-brand-tint"
              >
                <ImagePlus size={26} />
                <span className="text-[13px] font-semibold">{busy ? "불러오는 중…" : "사진 추가 (1장)"}</span>
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickImage} />
          </div>
        </div>
      </section>

      <button
        type="submit"
        disabled={!canSubmit}
        className="mt-4 w-full rounded-full bg-brand py-3.5 text-[16px] font-bold text-white shadow-[0_3px_0_rgb(23_25_85/0.2)] transition active:scale-[0.98] disabled:bg-line disabled:text-navy/40 disabled:shadow-none"
      >
        등록하기
      </button>
    </form>
  );
}

/** 사진을 가로 900px 이하 JPEG로 줄여서 저장 용량을 아낌 */
function shrinkImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      const scale = Math.min(1, 900 / img.width);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image load failed"));
    };
    img.src = url;
  });
}
