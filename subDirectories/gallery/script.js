// Carousel
let carousel = document.querySelector(".track");
let carouselContent = Array.from(carousel.children);
carouselContent.forEach((item) => {
  const dupe = item.cloneNode(true);
  carousel.appendChild(dupe);
});
let carousel2 = document.querySelector(".track2");
let carousel2Content = Array.from(carousel2.children);
carousel2Content.forEach((item) => {
  const dupe = item.cloneNode(true);
  carousel2.appendChild(dupe);
});
// Modal
const galleryModals = document.querySelectorAll(".trackItems");
let galleryModalContainer = document.querySelector(".galleryModals");
galleryModals.forEach((item) => {
  let dialog = document.createElement("dialog");
  let dialogDiv = document.createElement("div");
  dialogDiv.classList.add("modalImgDiv");
  dialog.classList.add("galleryModal");
  dialogDiv.innerHTML = item.innerHTML;
  dialog.appendChild(dialogDiv);
  galleryModalContainer.appendChild(dialog);
  item.addEventListener("click", () => {
    dialog.showModal();
  });
  dialog.addEventListener("click", () => {
    dialog.setAttribute("closing", "");
    dialog.addEventListener("animationend", () => {
      dialog.removeAttribute("closing");
      dialog.close();
    }, {once: true});
  });
});