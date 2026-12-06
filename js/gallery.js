const galleries = document.querySelectorAll("[data-gallery]");
const lightbox = document.querySelector("#photoLightbox");
const lightboxImage = lightbox.querySelector("#lightboxImage");
const lightboxCaption = lightbox.querySelector("#lightboxCaption");
const lightboxClose = lightbox.querySelector(".lightbox-close");
let lastGalleryOpener;

galleries.forEach((gallery) => {
  const imagePaths = gallery.dataset.galleryImages.split(",").map((path) => path.trim());
  const projectTitle = gallery.dataset.projectTitle;
  const image = gallery.querySelector("[data-gallery-image]");
  const previousButton = gallery.querySelector("[data-gallery-previous]");
  const nextButton = gallery.querySelector("[data-gallery-next]");
  const openButton = gallery.querySelector("[data-gallery-open]");
  const counter = gallery.querySelector("[data-gallery-counter]");
  let currentIndex = 0;

  function showCurrentPhoto() {
    const photoNumber = currentIndex + 1;
    const photoLabel = `${projectTitle}, photo ${photoNumber} of ${imagePaths.length}`;

    image.src = imagePaths[currentIndex];
    image.alt = photoLabel;
    counter.textContent = `${photoNumber}/${imagePaths.length}`;
    openButton.setAttribute("aria-label", `Enlarge ${photoLabel}`);
  }

  previousButton.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + imagePaths.length) % imagePaths.length;
    showCurrentPhoto();
  });

  nextButton.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % imagePaths.length;
    showCurrentPhoto();
  });

  openButton.addEventListener("click", () => {
    lastGalleryOpener = openButton;
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = `${projectTitle} · ${counter.textContent}`;
    lightbox.showModal();
    lightboxClose.focus();
  });

  showCurrentPhoto();
});

lightboxClose.addEventListener("click", () => {
  lightbox.close();
});

lightbox.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    lightbox.close();
  }
});

lightbox.addEventListener("cancel", (event) => {
  event.preventDefault();
  lightbox.close();
});

lightbox.addEventListener("close", () => {
  lastGalleryOpener?.focus();
});
