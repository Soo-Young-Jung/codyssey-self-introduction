
/* ========================================
   1. DOM 요소 선택
======================================== */

// Header
const header = document.querySelector("#header");

// Navigation
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

// Theme
const themeToggle = document.querySelector("#theme-toggle");

// Projects
const projectStatus = document.querySelector("#project-status");
const projectsGrid = document.querySelector("#projects-grid");
const retryButton = document.querySelector("#retry-button");

// Contact Form
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const formStatus = document.querySelector("#form-status");

// Scroll
const scrollTopButton = document.querySelector("#scroll-top");

// ========================================
// 2. 모바일 햄버거 메뉴
// ========================================

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );

});

// 메뉴 링크 클릭 시 메뉴 닫기

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "메뉴 열기");

    });

});

// ========================================
// 3. 부드러운 스크롤
// ========================================

navLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (!targetSection) {
            return;
        }

        event.preventDefault();

        targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

// Hero 버튼의 앵커 이동도 부드럽게 처리

document.querySelectorAll(".hero-buttons a").forEach((link) => {

    link.addEventListener("click", (event) => {

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (!target) {
            return;
        }

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

// ========================================
// 4. 스크롤 이벤트
// ========================================

window.addEventListener("scroll", () => {

    const scrollY = window.scrollY;

    // 60px 이상 스크롤 시 Header 스타일 변경

    header.classList.toggle(
        "scrolled",
        scrollY >= 60
    );

    // 300px 이상 스크롤 시 Top 버튼 표시

    scrollTopButton.hidden = scrollY < 300;

});

// 페이지 맨 위로 이동

scrollTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ========================================
// 5. 다크 모드
// ========================================

// 현재 테마 상태

let currentTheme = "light";

// 테마 적용 함수

const applyTheme = (theme) => {

    currentTheme = theme;

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    // 버튼 아이콘 변경

    themeToggle.textContent =
        theme === "dark" ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "라이트 모드 전환" : "다크 모드 전환"
    );

    themeToggle.setAttribute(
        "aria-pressed",
        String(theme === "dark")
    );

};

// 초기 테마 설정

const initializeTheme = () => {

    try {

        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark" || savedTheme === "light") {

            applyTheme(savedTheme);

        } else {

            // 시스템 테마 설정 감지

            const prefersDark = window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;

            applyTheme(prefersDark ? "dark" : "light");

        }

    } catch (error) {

        // 저장 기능을 사용할 수 없는 경우 기본 테마

        applyTheme("light");

    }

};

// 다크 모드 토글

themeToggle.addEventListener("click", () => {

    const nextTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);

    try {

        localStorage.setItem("theme", nextTheme);

    } catch (error) {

        console.warn("테마 설정을 저장할 수 없습니다.");

    }

});

// 초기 테마 실행

initializeTheme();

// ========================================
// 6. 스크롤 애니메이션
// ========================================

// 애니메이션 대상 선택

const animationTargets = document.querySelectorAll(
    ".section-title, .section-description, " +
    ".about-content, .skill-card, .project-card, " +
    ".contact-form"
);

// fade-in 클래스 추가

animationTargets.forEach((element) => {

    element.classList.add("fade-in");

});

// Intersection Observer 설정

const observerOptions = {

    threshold: 0.2

};

// 화면에 들어왔을 때 애니메이션 실행

const animationObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                // 한 번 실행 후 관찰 종료

                observer.unobserve(entry.target);

            }

        });

    },
    observerOptions
);

// 각 요소 관찰 시작

animationTargets.forEach((element) => {

    animationObserver.observe(element);

});

// ========================================
// 7. GitHub API
// ========================================

// GitHub 사용자 이름

const githubUsername = "Soo-Young-Jung";

// API 주소

const githubApiUrl =
    `https://api.github.com/users/${githubUsername}/repos`;

// 프로젝트 데이터

let repositories = [];

// HTML 특수문자 이스케이프

const escapeHTML = (value) => {

    return String(value ?? "").replace(
        /[&<>"']/g,
        (character) => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];

        }
    );

};

// 프로젝트 카드 렌더링

const renderProjects = (repoList) => {

    // 기존 카드 초기화

    projectsGrid.innerHTML = "";

    // 빈 상태 처리

    if (repoList.length === 0) {

        projectStatus.textContent =
            "표시할 프로젝트가 없습니다.";

        projectStatus.hidden = false;

        return;

    }

    // 데이터 배열을 HTML 카드로 변환

    const projectHTML = repoList.map((repo) => {

        // 구조분해 할당

        const {
            name,
            description,
            language,
            stargazers_count,
            forks_count,
            html_url
        } = repo;

        return `
            <article class="project-card">

                <span class="project-language">
                    ${escapeHTML(language || "Not specified")}
                </span>

                <h3>
                    ${escapeHTML(name)}
                </h3>

                <p>
                    ${escapeHTML(
                        description || "프로젝트 설명이 없습니다."
                    )}
                </p>

                <div class="project-meta">
                    ⭐ ${stargazers_count}
                    &nbsp; | &nbsp;
                    🍴 ${forks_count}
                </div>

                <a
                    href="${escapeHTML(html_url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="project-link"
                >
                    프로젝트 보기 →
                </a>

            </article>
        `;

    }).join("");

    // 생성된 HTML을 DOM에 적용

    projectsGrid.innerHTML = projectHTML;

    projectStatus.hidden = true;

};

// ========================================
// 8. GitHub API 비동기 호출
// ========================================

const loadProjects = async () => {

    // 기존 화면 초기화

    projectsGrid.innerHTML = "";

    retryButton.hidden = true;

    // 로딩 상태

    projectStatus.hidden = false;

    projectStatus.className = "project-status";

    projectStatus.textContent =
        "프로젝트를 불러오는 중입니다...";

    try {

        // API 호출

        const response = await fetch(
            `${githubApiUrl}?sort=updated&per_page=100`
        );

        // API 오류 처리

        if (!response.ok) {

            if (response.status === 403) {

                throw new Error(
                    "GitHub API 요청 한도에 도달했습니다. 잠시 후 다시 시도해주세요."
                );

            }

            throw new Error(
                `GitHub API 오류: ${response.status}`
            );

        }

        // JSON 데이터 변환

        const data = await response.json();

        // 데이터 배열 검증

        if (!Array.isArray(data)) {

            throw new Error(
                "올바르지 않은 API 응답입니다."
            );

        }

        // Fork 저장소 제외 (선택적 필터링)

        repositories = data.filter((repo) => !repo.fork);

        // 프로젝트 목록 렌더링

        renderProjects(repositories);

    } catch (error) {

        console.error(
            "GitHub 프로젝트 로딩 오류:",
            error
        );

        // 에러 상태 UI

        projectStatus.hidden = false;

        projectStatus.className =
            "project-status error";

        projectStatus.textContent =
            "프로젝트를 불러올 수 없습니다. " +
            error.message;

        // 재시도 버튼 표시

        retryButton.hidden = false;

    }

};

// 프로젝트 로딩 버튼 이벤트
const testLoadProjects = (testType) => {

    // 테스트용 로딩 상태 및 오류 처리
    if(testType === "loading") {
        // 기존 화면 초기화
    
        projectsGrid.innerHTML = "";
    
        retryButton.hidden = true;
    
        // 로딩 상태
    
        projectStatus.hidden = false;
    
        projectStatus.className = "project-status";
    
        projectStatus.textContent =
            "프로젝트를 불러오는 중입니다...";
    } else if(testType === "error") {
        // 강제로 오류 발생
        console.error(
            "GitHub 프로젝트 로딩 오류: 강제로 오류를 발생시켰습니다."
        );

        // 에러 상태 UI

        projectStatus.hidden = false;

        projectStatus.className =
            "project-status error";

        projectStatus.textContent =
            "프로젝트를 불러올 수 없습니다. 강제로 오류를 발생시켰습니다.";

        // 재시도 버튼 표시

        retryButton.hidden = false;
    } else if(testType === "empty") {
        // 빈 상태 처리
        renderProjects([]);
    }

    retryButton.hidden = false;


}

// 재시도 버튼

retryButton.addEventListener("click", () => {

    loadProjects();

});

// 최초 실행

loadProjects();

// ========================================
// 9. Contact 폼 유효성 검사
// ========================================

// 이메일 형식 검사

const validateEmail = (email) => {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

};

// 에러 표시 함수

const showError = (input, errorElement, message) => {

    input.classList.add("invalid");

    input.setAttribute("aria-invalid", "true");

    errorElement.textContent = message;

};

// 에러 초기화 함수

const clearError = (input, errorElement) => {

    input.classList.remove("invalid");

    input.removeAttribute("aria-invalid");

    errorElement.textContent = "";

};

// 이름 검사

const validateName = () => {

    const name = nameInput.value.trim();

    if (name === "") {

        showError(
            nameInput,
            nameError,
            "이름을 입력해주세요."
        );

        return false;

    }

    clearError(nameInput, nameError);

    return true;

};

// 이메일 검사

const validateEmailField = () => {

    const email = emailInput.value.trim();

    if (email === "") {

        showError(
            emailInput,
            emailError,
            "이메일을 입력해주세요."
        );

        return false;

    }

    if (!validateEmail(email)) {

        showError(
            emailInput,
            emailError,
            "올바른 이메일 형식을 입력해주세요."
        );

        return false;

    }

    clearError(emailInput, emailError);

    return true;

};

// 메시지 검사

const validateMessage = () => {

    const message = messageInput.value.trim();

    if (message === "") {

        showError(
            messageInput,
            messageError,
            "메시지를 입력해주세요."
        );

        return false;

    }

    clearError(messageInput, messageError);

    return true;

};

// 입력 시 에러 초기화 및 재검증

nameInput.addEventListener("input", () => {

    validateName();

});

emailInput.addEventListener("input", () => {

    validateEmailField();

});

messageInput.addEventListener("input", () => {

    validateMessage();

});

// 폼 제출 이벤트

contactForm.addEventListener("submit", (event) => {

    // 기본 제출 동작 방지

    event.preventDefault();

    // 폼 상태 초기화

    formStatus.textContent = "";

    formStatus.className = "form-status";

    // 각 입력 필드 검사

    const isNameValid = validateName();

    const isEmailValid = validateEmailField();

    const isMessageValid = validateMessage();

    // 전체 검사 결과

    const isFormValid =
        isNameValid &&
        isEmailValid &&
        isMessageValid;

    // 유효하지 않은 경우

    if (!isFormValid) {

        formStatus.textContent =
            "입력 항목을 확인해주세요.";

        formStatus.classList.add("error");

        return;

    }

    // 성공 상태 표시

    formStatus.textContent =
        "입력이 완료되었습니다. 감사합니다!";

    formStatus.classList.add("success");

    // 입력 데이터 확인

    const formData = new FormData(contactForm);

    const {
        name,
        email,
        message
    } = Object.fromEntries(formData.entries());

    console.log("문의 데이터:", {
        name,
        email,
        message
    });

    // 폼 초기화

    contactForm.reset();

    // 에러 상태 초기화

    clearError(nameInput, nameError);

    clearError(emailInput, emailError);

    clearError(messageInput, messageError);

});
