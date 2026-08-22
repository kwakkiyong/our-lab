# 우리 사이 연구소

친구와 초대 링크를 공유하고, 캐릭터 심리테스트 결과를 친구 케미 화면에서 비교하는 모바일 웹 프로젝트입니다.

## 기술 구성

- Next.js App Router
- Vercel 배포
- Supabase Postgres
- Supabase 관리자 키는 Next.js Route Handler에서만 사용

## 로컬 실행

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Supabase 연결

1. Supabase에서 새 프로젝트를 만듭니다.
2. SQL Editor에서 `supabase/schema.sql` 내용을 실행합니다.
3. `.env.local`에 아래 값을 입력합니다.

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

`SUPABASE_SERVICE_ROLE_KEY`는 브라우저에 노출하면 안 됩니다. 이 프로젝트에서는 `/api/rooms` 서버 API만 해당 키를 사용합니다.

## Vercel 배포

1. 프로젝트를 GitHub 저장소에 올리고 Vercel에서 가져옵니다.
2. Vercel 프로젝트의 Environment Variables에 `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`를 등록합니다.
3. 배포 후 생성된 URL로 접속합니다.

별도의 빌드 설정은 필요하지 않으며 Vercel이 Next.js 프로젝트를 자동으로 감지합니다.

## 초대 흐름

1. 처음 방문한 사용자가 닉네임을 입력합니다.
2. 친구 케미 또는 결과 화면에서 하나의 친구방 초대 링크를 공유합니다.
3. 친구가 링크로 들어와 닉네임을 입력하고 원하는 테마 테스트를 완료합니다.
4. 같은 친구방의 결과가 테마별 친구 케미 맵에 나뉘어 표시됩니다.
5. 같은 테마를 다시 테스트하면 이전 캐릭터가 새 결과 캐릭터로 교체됩니다.

이전 버전의 테마별 초대방 스키마를 이미 실행했다면 `supabase/migrations/002_single_invite_room.sql`도 SQL Editor에서 실행해 주세요.
