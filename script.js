// Store your detailed project case studies here
const projects = [
  {
    title: "KINETIC SOUND LABS",
    tag: "BRANDING / WEB / 2026",
    color: "#FF4D00",
    brief: "Kinetic Sound Labs needed a visual system and web synthesizer demo that felt tactile, hardware-inspired, and distinct from generic SaaS audio tools.",
    execution: "Designed a modular grid identity paired with a custom Web Audio API synth playground. Reduced page load time under 0.6s while handling real-time waveform rendering.",
    link: "https://example.com"
  },
  {
    title: "CONCRETE & FORM",
    tag: "EDITORIAL / PRINT / 2025",
    color: "#D4FF00",
    brief: "Create an exhibition catalog and searchable online archive documenting 40 post-war concrete landmarks.",
    execution: "Built an exposed-grid Swiss editorial layout for print and translated the exact typographic hierarchy into an interactive filterable web index.",
    link: "https://example.com"
  },
  {
    title: "MONO TYPE FOUNDRY",
    tag: "PRODUCT / UI / 2025",
    color: "#00E5FF",
    brief: "Independent type designers needed a fast, zero-friction storefront where visitors could stress-test variable fonts live in the browser.",
    execution: "Engineered custom variable-font sliders (weight, slant, optical size) with instant dark/light contrast toggles and streamlined Stripe checkout.",
    link: "https://example.com"
  }
];

const modal = document.getElementById("project-modal");
const closeBtn = document.getElementById("close-modal");

document.querySelectorAll(".open-modal").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-tag").textContent = project.tag;
    document.getElementById("modal-banner").style.backgroundColor = project.color;
    document.getElementById("modal-brief").textContent = project.brief;
    document.getElementById("modal-execution").textContent = project.execution;
    document.getElementById("modal-link").href = project.link;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  });
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
});

// Close modal if clicking outside the box or pressing Escape
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeBtn.click();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeBtn.click();
  }
});
