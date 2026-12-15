const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    projectCards.forEach((card) => {
      card.classList.toggle("hide", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const galleryLightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = galleryLightbox?.querySelector(".lightbox-close");

document.querySelectorAll(".project-view").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const image = card?.querySelector("img");
    const title = card?.querySelector("h3")?.textContent;

    if (!galleryLightbox || !lightboxImage || !lightboxCaption || !image) {
      return;
    }

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = title || "";
    galleryLightbox.showModal();
  });
});

lightboxClose?.addEventListener("click", () => galleryLightbox.close());
galleryLightbox?.addEventListener("click", (event) => {
  if (event.target === galleryLightbox) {
    galleryLightbox.close();
  }
});

const contactForm = document.getElementById("contactForm");
const result = document.getElementById("result");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  result.textContent = "Thank you — your project request has been prepared.";
  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
