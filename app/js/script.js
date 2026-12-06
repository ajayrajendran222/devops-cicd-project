// ===== 1. Current year in the footer =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== 2. Mobile menu: open and close the navigation on small screens =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after a link is clicked
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== 3. Highlight the menu item of the section currently on screen =====
const sections = document.querySelectorAll("main section");

function highlightActiveLink() {
  let currentId = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 100) {
      currentId = section.id;
    }
  });
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
}

window.addEventListener("scroll", highlightActiveLink);

// ===== 4. Live deployment info =====
// The CI/CD pipeline writes version.json on every build. Here we read it and show
// which version is live. "?t=" + time stops the browser from showing an old cached copy.
function showDeploymentInfo(info) {
  document.getElementById("app-version").textContent = info.version || "unknown";
  document.getElementById("build-number").textContent = info.build || "unknown";
  document.getElementById("git-commit").textContent = info.commit || "unknown";
  document.getElementById("deployed-at").textContent = info.deployedAt || "unknown";
  document.getElementById("environment").textContent = info.environment || "unknown";
}

fetch("version.json?t=" + Date.now())
  .then((response) => {
    if (!response.ok) {
      throw new Error("version.json not found");
    }
    return response.json();
  })
  .then(showDeploymentInfo)
  .catch(() => {
    // Happens when the file is opened by double-click (file://) instead of a web server
    showDeploymentInfo({
      version: "local",
      build: "not built by Jenkins yet",
      commit: "-",
      deployedAt: "-",
      environment: "local computer",
    });
  });
