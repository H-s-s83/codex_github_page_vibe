(() => {
  "use strict";
  const data = window.PORTFOLIO;
  if (!data) return;
  const $ = (selector) => document.querySelector(selector);
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const safeURL = (value, allowLocal = false) => {
    if (!value || typeof value !== "string") return "";
    try {
      const url = new URL(value, document.baseURI);
      if (url.protocol === "https:" || url.protocol === "http:") {
        if (allowLocal || /^https?:\/\//i.test(value)) return url.href;
      }
      if (allowLocal && url.protocol === "file:" && /^\.\//.test(value)) return url.href;
    } catch { /* An unconfigured or invalid link stays hidden. */ }
    return "";
  };
  const externalLink = (url, label, className = "") => `<a class="${className}" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`;

  const { profile } = data;
  $("#profile-role").textContent = profile.role;
  $("#profile-description").textContent = profile.description;
  $("#profile-about").textContent = profile.about;
  $("#footer-name").textContent = profile.name;
  if (profile.name !== "Your Name") document.title = `${profile.name} — 개발자 포트폴리오`;
  document.querySelectorAll(".current-year").forEach((element) => { element.textContent = new Date().getFullYear(); });

  const visuals = {
    board: `<div class="board-app"><div class="board-sidebar"><span class="board-logo">◈ flowboard</span><i></i><i></i><i></i><i></i></div><div class="board-main"><div class="board-heading">My workspace <span>+ New task</span></div><div class="board-columns"><div class="board-column"><span>TO DO · 2</span><div class="board-task"><i></i>Design exploration<small></small></div><div class="board-task peach"><i></i>User research<small></small></div></div><div class="board-column"><span>IN PROGRESS · 1</span><div class="board-task green"><i></i>Build something good<small></small></div></div><div class="board-column"><span>DONE · 2</span><div class="board-task peach"><i></i>Project setup<small></small></div><div class="board-task green"><i></i>Find inspiration<small></small></div></div></div></div></div>`,
    shop: `<div class="shop-app"><div class="shop-nav"><span class="shop-logo">sunday.</span><span>Objects for everyday living &nbsp; ◌</span></div><div class="shop-slogan">A little joy, every day.</div><div class="shop-products"><div class="shop-product"><div class="product-image"><div class="vase"></div></div>Terracotta vase<span>For your favorite corner</span></div><div class="shop-product"><div class="product-image"><div class="lamp"></div></div>Soft glow lamp<span>A warmer kind of light</span></div><div class="shop-product"><div class="product-image"><div class="mug"></div></div>Everyday mug<span>Slow mornings, always</span></div></div></div>`,
    system: `<div class="system-app"><div class="system-title">devkit<span>COMPONENT LIBRARY &nbsp; v.01</span></div><div class="color-swatches"><i></i><i></i><i></i><i></i><i></i></div><div class="system-components"><span class="system-btn">Get started ↗</span><span class="system-btn outline">Learn more</span><span class="system-switch"></span></div><div class="system-input">Build something consistent <span>↵</span></div></div>`,
  };

  const grid = $("#project-grid");
  data.projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.category = project.category;
    card.innerHTML = `<div class="project-cover cover-${escapeHTML(project.visual)}" aria-hidden="true"><div class="cover-topline"><span>${escapeHTML(project.type)}</span><span class="cover-index">${escapeHTML(project.number)}</span></div>${visuals[project.visual] || ""}</div><div class="project-meta"><span>${project.isSample ? "SAMPLE PROJECT" : escapeHTML(project.type)}</span><span>${escapeHTML(project.number)} / PROJECT</span></div><button class="project-open" type="button" aria-haspopup="dialog" aria-label="${escapeHTML(project.name)} 프로젝트 상세 보기"><h3>${escapeHTML(project.name)}</h3><span class="open-arrow" aria-hidden="true">↗</span></button><p class="project-subtitle">${escapeHTML(project.subtitle)}</p><p class="project-description">${escapeHTML(project.description)}</p><div class="project-tags">${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>`;
    card.querySelector(".project-open").addEventListener("click", (event) => openProject(project, event.currentTarget));
    grid.append(card);
  });
  $(".filter-button[data-filter='all'] span").textContent = String(data.projects.length).padStart(2, "0");
  $(".sample-label").hidden = !data.projects.some((project) => project.isSample);
  $("#projects .sample-note").hidden = !data.projects.some((project) => project.isSample);
  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      grid.querySelectorAll(".project-card").forEach((card) => {
        card.hidden = button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter;
      });
    });
  });

  const dialog = $("#project-dialog");
  let previousTrigger;
  const closeDialog = () => dialog.close();
  function openProject(project, trigger) {
    previousTrigger = trigger;
    const github = safeURL(project.github);
    const live = safeURL(project.live);
    $("#dialog-content").innerHTML = `<p class="dialog-eyebrow">${project.isSample ? "SAMPLE PROJECT · " : ""}${escapeHTML(project.type)}</p><h2 id="dialog-title">${escapeHTML(project.name)}</h2><p class="dialog-subtitle">${escapeHTML(project.subtitle)}</p><div class="project-tags">${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div><p class="dialog-role">${escapeHTML(project.role)}</p><section class="dialog-section"><h3>문제와 출발점</h3><p>${escapeHTML(project.problem)}</p></section><section class="dialog-section"><h3>접근과 해결 과정</h3><p>${escapeHTML(project.solution)}</p></section><section class="dialog-section"><h3>결과와 배운 점</h3><p>${escapeHTML(project.learning)}</p></section>${github || live ? `<div class="dialog-links">${live ? externalLink(live, "서비스 보기", "button button-dark") : ""}${github ? externalLink(github, "GitHub 코드", "button") : ""}</div>` : ""}${project.isSample ? '<p class="dialog-note">이 내용은 구성 예시입니다. 실제 수행한 역할, 기술적 판단, 확인 가능한 결과로 교체해주세요.</p>' : ""}`;
    dialog.showModal();
    document.body.classList.add("modal-open");
    dialog.scrollTop = 0;
  }
  $(".dialog-close").addEventListener("click", closeDialog);
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeDialog();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    previousTrigger?.focus({ preventScroll: true });
  });

  $("#skills-grid").innerHTML = data.skills.map((skill) => `<article class="skill-card"><span class="skill-icon" aria-hidden="true">${escapeHTML(skill.icon)}</span><h3>${escapeHTML(skill.title)}</h3><p>${escapeHTML(skill.caption)}</p><div class="skill-tags">${skill.items.map((item) => `<span>${escapeHTML(item)}</span>`).join("")}</div></article>`).join("");

  const menuToggle = $(".menu-toggle");
  const nav = $("#main-nav");
  function closeMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
    nav.classList.remove("is-open");
  }
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(expanded));
    menuToggle.setAttribute("aria-label", expanded ? "메뉴 닫기" : "메뉴 열기");
    nav.classList.toggle("is-open", expanded);
  });
  document.querySelectorAll(".site-header a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") { closeMenu(); menuToggle.focus(); }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
  window.matchMedia("(min-width: 561px)").addEventListener("change", (event) => { if (event.matches) closeMenu(); });

  const contactLinks = $("#contact-links");
  const github = safeURL(profile.github);
  const blog = safeURL(profile.blog);
  const resume = safeURL(profile.resume, true);
  contactLinks.innerHTML = (github ? externalLink(github, "GitHub") : "") + (blog ? externalLink(blog, "Blog") : "") + (resume ? externalLink(resume, "이력서 PDF") : "");
  const contactButton = $("#contact-button");
  if (github) {
    contactButton.href = github;
    contactButton.target = "_blank";
    contactButton.rel = "noopener noreferrer";
    contactButton.innerHTML = 'GitHub에서 만나기 <span aria-hidden="true">↗</span>';
  }
  const validEmail = typeof profile.email === "string" && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(profile.email);
  if (validEmail) {
    contactButton.href = `mailto:${profile.email}`;
    contactButton.removeAttribute("target");
    contactButton.removeAttribute("rel");
    contactButton.innerHTML = '이메일로 연락하기 <span aria-hidden="true">↗</span>';
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "copy-email";
    copy.textContent = "이메일 주소 복사 ⧉";
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(profile.email); showToast("이메일 주소를 복사했습니다."); }
      catch { showToast(`이메일: ${profile.email}`); }
    });
    contactLinks.append(copy);
  }
  let toastTimeout;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("visible"), 4000);
  }
})();
