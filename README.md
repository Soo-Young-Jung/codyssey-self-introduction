
# 정수영 | Developer Portfolio

나를 소개하는 웹페이지 처음부터 만들기

## 1. 프로젝트 소개

### 프로젝트 개요

본 프로젝트는 HTML, CSS, JavaScript의 기본 개념을 학습하고 이를 활용하여 나를 소개하는 반응형 포트폴리오 웹사이트를 구현하는 프로젝트입니다.

외부 프레임워크나 라이브러리 없이 순수 HTML, CSS, JavaScript를 사용하여 웹 페이지의 구조, 디자인, 인터랙션을 직접 구현하였습니다.

단순히 화면을 구성하는 것을 넘어 사용자 이벤트에 따른 DOM 조작, 상태 변경, 화면 업데이트의 흐름을 이해하고 실제 웹 페이지에 적용하는 것을 목표로 합니다.

### 프로젝트 목표

- HTML 시맨틱 태그를 활용한 웹 페이지 구조 설계
- CSS Flexbox와 Grid를 이용한 반응형 레이아웃 구현
- JavaScript DOM 조작 및 이벤트 처리
- GitHub API를 활용한 비동기 데이터 연동
- 로딩, 에러, 빈 상태에 따른 UI 처리
- 다크 모드 설정의 LocalStorage 저장 및 상태 유지
- 입력값 검증과 사용자 피드백을 제공하는 Contact 폼 구현
- GitHub Pages를 통한 웹사이트 배포

## 2. 프로젝트 링크

| 구분 | URL |
|---|---|
| GitHub Repository | [codyssey-self-introduction](https://github.com/Soo-Young-Jung/codyssey-self-introduction) |
| 배포 사이트 | [GitHub Pages](https://soo-young-jung.github.io/codyssey-self-introduction/) |
| GitHub Profile | [Soo-Young-Jung](https://github.com/Soo-Young-Jung) |

## 3. 사용 기술

| 기술 | 사용 목적 |
|---|---|
| HTML5 | 시맨틱 마크업 및 웹 페이지 구조 설계 |
| CSS3 | 스타일링, 반응형 레이아웃, 다크 모드 디자인 |
| JavaScript ES6+ | DOM 조작, 이벤트 처리, 비동기 데이터 처리 |
| Fetch API | GitHub REST API 호출 및 저장소 데이터 조회 |
| Async / Await | 비동기 API 호출 및 응답 처리 |
| Intersection Observer | 스크롤에 따른 요소 애니메이션 |
| LocalStorage | 다크 모드 설정 저장 및 유지 |
| Git | 소스 코드 버전 관리 |
| GitHub | 프로젝트 저장소 및 코드 관리 |
| GitHub Pages | 정적 웹사이트 배포 |
| VS Code | 개발 환경 및 코드 작성 |
| Live Server | 로컬 웹 페이지 실행 및 실시간 확인 |

※ React, Vue, jQuery, Bootstrap, Tailwind CSS 등의 외부 프레임워크는 사용하지 않았습니다.

## 4. 주요 기능

### 4.1 반응형 웹 디자인

모바일, 태블릿, 데스크톱 환경에 맞춰 화면 레이아웃이 변경되도록 구현하였습니다.

- Mobile First 방식으로 CSS 구성
- CSS Flexbox를 활용한 네비게이션 레이아웃
- CSS Grid를 활용한 Skills 및 Projects 카드 배치
- 미디어 쿼리를 통한 화면 크기별 레이아웃 조정
- 버튼, 카드 Hover 효과 및 Transition 적용

### 4.2 시맨틱 HTML 구조

웹 페이지의 목적에 맞는 HTML5 시맨틱 태그를 사용하였습니다.

- `<header>` : 상단 네비게이션
- `<nav>` : 메뉴 및 페이지 이동 링크
- `<main>` : 페이지의 주요 콘텐츠
- `<section>` : Hero, About, Skills, Projects, Contact 영역
- `<article>` : 기술 및 프로젝트 카드
- `<footer>` : 저작권 및 소셜 링크

### 4.3 인터랙티브 UI

JavaScript 이벤트 처리와 DOM 조작을 통해 사용자와 상호작용하는 기능을 구현하였습니다.

- 모바일 햄버거 메뉴 토글
- 메뉴 클릭 시 해당 섹션으로 부드러운 스크롤 이동
- 스크롤 60px 이상에서 Header 스타일 변경
- 스크롤 300px 이상에서 Scroll Top 버튼 표시
- 버튼 클릭 시 페이지 맨 위로 이동
- Intersection Observer를 활용한 스크롤 애니메이션

### 4.4 다크 모드

사용자가 버튼을 클릭하여 라이트 모드와 다크 모드를 전환할 수 있습니다.

- CSS 변수를 활용한 테마 색상 관리
- `data-theme="dark"` 속성을 이용한 다크 모드 적용
- JavaScript를 통한 테마 상태 변경
- LocalStorage에 테마 설정 저장
- 페이지 새로고침 후에도 이전 테마 유지
- 시스템 테마 설정 감지 및 초기 테마 적용

### 4.5 GitHub API 연동

GitHub REST API를 활용하여 실제 GitHub 저장소 데이터를 가져오고 Projects 영역에 동적으로 표시합니다.

API Endpoint:

```text
https://api.github.com/users/Soo-Young-Jung/repos
```

구현 내용:

- Fetch API와 Async / Await을 활용한 비동기 요청
- GitHub 저장소 목록 조회
- Fork 저장소 필터링
- Array Filter를 활용한 데이터 필터링
- Array Map을 활용한 프로젝트 카드 생성
- 구조분해 할당을 활용한 API 응답 데이터 추출
- Template Literal을 활용한 HTML 동적 생성
- 저장소 이름, 설명, 언어, Star 및 Fork 정보 표시
- GitHub 저장소 링크 연결

### 4.6 API 상태 처리 및 시연 기능

GitHub API 요청 과정에서 발생할 수 있는 다양한 상태를 UI로 표현하였습니다.

| 상태 | 화면 표시 |
|---|---|
| Loading | 프로젝트를 불러오는 중입니다... |
| Success | GitHub 프로젝트 카드 목록 표시 |
| Error | 프로젝트를 불러올 수 없습니다. 오류 메시지 및 다시 시도 버튼 표시 |
| Empty | 표시할 프로젝트가 없습니다. |

API 요청 시 Try / Catch를 활용하여 오류를 처리하고, 재시도 버튼을 통해 다시 데이터를 요청할 수 있도록 구현하였습니다.

#### 상태별 UI 시연 버튼

Projects 영역에는 상태 처리 기능을 확인하기 위한 시연용 버튼이 추가되어 있습니다.

- 로딩화면 테스트 : 프로젝트 로딩 상태 UI 표시
- 에러 테스트 : 오류 상태 UI와 재시도 버튼 표시
- 빈 상태 테스트 : 프로젝트 목록이 없는 경우의 UI 표시

해당 기능은 미션의 로딩 / 에러 / 빈 상태 처리 요구사항을 시연하고 확인하기 위해 추가한 테스트 코드입니다.

실제 GitHub API 호출 결과와 테스트 버튼을 통한 강제 상태 변경을 구분하여 확인할 수 있습니다.

### 4.7 Contact 폼 유효성 검사

사용자가 이름, 이메일, 메시지를 입력할 수 있는 문의 폼을 구현하였습니다.

- 이름 필수 입력 검사
- 이메일 필수 입력 및 형식 검사
- 메시지 필수 입력 검사
- 입력 필드별 오류 메시지 표시
- 오류 발생 시 입력 필드 스타일 변경
- Submit 이벤트에서 기본 동작 방지
- 입력값 검증 성공 시 완료 메시지 표시
- 폼 초기화 및 오류 상태 초기화

※ 현재 Contact 폼은 프론트엔드 입력 검증 및 성공 메시지 표시 기능입니다. 실제 이메일 전송 기능은 구현되어 있지 않습니다.

## 5. 프로젝트 폴더 구조

```text
codyssey-self-introduction/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
├── images/
│   ├── profile.gif
│   ├── favicon-black.png
│   └── favicon-white.png
│
└── README.md
```

### 파일별 역할

| 파일 | 역할 |
|---|---|
| index.html | 웹 페이지 구조 및 콘텐츠 구성 |
| css/style.css | 디자인, 레이아웃, 반응형 및 다크 모드 스타일 |
| js/main.js | DOM 조작, 이벤트 처리, API 연동 및 폼 검증 |
| images/profile.gif | About 영역의 프로필 이미지 |
| images/favicon-black.png | 라이트 모드용 파비콘 |
| images/favicon-white.png | 다크 모드용 파비콘 |
| README.md | 프로젝트 설명 및 사용 방법 |

## 6. 개발 환경 및 실행 방법

### 개발 환경

- Windows
- Visual Studio Code
- Google Chrome
- Git
- GitHub
- Live Server Extension

### 로컬 실행 방법

1. GitHub 저장소를 Clone 합니다.

```bash
git clone https://github.com/Soo-Young-Jung/codyssey-self-introduction.git
```

2. 프로젝트 폴더로 이동합니다.

```bash
cd codyssey-self-introduction
```

3. Visual Studio Code에서 프로젝트를 엽니다.

```bash
code .
```

4. VS Code에서 Live Server Extension을 설치합니다.

5. `index.html` 파일을 열고 `Open with Live Server`를 실행합니다.

6. 브라우저에서 웹 페이지의 디자인 및 기능을 확인합니다.

## 7. 배포

GitHub Pages를 이용하여 정적 웹사이트를 배포하였습니다.

배포 URL:

[https://soo-young-jung.github.io/codyssey-self-introduction/](https://soo-young-jung.github.io/codyssey-self-introduction/)

배포 사이트에서 다음 기능을 확인할 수 있습니다.

- 반응형 레이아웃
- 모바일 햄버거 메뉴
- 다크 모드 및 테마 상태 유지
- 부드러운 스크롤 및 Scroll Top
- GitHub API를 통한 프로젝트 목록 조회
- API 로딩 / 에러 / 빈 상태 UI
- Contact 폼 유효성 검사

## 8. 프로젝트 스크린샷

아래 영역에는 직접 실행한 웹사이트의 화면을 캡처하여 추가합니다.

### 8.1 데스크톱 메인 화면

![데스크톱 메인 화면](images/screenshots/desktop-main.png)

### 8.2 About 및 Skills 영역

![About 자기소개 및 Skills 기술 카드](images/screenshots/about-skills.png)

### 8.3 GitHub Projects 영역

![GitHub API](images/screenshots/github-projects.png)

### 8.4 모바일 반응형 화면

![모바일 화면](images/screenshots/mobile-main.png)

### 8.5 다크 모드 화면

![다크 모드 적용](images/screenshots/dark-mode.png)

### 8.6 API 상태별 UI 시연

![로딩화면 테스트](images/screenshots/api-loading.png)

![에러 테스트](images/screenshots/api-error.png)

![빈 상태 테스트](images/screenshots/api-empty.png)

### 8.7 Contact 폼 유효성 검사

![이름, 이메일, 메시지 입력 오류 및 에러 메시지](images/screenshots/contact-validation.png)

![입력값 검증 성공 후 완료 메시지](images/screenshots/contact-success.png)

## 9. 학습 및 구현 내용

이번 프로젝트를 통해 다음 내용을 학습하고 구현하였습니다.

- HTML 시맨틱 태그를 이용한 웹 페이지 구조 설계
- CSS 변수 및 반응형 레이아웃 구현
- Flexbox와 Grid의 사용 목적 및 차이 이해
- JavaScript DOM 선택 및 조작
- addEventListener를 통한 이벤트 처리
- ClassList를 활용한 클래스 및 UI 상태 변경
- 화살표 함수 및 구조분해 할당 활용
- Array Map, Filter, ForEach 활용
- Template Literal을 활용한 동적 HTML 생성
- Fetch API 및 Async / Await을 통한 비동기 데이터 처리
- Try / Catch를 통한 API 오류 처리
- LocalStorage를 활용한 사용자 설정 저장
- Intersection Observer를 활용한 화면 애니메이션
- 사용자 이벤트 → 상태 변경 → DOM 업데이트 흐름 이해

## 10. 향후 개선 사항

- Contact 폼 실제 이메일 전송 기능 연동
- GitHub 프로젝트 언어별 필터링 기능 추가
- 프로젝트 카드 디자인 및 상세 정보 개선
- API 데이터 캐싱 및 요청 횟수 관리
- 웹 접근성 및 사용자 경험 개선
- 추가 프로젝트 및 개발 활동 정보 업데이트

---

**© 2026 정수영. All Rights Reserved.**
