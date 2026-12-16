export const POST_CATEGORIES = ["발견템", "쇼핑팁", "퀘스트"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];

export type Comment = {
  id: string;
  author: string;
  avatar: string;
  minutesAgo?: number; // 예시 데이터용
  createdAt?: number; // 내가 단 댓글
  editedAt?: number; // 내 댓글을 고친 시각
  text: string;
  replies?: Comment[];
};

export type Post = {
  id: string;
  category: PostCategory;
  author: string;
  avatar: string;
  minutesAgo?: number; // 예시 데이터용
  createdAt?: number; // 내가 쓴 글
  title: string;
  body: string;
  image?: string;
  likes: number;
  comments: Comment[];
};

// 처음 보여줄 예시 게시글
export const seedPosts: Post[] = [
  {
    id: "seed-1",
    category: "발견템",
    author: "굿윌러123",
    avatar: "/assets/avatar-sky1.png",
    minutesAgo: 120,
    title: "발렌시아가 발견",
    body: "굿윌스토어에서 발렌시아가 후드 발견...! 상태도 너무 좋고 진짜 득템했어요 ✨",
    image: "/assets/hoodie.png",
    likes: 24,
    comments: [
      {
        id: "c1",
        author: "빈티지러버",
        avatar: "/assets/avatar-sky2.png",
        minutesAgo: 60,
        text: "헐 어디 매장 ?",
        replies: [
          {
            id: "c1-r1",
            author: "굿윌러123",
            avatar: "/assets/avatar-sky1.png",
            minutesAgo: 60,
            text: "OO매장 빈티지 상태 굿!",
          },
        ],
      },
      { id: "c2", author: "득템요정", avatar: "/assets/avatar-sky2.png", minutesAgo: 50, text: "와 부럽다 ㅠㅠ" },
      { id: "c3", author: "중고마스터", avatar: "/assets/avatar-sky1.png", minutesAgo: 40, text: "가격 얼마였어요?" },
      { id: "c4", author: "굿윌러123", avatar: "/assets/avatar-sky1.png", minutesAgo: 35, text: "만 원대였어요!" },
    ],
  },
  {
    id: "seed-2",
    category: "쇼핑팁",
    author: "아침굿윌",
    avatar: "/assets/avatar-sky2.png",
    minutesAgo: 300,
    title: "새 물건은 오전에 제일 많아요",
    body: "매장 오픈하고 1시간 안에 가면 전날 들어온 기부 물품이 막 진열돼 있어요. 의류 코너부터 도는 거 추천!",
    likes: 41,
    comments: [
      { id: "c5", author: "굿윌러", avatar: "/assets/avatar.webp", minutesAgo: 200, text: "꿀팁 감사해요 🙏" },
    ],
  },
  {
    id: "seed-3",
    category: "퀘스트",
    author: "코드헌터",
    avatar: "/assets/avatar-sky1.png",
    minutesAgo: 1440,
    title: "4자리 코드 퀘스트 깼어요",
    body: "힌트 카드 마지막 하나가 진짜 안 보였는데 접수처 직원분이 살짝 알려주셨어요 ㅎㅎ 다들 화이팅!",
    likes: 17,
    comments: [],
  },
];
