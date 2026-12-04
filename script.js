const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const siteHeader = document.querySelector(".site-header");
const caseSectionNav = document.querySelector(".case-section-nav");

const updateHeaderHeight = () => {
  if (siteHeader) {
    document.documentElement.style.setProperty("--header-height", `${siteHeader.getBoundingClientRect().height}px`);
  }
};

// Only collapse navigation when its menu controls are available.
if (menuToggle && navLinks && siteHeader) {
  siteHeader.classList.add("menu-ready");
}

// Chapters remain ordinary anchors; this only adds orientation while reading.
function setupCaseNavigation() {
  if (!caseSectionNav) return;
  const navRow = caseSectionNav.querySelector(".case-section-nav-inner");
  const chapters = [...caseSectionNav.querySelectorAll('a[href^="#"]')]
    .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter((chapter) => chapter.section);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeLink;
  let sectionObserver;
  let readingOffset = 0;

  const revealChapter = (link, animate = false) => {
    if (!navRow) return;
    const rowBox = navRow.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(navRow).paddingLeft);
    const left = rowBox.left + inset;
    const right = rowBox.right - inset;
    const shift = linkBox.left < left ? linkBox.left - left : linkBox.right > right ? linkBox.right - right : 0;

    // Scroll only the chapter row, never its page or sticky ancestors.
    if (shift) {
      navRow.scrollTo({ left: navRow.scrollLeft + shift, behavior: animate && !reducedMotion.matches ? "smooth" : "auto" });
    }
  };

  const setActiveChapter = (link) => {
    if (link === activeLink) return;
    activeLink = link;

    chapters.forEach((chapter) => {
      const isActive = chapter.link === link;
      chapter.link.classList.toggle("is-active", isActive);
      if (isActive) chapter.link.setAttribute("aria-current", "location");
      else chapter.link.removeAttribute("aria-current");
    });

    // Exploring the row with a keyboard takes priority over automatic panning.
    if (navRow?.contains(document.activeElement) && document.activeElement !== link) return;
    revealChapter(link, true);
  };

  const updateActiveChapter = () => {
    let current = chapters[0];
    chapters.forEach((chapter) => {
      if (chapter.section.getBoundingClientRect().top <= readingOffset + 1) current = chapter;
    });
    if (current) setActiveChapter(current.link);
  };

  const updateCaseNavigation = () => {
    const viewportHeight = window.innerHeight;
    // A hidden or departing view can report zero height; its margin would be invalid.
    if (!caseSectionNav.isConnected || viewportHeight < 2) return;
    updateHeaderHeight();
    document.documentElement.style.setProperty("--case-nav-height", `${caseSectionNav.offsetHeight}px`);
    const rootStyle = getComputedStyle(document.documentElement);
    const scrollPadding = parseFloat(rootStyle.scrollPaddingTop);
    const rootFontSize = parseFloat(rootStyle.fontSize);
    // A navigation callback can outlive usable styles during a page transition.
    if (!Number.isFinite(scrollPadding) || !Number.isFinite(rootFontSize)) return;
    // Follow the visible chapter even if a deep link used the initial CSS offsets.
    readingOffset = scrollPadding + 2 * rootFontSize;
    updateActiveChapter();
    if (navRow?.contains(document.activeElement)) revealChapter(document.activeElement);
    else if (activeLink) revealChapter(activeLink);
    sectionObserver?.disconnect();

    if (!("IntersectionObserver" in window) || !chapters.length) return;

    // A thin reading line below both bars also tracks very long sections.
    const top = Math.max(0, Math.min(readingOffset, viewportHeight - 2));
    const bottom = Math.max(0, viewportHeight - top - 2);
    sectionObserver = new IntersectionObserver(updateActiveChapter, {
      rootMargin: `-${top}px 0px -${bottom}px 0px`,
      threshold: 0,
    });
    chapters.forEach((chapter) => sectionObserver.observe(chapter.section));
  };

  chapters.forEach((chapter) => {
    chapter.link.addEventListener("click", () => setActiveChapter(chapter.link));
    chapter.link.addEventListener("focus", () => revealChapter(chapter.link));
  });

  updateCaseNavigation();
  if ("ResizeObserver" in window) {
    const navigationObserver = new ResizeObserver(updateCaseNavigation);
    navigationObserver.observe(caseSectionNav);
    if (siteHeader) navigationObserver.observe(siteHeader);
  }
  window.addEventListener("resize", updateCaseNavigation);
}

// A fixed header can grow when text is enlarged; keep content below it.
if (siteHeader) {
  updateHeaderHeight();

  if ("ResizeObserver" in window) {
    new ResizeObserver(updateHeaderHeight).observe(siteHeader);
  }

  // Keep the homepage header clear until content scrolls behind it.
  if (!document.body.classList.contains("content-page")) {
    const updateHeader = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }
}

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove("active");
    siteHeader?.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    siteHeader?.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  navItems.forEach((item) => item.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("active")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.matchMedia("(min-width: 701px)").addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });
}

setupCaseNavigation();
