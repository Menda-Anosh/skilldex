console.log("Skildex initialized");

/* ===============================
   FIX 1: Prevent auto-scroll on refresh
================================ */
window.addEventListener("load", () => {
    // Remove hash after scroll so refresh won't jump
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
            history.replaceState(null, "", window.location.pathname);
        }
    }
});

/* ===============================
   FIX 2: Smooth scroll for same-page links
================================ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* ===============================
   FIX 3: Smooth page fade-out
================================ */
document.querySelectorAll("a[href]").forEach(link => {
    link.addEventListener("click", e => {
        const href = link.getAttribute("href");

        if (
            href &&
            !href.startsWith("#") &&
            !href.startsWith("http")
        ) {
            e.preventDefault();
            document.body.classList.add("page-exit");
            setTimeout(() => {
                window.location.href = href;
            }, 200);
        }
    });
});
