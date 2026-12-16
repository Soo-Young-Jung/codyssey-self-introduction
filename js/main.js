
/* ========================================
   1. 중앙 상태 객체
======================================== */

const STATE = {
    menuOpen: false,
    theme: "light",
    scrollY: 0,

    projects: {
        status: "idle",
        repositories: [],
        error: null
    },

    form: {
        isValid: false
    }
};

/* ========================================
   2. DOM 요소 선택
======================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const header = $("#header");

const menuToggle = $("#menu-toggle");
const navMenu = $("#nav-menu");
const navLinks = $$(".nav-menu a");

const themeToggle = $("#theme-toggle");

const projectStatus = $("#project-status");
const projectsGrid = $("#projects-grid");
const retryButton = $("#retry-button");
const projectTestButtons = $$(".project-test-buttons button");

const contactForm = $("#contact-form");
const nameInput = $("#name");
const emailInput = $("#email");
const messageInput = $("#message");

const nameError = $("#name-error");
const emailError = $("#email-error");
const messageError = $("#message-error");
const formStatus = $("#form-status");

const scrollTopButton = $("#scroll-top");

/* ========================================
   3. 모바일 메뉴
======================================== */

const updateMenuUI = () => {
    navMenu.classList.toggle("active", STATE.menuOpen);
    menuToggle.classList.toggle("active", STATE.menuOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(STATE.menuOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        STATE.menuOpen ? "메뉴 닫기" : "메뉴 열기"
    );
};

menuToggle.addEventListener("click", () => {
    STATE.menuOpen = !STATE.menuOpen;
    updateMenuUI();
});

const closeMenu = () => {
    STATE.menuOpen = false;
    updateMenuUI();
};

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        closeMenu();

        const target = $(link.getAttribute("href"));

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

/* ========================================
   4. 부드러운 스크롤
======================================== */

$$(".hero-buttons a").forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = $(link.getAttribute("href"));

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

/* ========================================
   5. 스크롤 상태
======================================== */

const updateScrollUI = () => {
    header.classList.toggle(
        "scrolled",
        STATE.scrollY >= 60
    );

    scrollTopButton.hidden = STATE.scrollY < 300;
};

window.addEventListener("scroll", () => {
    STATE.scrollY = window.scrollY;
    updateScrollUI();
}, { passive: true });

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* ========================================
   6. 테마 관리
======================================== */

const applyTheme = (theme) => {
    STATE.theme = theme;

    document.documentElement.setAttribute(
        "data-theme",
        STATE.theme
    );

    themeToggle.textContent =
        STATE.theme === "dark" ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        STATE.theme === "dark"
            ? "라이트 모드 전환"
            : "다크 모드 전환"
    );

    themeToggle.setAttribute(
        "aria-pressed",
        String(STATE.theme === "dark")
    );
};

const initializeTheme = () => {
    try {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark" || savedTheme === "light") {
            applyTheme(savedTheme);
            return;
        }

        const prefersDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;

        applyTheme(prefersDark ? "dark" : "light");

    } catch (error) {
        applyTheme("light");
        console.warn("저장된 테마를 불러오지 못했습니다.", error);
    }
};

themeToggle.addEventListener("click", () => {
    const nextTheme =
        STATE.theme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);

    try {
        localStorage.setItem("theme", nextTheme);
    } catch (error) {
        console.warn("테마 설정을 저장할 수 없습니다.", error);
    }
});

initializeTheme();

/* ========================================
   7. 스크롤 애니메이션
======================================== */

const animationTargets = $$(
    ".section-title, .section-description, " +
    ".about-content, .skill-card, .project-card, " +
    ".contact-form"
);

animationTargets.forEach((element) => {
    element.classList.add("fade-in");
});

if ("IntersectionObserver" in window) {
    const animationObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );

    animationTargets.forEach((element) => {
        animationObserver.observe(element);
    });
} else {
    // IntersectionObserver를 지원하지 않는 환경의 대체 처리
    animationTargets.forEach((element) => {
        element.classList.add("visible");
    });
}

/* ========================================
   8. GitHub API 설정
======================================== */

const githubUsername = "Soo-Young-Jung";

const githubApiUrl =
    `https://api.github.com/users/${githubUsername}/repos`;

/* ========================================
   9. 프로젝트 상태 렌더링
======================================== */

const renderLoading = () => {
    STATE.projects.status = "loading";
    STATE.projects.error = null;

    projectsGrid.innerHTML = "";

    projectStatus.hidden = false;
    projectStatus.className = "project-status";
    projectStatus.textContent =
        "프로젝트를 불러오는 중입니다...";

    retryButton.hidden = true;
};

const renderError = (message) => {
    STATE.projects.status = "error";
    STATE.projects.error = message;

    projectsGrid.innerHTML = "";

    projectStatus.hidden = false;
    projectStatus.className = "project-status error";
    projectStatus.textContent =
        `프로젝트를 불러올 수 없습니다. ${message}`;

    retryButton.hidden = false;
};

const renderEmpty = () => {
    STATE.projects.status = "empty";
    STATE.projects.repositories = [];

    projectsGrid.innerHTML = "";

    projectStatus.hidden = false;
    projectStatus.className = "project-status";
    projectStatus.textContent =
        "표시할 프로젝트가 없습니다.";

    retryButton.hidden = true;
};

/* ========================================
   10. HTML 특수문자 처리
======================================== */

const escapeHTML = (value) => {
    const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(value ?? "").replace(
        /[&<>"']/g,
        (character) => entities[character]
    );
};

/* ========================================
   11. 프로젝트 카드 생성
======================================== */

const createProjectCard = (repo) => {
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

            <h3>${escapeHTML(name)}</h3>

            <p>
                ${escapeHTML(
                    description || "프로젝트 설명이 없습니다."
                )}
            </p>

            <div class="project-meta">
                ⭐ ${Number(stargazers_count) || 0}
                &nbsp; | &nbsp;
                🍴 ${Number(forks_count) || 0}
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
};

/* ========================================
   12. 프로젝트 성공 상태 렌더링
======================================== */

const renderSuccess = (repositories) => {
    STATE.projects.status = "success";
    STATE.projects.repositories = repositories;
    STATE.projects.error = null;

    const projectHTML = repositories
        .map((repo) => createProjectCard(repo))
        .join("");

    projectsGrid.innerHTML = projectHTML;

    projectStatus.hidden = true;
    retryButton.hidden = true;

    // 새로 추가된 카드도 스크롤 애니메이션 적용
    const newCards = $$(".project-card");

    newCards.forEach((card) => {
        card.classList.add("fade-in");
    });

    if ("IntersectionObserver" in window) {
        const cardObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        newCards.forEach((card) => {
            cardObserver.observe(card);
        });
    } else {
        newCards.forEach((card) => {
            card.classList.add("visible");
        });
    }
};

/* ========================================
   13. GitHub API 요청
======================================== */

const loadProjects = async () => {
    renderLoading();

    try {
        const response = await fetch(
            `${githubApiUrl}?sort=updated&per_page=100`
        );

        if (!response.ok) {
            if (response.status === 403) {
                throw new Error(
                    "GitHub API 요청 한도에 도달했습니다."
                );
            }

            throw new Error(
                `GitHub API 오류: ${response.status}`
            );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("올바르지 않은 API 응답입니다.");
        }

        const repositories = data.filter(
            (repo) => !repo.fork
        );

        if (repositories.length === 0) {
            renderEmpty();
            return;
        }

        renderSuccess(repositories);

    } catch (error) {
        console.error("GitHub 프로젝트 로딩 오류:", error);
        renderError(error.message);
    }
};

/* ========================================
   14. API 상태 시연 버튼
======================================== */

const testLoadProjects = (testType) => {
    if (testType === "loading") {
        renderLoading();
        return;
    }

    if (testType === "error") {
        renderError("테스트를 위해 오류 상태를 표시했습니다.");
        return;
    }

    if (testType === "empty") {
        renderEmpty();
    }
};

projectTestButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const testType = button.dataset.testState;
        testLoadProjects(testType);
    });
});

retryButton.addEventListener("click", () => {
    loadProjects();
});

// 최초 프로젝트 조회
loadProjects();

/* ========================================
   15. Contact 폼 유효성 검사
======================================== */

const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
};

const showError = (input, errorElement, message) => {
    input.classList.add("invalid");
    input.setAttribute("aria-invalid", "true");
    errorElement.textContent = message;
};

const clearError = (input, errorElement) => {
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    errorElement.textContent = "";
};

const validateName = () => {
    const value = nameInput.value.trim();

    if (!value) {
        showError(nameInput, nameError, "이름을 입력해주세요.");
        return false;
    }

    clearError(nameInput, nameError);
    return true;
};

const validateEmailField = () => {
    const value = emailInput.value.trim();

    if (!value) {
        showError(emailInput, emailError, "이메일을 입력해주세요.");
        return false;
    }

    if (!validateEmail(value)) {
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

const validateMessage = () => {
    const value = messageInput.value.trim();

    if (!value) {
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

const validateForm = () => {
    const isNameValid = validateName();
    const isEmailValid = validateEmailField();
    const isMessageValid = validateMessage();

    STATE.form.isValid =
        isNameValid && isEmailValid && isMessageValid;

    return STATE.form.isValid;
};

/* ========================================
   16. 입력 이벤트
======================================== */

nameInput.addEventListener("input", () => {
    validateName();
});

emailInput.addEventListener("input", () => {
    validateEmailField();
});

messageInput.addEventListener("input", () => {
    validateMessage();
});

/* ========================================
   17. 폼 제출 이벤트
======================================== */

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formStatus.textContent = "";
    formStatus.className = "form-status";

    if (!validateForm()) {
        formStatus.textContent =
            "입력 항목을 확인해주세요.";

        formStatus.classList.add("error");
        return;
    }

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

    formStatus.textContent =
        "입력이 완료되었습니다. 감사합니다!";

    formStatus.classList.add("success");

    contactForm.reset();

    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);

    STATE.form.isValid = false;
});
