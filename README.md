# 굿윌스토어 앱

굿윌스토어(밀알복지재단)의 **방문·구매 경험**을 개선하는 모바일 앱 프로토타입입니다.
가천대 P-실무 수업 팀 프로젝트(선택과제 B, 2030 타깃)로 만들고 있습니다.

> 학생 팀 프로젝트이며 굿윌스토어·밀알복지재단의 공식 앱이 아닙니다.

## 화면 진행 상황

| # | 화면 | 담당 | 상태 |
|---|---|---|---|
| 1 | 홈 | | 시작 전 |
| 2 | | | 시작 전 |
| 3 | | | 시작 전 |
| 4 | | | 시작 전 |
| 5 | | | 시작 전 |
| 6 | | | 시작 전 |

디자인 시안 이미지는 `docs/screens/`에 `01-home.png`처럼 번호를 붙여서 넣습니다.

## 기술 스택

- Next.js (App Router) + TypeScript
- Tailwind CSS
- 배포: Vercel (`main` 브랜치에 합쳐지면 자동 배포)

## 내 컴퓨터에서 실행하기

필요한 것: [Node.js](https://nodejs.org) 22 이상, [Git](https://git-scm.com)

```bash
git clone https://github.com/emily20041121-droid/goodwill-store.git
cd goodwill-store
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 열면 됩니다.
폰 화면 기준이라 개발자 도구(F12)에서 모바일 보기로 확인하세요.

## 폴더 구조

```
src/app/          화면(페이지)마다 폴더 하나
src/components/   여러 화면에서 같이 쓰는 부품 (탭바, 버튼 등)
src/data/         상품·매장 같은 데이터
public/           이미지, 아이콘
docs/screens/     디자인 시안 이미지
```

## 같이 작업하는 방법

[CONTRIBUTING.md](CONTRIBUTING.md)를 먼저 읽어주세요.

## 라이선스

[MIT](LICENSE)
