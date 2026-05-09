const root = document.documentElement;
const reveals = document.querySelectorAll(".reveal");
const projectCards = document.querySelectorAll(".project-card");

const inspectorTitle = document.querySelector("#inspector-title");
const inspectorType = document.querySelector("#inspector-type");
const inspectorStack = document.querySelector("#inspector-stack");
const inspectorProof = document.querySelector("#inspector-proof");
const inspectorArchitecture = document.querySelector("#inspector-architecture");
const inspectorOwnership = document.querySelector("#inspector-ownership");
const inspectorDebugging = document.querySelector("#inspector-debugging");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((item) => revealObserver.observe(item));

function selectProject(card) {
  if (!card) {
    return;
  }

  projectCards.forEach((item) => {
    const selected = item === card;
    item.classList.toggle("is-selected", selected);
    item.setAttribute("aria-selected", String(selected));
  });

  inspectorTitle.textContent = card.dataset.projectTitle;
  inspectorType.textContent = card.dataset.projectType;
  inspectorStack.textContent = card.dataset.projectStack;
  inspectorProof.textContent = card.dataset.projectProof;
  inspectorArchitecture.textContent = card.dataset.projectArchitecture;
  inspectorOwnership.textContent = card.dataset.projectOwnership;
  inspectorDebugging.textContent = card.dataset.projectDebugging;
}

projectCards.forEach((card) => {
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-selected", "false");

  card.addEventListener("click", () => selectProject(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectProject(card);
    }
  });
});

window.addEventListener(
  "pointermove",
  (event) => {
    root.style.setProperty("--pointer-x", `${event.clientX}px`);
    root.style.setProperty("--pointer-y", `${event.clientY}px`);
  },
  { passive: true }
);

if (projectCards[0]) {
  selectProject(projectCards[0]);
}
