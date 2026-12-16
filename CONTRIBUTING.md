# 같이 작업하는 규칙

규칙은 딱 하나입니다: **`main`에 직접 올리지 않는다.**
`main`은 Vercel에 바로 배포되는 버전이라, 각자 브랜치에서 작업하고 Pull Request(PR)로 합칩니다.

## 처음 한 번

1. 팀장에게 GitHub 아이디를 알려주고 초대 메일을 수락합니다.
2. 저장소를 받습니다.

```bash
git clone https://github.com/emily20041121-droid/goodwill-store.git
cd goodwill-store
npm install
```

## 작업할 때마다

```bash
# 1. 최신 main 받기
git switch main
git pull

# 2. 내 브랜치 만들기 (화면 이름으로)
git switch -c screen/home

# 3. 작업하고 저장
git add .
git commit -m "홈 화면 상단 배너 추가"

# 4. GitHub에 올리기
git push -u origin screen/home
```

5. GitHub 저장소 페이지에 뜨는 **Compare & pull request** 버튼을 누르고 PR을 만듭니다.
6. Vercel이 PR마다 미리보기 링크를 댓글로 달아줍니다. 폰으로 확인하세요.
7. 팀원 한 명이 확인하면 **Merge** → 자동 배포.

## 브랜치 이름

| 작업 | 예시 |
|---|---|
| 화면 만들기 | `screen/home`, `screen/store-map` |
| 버그 고치기 | `fix/tabbar-overlap` |
| 문서·이미지 | `docs/screens` |

## 겹치지 않게

- 화면 하나는 한 사람이 맡습니다. 담당은 README 표에 적습니다.
- 같이 쓰는 부품(`src/components/`)을 고칠 땐 단톡에 먼저 말합니다.
- 비밀번호, API 키는 절대 올리지 않습니다. `.env` 파일은 자동으로 제외됩니다.
