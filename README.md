# 백지첩 (WriteCoach) — 설치 및 배포 가이드

원고지와 연필 느낌의 담백한 글쓰기 앱. 쓰고, AI 평가·첨삭을 받고, 고쳐 쓴다. 24수 글쓰기 수업과 독서 기록, 달력·월간 리포트가 있다.

## 로컬 실행

```bash
cd writecoach
npm install
npm run dev
# → http://localhost:3000
```

`.env.local`은 커밋하지 않는다. 변수 이름은 `.env.example` 참고.

```
NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY   # 클라우드 동기화(빌드 시점에 필요)
KORDIC_API_KEY                                             # 우리말샘 사전(서버 전용)
GOOGLE_CLOUD_PROJECT=write-coach                           # 서버 AI(Vertex)
GOOGLE_CLOUD_LOCATION=global
GEMINI_MODEL=gemini-3.8-flash
```

로컬 AI 인증은 ADC: `gcloud auth application-default login` (계정 rlfjrl8518@gmail.com).

## AI 구조

- **기본: 서버 GCP Vertex AI(Gemini 3.x)** — 사용자는 API 키가 필요 없다. 브라우저 → `POST /api/ai` → `lib/vertex.ts`(`@google/genai`, ADC/서비스 계정).
  - 요청 `{system, user, maxTokens?, temperature?, json?, schema?, imageUrl?, stream?, model?}`
  - 응답: 일반 `{text}` / `stream:true`면 텍스트 델타 plain 스트림 / 오류 `{error}` (503 `AI_OFF` = 서버 AI 미설정, 429 한도, 413 너무 큼)
  - 사고(thinking) 토큰 때문에 JSON이 잘리지 않게 thinkingLevel LOW + 출력 토큰 여유분 2000.
  - IP(또는 IAP 사용자)당 5분 60회 인메모리 제한, 본문 200KB 제한.
- 이 계정의 Vertex는 **Gemini 2.5가 404**라 3.x만 쓴다: `gemini-3.8-flash`(기본), `gemini-3.7-flash`, `gemini-3.5-flash`, `gemini-3.1-pro-preview`, `gemini-3.1-flash-lite`.
- 선택: `/settings`에서 OpenAI·Gemini 개인 키(BYOK)로 바꿀 수 있다(`/api/openai`, `/api/gemini` 프록시, 키는 브라우저에만 저장).
- 설정 저장본에 `settingsVersion`이 생겼다. 예전 저장본(provider `openai`)은 처음 열 때 한 번 `gcp`로 바뀐다(키는 그대로 남음). 키 확인은 `aiReady(settings)`.

## 배포 (Cloud Run + IAP)

`output: 'standalone'` + `Dockerfile`(node 22 alpine, PORT 8080). 서울 리전, IAP로 본인 계정만 접근.

```bash
SETUP=1 bash scripts/gcp/deploy.sh   # 최초 1회: 실행 서비스 계정(aiplatform.user)·IAP 접근자 준비 + 배포
bash scripts/gcp/deploy.sh           # 재배포
```

- `NEXT_PUBLIC_SUPABASE_*`는 빌드 시점 값이라 스크립트가 `.env.local`에서 그 둘만 뽑아 임시 `.env.production`을 만들고 끝나면 지운다.
- 런타임 변수는 `--update-env-vars`/`--update-secrets`만 쓴다(`--set-*` 금지, 빈 로컬 값으로 운영 값을 덮지 않음). `KORDIC_API_KEY`는 Secret Manager `kordic-api-key`가 있으면 그걸 쓴다.
- IAP OAuth 클라이언트는 콘솔에서 1회 설정해야 한다(스크립트 끝 안내 참고, chunil-lab README §10과 같은 절차). Supabase 로그인을 쓰면 Supabase Auth URL 설정에 Cloud Run URL 추가.
- 이 PC의 gcloud 기본 계정은 회사 계정이라 스크립트가 `--account=rlfjrl8518@gmail.com`을 붙인다.
- (예전 Vercel 배포도 그대로 가능하지만 서버 AI를 쓰려면 GCP 인증 설정이 따로 필요하다.)

## 첫 실행 후 할 일

1. 바로 쓰면 된다 — 기본 AI는 서버 GCP Vertex AI라 키 입력이 필요 없다. 원하면 `/settings`에서 모델을 고르거나 개인 OpenAI/Gemini 키로 바꾼다.
2. 필요하면 로그인해서 클라우드 동기화 켜기 (`/login` → Supabase 계정)
3. `/writing`에서 글 작성 시작

## 페이지 구성

| 경로 | 기능 |
|---|---|
| `/` | 오늘 — 글감·질문을 보고 바로 쓰기(초안 자동 저장), 이어서 배울 수, 이달 쓴 날, 최근 글 |
| `/practice` | 수업 — 24수 목차, 배우기 → 고쳐 쓰기 → 한 편 쓰기 → 퇴고, 교정 노트 |
| `/writing` | 글 — 쓰기, 평가·첨삭(오른쪽 여백), 다른 의견(재심), 지난 글을 원고지로 보기 |
| `/writing/book` | 나의 문집 — 글을 골라 엮어 PDF로 저장 |
| `/books` | 책 — 독서 기록, 구절 모으기 |
| `/calendar` · `/report` | 기록 — 달력, 월간 리포트 |
| `/settings` · `/guide` · `/login` | 설정·가이드·로그인 |

예전 주소(`/journey /story /training /sentence /copy /expressions`)는 새 화면으로 넘겨 준다.

## 데이터 저장 구조

- 기본은 브라우저 `localStorage`에 전부 저장 (로그인 없이도 전부 동작)
- 로그인 시 Supabase에 백업되고, 기기 간 동기화됨 (`lib/supabase.ts`의 `mergeDBs`가 ID 단위로 병합, 삭제는 tombstone으로 추적)
- `/settings`에서 JSON 내보내기/가져오기로 수동 백업 가능

## 비용 참고

- 기본 AI 비용은 GCP 프로젝트 `write-coach`(Vertex AI)로 과금된다. Cloud Run은 min-instances 0이라 쓰지 않으면 거의 0원.
- BYOK를 고르면 OpenAI/Gemini 비용은 사용자 본인 키로 과금된다.

## 디자인: 원고지와 연필 (2026-12-18 개편)

게임 요소(묵당 이야기·요괴 시련·등불 스트릭·칭호·주간 편지·코치 채팅·비주얼노벨 장면·그림 에셋)를 모두 걷어 내고 담백한 글쓰기 앱으로 바꿨다. PC 기준(왼쪽 메뉴), 모바일은 아래 탭.

- **모양** (`app/globals.css` 한 파일): 미색 종이(`--paper`), 연필 회색 글씨(`--ink`), 원고지 칸 선(`--grid`), 붉은 교정(`--red`). 상자 테두리 대신 가는 선과 여백. 본문은 고운바탕, UI는 Pretendard. 어두운 종이 테마도 있다.
- **쓰는 면** (`.manuscript`): 원고지 줄이 깔린 textarea. **읽는 면** (`components/Manuscript.tsx`): 다 쓴 글을 20칸 원고지에 한 글자씩 앉히고, 첨삭에서 짚은 구절에 붉은 밑줄을 긋는다.
- **진도** (`lib/progress.ts`): 수의 세 단계(고쳐 쓰기·한 편 쓰기·퇴고)를 마치면 그 수를 마친 것. 기록(writings·drillLogs)에서 계산하고 따로 저장하는 상태는 없다. 예전 `db.game`·`db.journey`는 동기화 호환을 위해 형식만 남겨 두었다.
- **AI 말투**: 첨삭·피드백은 담백한 해요체. 수업 본문은 한다체 설명 + "~세요" 지시.

## 푸시 알림: 저녁 알림

정한 시각(한국 시간)까지 그날 글·수업 기록이 없으면 담백한 문구로 푸시 한 통을 보낸다. 쓴 날은 조용하다.

- **켜기**: `/settings` → "저녁 알림" (`components/PushOptIn.tsx`). iOS는 "홈 화면에 추가"로 설치한 앱에서만 된다(16.4+). `next dev`에선 서비스 워커가 꺼져 있어 동작하지 않는다.
- **서버**: `/api/push/key`·`/api/push/subscribe`(GET/POST/DELETE)·`/api/push/test`. 설정은 `gs://write-coach-sync/push/<sha256(email)[:32]>.json`.
- **서비스 워커**: `worker/index.js` (next-pwa `customWorkerDir`) — push 수신, 클릭 시 `/` 열기.
- **발송**: Cloud Run Job `writecoach-push`(`node scripts/push-cron.mjs`, 서비스와 같은 이미지)를 Cloud Scheduler `writecoach-push-hourly`가 매시 정각 실행.
- **키**: VAPID 공개 키는 env, 비공개 키는 Secret Manager `vapid-private-key`. 최초 1회 `SETUP=1 bash scripts/gcp/deploy.sh`.
- **점검**: `SYNC_BUCKET=write-coach-sync node scripts/push-cron.mjs --dry-run [--force-hour 21]` (보내지 않고 대상만 출력).
