# 통합 검색 웹페이지 개발 작업 목록

이 문서는 '통합 검색 웹페이지' 프로젝트의 전체 개발 작업을 순서대로 나열하고 진행 상황을 추적하기 위한 작업 목록입니다. 각 작업이 완료되면 체크박스에 표시합니다.

---

### 1. 뼈대 구성 및 환경 설정 (Phase 1: Setup)
- [x] **프로젝트 기본 구조 생성**
  - [x] 루트 폴더에 `frontend` 디렉터리 생성
  - [x] 루트 폴더에 `backend` 디렉터리 생성

- [x] **백엔드 환경 설정**
  - [x] `backend` 디렉터리에서 `npm init -y` 실행
  - [x] `express`, `playwright`, `cors` 라이브러리 설치 (`npm install express playwright cors`)
  - [x] Playwright 브라우저 드라이버 설치 (`npx playwright install`)

- [x] **프론트엔드 환경 설정**
  - [x] `frontend` 디렉터리에서 Vite + Vue 프로젝트 생성 (`npm create vue@latest`)
  - [x] Vue 프로젝트 생성 시 **Tailwind CSS** 지원 추가
  - [x] 프론트엔드 개발에 필요한 라이브러리(예: `axios` for API) 설치 (`npm install axios`)

---

### 2. 백엔드 개발 (Phase 2: Backend Development)
- [x] **기본 서버 구축**
  - [x] `backend/server.js` 파일 생성 및 Express 기본 코드 작성
  - [x] 서버가 특정 포트(예: 3000)에서 실행되도록 설정
  - [x] 프론트엔드からの요청을 허용하기 위한 CORS 미들웨어 설정

- [x] **테스트 환경 설정**
  - [x] `jest`, `supertest` 라이브러리 설치
  - [x] `backend/server.test.js` 파일 생성 및 기본 테스트 코드 작성
  - [x] `backend/package.json`의 `test` 스크립트 업데이트

- [ ] **API 엔드포인트 구현**
  - [ ] `GET /api/search` 라우트 생성
  - [ ] 요청 쿼리에서 검색어(`query`)를 가져오는 로직 작성

- [ ] **웹 스크래핑 로직 개발**
  - [ ] **Google 스크래핑 모듈**
    - [ ] Playwright로 Google 검색 결과 페이지 열기
    - [ ] 검색 결과의 제목, 링크, 요약을 담은 목록 추출
  - [ ] **Naver 스크래핑 모듈**
    - [ ] Playwright로 Naver 검색 결과 페이지 열기
    - [ ] 검색 결과의 제목, 링크, 요약을 담은 목록 추출
  - [ ] **통합 로직**
    - [ ] Google, Naver 스크래핑 함수를 동시에 실행 (예: `Promise.all`)
    - [ ] 스크래핑 중 발생할 수 있는 에러에 대한 처리 로직 추가

- [ ] **API 응답 구성**
  - [ ] 성공 시, `{ googleResults: [...], naverResults: [...] }` 형태의 JSON 데이터 응답
  - [ ] 실패 시, 적절한 에러 메시지와 상태 코드 응답

---

### 3. 프론트엔드 개발 (Phase 3: Frontend Development)
- [ ] **컴포넌트 구조 설계 및 생성**
  - [ ] `App.vue`: 전체 앱의 레이아웃과 상태를 관리하는 최상위 컴포넌트
  - [ ] `components/SearchForm.vue`: 검색 입력 필드와 버튼을 포함하는 컴포넌트
  - [ ] `components/ResultPanel.vue`: 단일 검색 엔진의 결과 목록을 표시하는 컴포넌트
  - [ ] `components/LoadingSpinner.vue`: API 요청 시 보여줄 로딩 인디케이터

- [ ] **UI/UX 및 스타일링 (Tailwind CSS)**
  - [ ] 메인 화면 레이아웃 구성 (검색창, 2단 결과 패널)
  - [ ] 각 컴포넌트(버튼, 입력창, 결과 항목)에 대한 스타일 적용
  - [ ] 모바일 화면에서도 보기 좋도록 반응형 디자인 적용

- [ ] **상태 관리 및 API 연동**
  - [ ] 검색어, 로딩 상태, 에러 메시지, 검색 결과(google/naver)를 관리하는 상태 변수 선언 (Vue 3 Composition API: `ref`, `reactive`)
  - [ ] 검색 버튼 클릭 시 백엔드 `/api/search` API를 호출하는 함수 구현
  - [ ] API 호출 전후로 로딩 상태를 제어하는 로직 추가
  - [ ] API 에러 발생 시 사용자에게 알려주는 로직 추가

- [ ] **데이터 렌더링**
  - [ ] API로부터 받은 검색 결과를 `ResultPanel` 컴포넌트에 props로 전달
  - [ ] `v-for` 디렉티브를 사용하여 각 결과 항목을 화면에 동적으로 렌더링

---

### 4. 통합 및 최종 테스트 (Phase 4: Integration & Final Test)
- [ ] **개발 환경 동시 실행 설정**
  - [ ] `concurrently` 라이브러리를 사용하여 프론트엔드와 백엔드 서버를 한 번에 실행하는 스크립트 추가 (`npm run dev`)
- [ ] **기능 테스트**
  - [ ] 다양한 한글/영문 검색어로 기능 테스트
  - [ ] 검색 결과가 없는 경우에 대한 처리 확인
  - [ ] 링크 클릭 시 새 탭에서 해당 페이지가 올바르게 열리는지 확인
- [ ] **사용성 테스트**
  - [ ] 로딩 인디케이터가 적절한 시점에 표시되고 사라지는지 확인
  - [ ] 에러 메시지가 명확하게 표시되는지 확인
