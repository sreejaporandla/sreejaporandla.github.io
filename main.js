// Floating pill nav appears after scrolling past the header
const floatNav = document.querySelector(".float-nav");
if (floatNav) {
  const onScroll = () => floatNav.classList.toggle("show", window.scrollY > 160);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
}

// Copy email
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-copy]");
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch (err) {}
  const old = b.innerHTML; b.textContent = "Copied!";
  setTimeout(() => (b.innerHTML = old), 1500);
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Placeholder password gate (NOT real security)
const gate = document.querySelector("[data-gate]");
if (gate) {
  const content = document.querySelector("[data-gated]");
  gate.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (gate.querySelector("input").value === gate.dataset.gate) { gate.closest(".shell").remove(); content.hidden = false; }
    else gate.querySelector(".err").textContent = "Wrong password, try again.";
  });
}
