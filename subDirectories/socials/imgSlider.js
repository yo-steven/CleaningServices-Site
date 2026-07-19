////////////////
// IMAGE SLIDER
////////////////

const imgSliderContainer = document.querySelector('.imgSliderContainer');
const imgSlider = document.querySelector('.imgSlider');
const images = imgSlider.querySelectorAll('.imgSlider img');
const imgCounterCurrent = document.querySelector('.imgCounter .current');
const totalImages = images.length;
const scrollUp = document.getElementById('scroll-up');
const scrollDown = document.getElementById('scroll-down');

// Set the total count in the counter display
document.querySelector('.imgCounter .total').textContent = totalImages;

let currentImgIndex = 0;

function scrollToPreviousImage() {
  if (currentImgIndex > 0) {
    currentImgIndex--;
    imgSliderContainer.scrollTo(0, currentImgIndex * images[0].clientHeight);
    updateCurrentImageIndex();
  }
}

function scrollToNextImage() {
  if (currentImgIndex < totalImages - 1) {
    currentImgIndex++;
    imgSliderContainer.scrollTo(0, currentImgIndex * images[0].clientHeight+10);
    updateCurrentImageIndex();
  }
}

function updateCurrentImageIndex() {
  const imageHeight = images[0].clientHeight;
  const scrollTop = imgSliderContainer.scrollTop;
  currentImgIndex = Math.round(scrollTop / imageHeight);

  // Updating counter
  imgCounterCurrent.textContent = currentImgIndex + 1;
}


// Add event listeners to the arrows
scrollUp.addEventListener('click', scrollToPreviousImage);
scrollDown.addEventListener('click', scrollToNextImage);

// Add scroll event listener for manual scroll
imgSliderContainer.addEventListener('scroll', updateCurrentImageIndex);






///////////////////////////
// Modal
const galleryModals = document.querySelectorAll(".imgSlider li");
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