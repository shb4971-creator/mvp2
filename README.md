# 전국 사찰 기와·연등불사 플랫폼 MVP

지금까지 논의한 기능을 하나로 합친 통합 MVP입니다.

## 포함 기능

### 사용자
- 메인 페이지
- 전국 사찰 리스트
- 지역/키워드 검색
- 사찰별 서비스 페이지
- 기와불사 신청
- 연등불사 신청
- 기와/연등 위치 선택
- 이름/기도문/후원금액 입력
- 토스페이먼츠 결제창 연결 구조
- 데모 신청 접수
- 승인완료 서원 노출

### 관리자
- 관리자 모드
- 대시보드
- 사찰 관리
- 후원 관리
- 승인대기/승인완료/숨김 필터
- 승인/숨김/삭제 처리
- 결제합계 확인

## 실행 방법

```bash
npm install
npm run dev
```

접속:

```text
http://localhost:5173
```

## Vercel 배포

GitHub에 아래 구조가 그대로 올라가야 합니다.

```text
api/
src/
index.html
package.json
vite.config.js
README.md
.env.example
```

특히 `src/main.jsx`가 빠지면 Vercel 빌드가 실패합니다.

## 환경변수

`.env.example`을 `.env`로 복사하세요.

```bash
copy .env.example .env
```

토스페이먼츠 테스트 키 입력:

```env
VITE_TOSS_CLIENT_KEY=test_ck_...
VITE_APP_BASE_URL=http://localhost:5173
TOSS_SECRET_KEY=test_sk_...
```

Vercel에도 동일한 환경변수를 등록하세요.

## 다음 개발 단계

1. Supabase DB 연결
2. 결제 승인 성공 시 donations 테이블 저장
3. 관리자 로그인 추가
4. 사찰 이미지 업로드
5. 사찰별 서비스 ON/OFF 설정 저장
6. 승인완료 데이터만 사용자 화면에 실시간 반영
7. 결제 취소/환불 관리
8. 실제 사찰별 정산 리포트


## 실제 사진 적용

이번 버전은 전국 사찰 리스트와 사찰별 상세 페이지에 `photoUrl`을 적용했습니다.

사진 URL은 `src/data.js`의 각 사찰 데이터에 있습니다.

```js
photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/..."
```

나중에 직접 촬영한 사진으로 교체하려면 해당 URL만 바꾸면 됩니다.

예:

```js
photoUrl: "/images/haeinsa.jpg"
```

그리고 `public/images/haeinsa.jpg` 파일을 넣으면 됩니다.

주의: 상업 서비스 운영 전에는 각 사진의 라이선스와 출처 표기 조건을 반드시 확인하세요.
