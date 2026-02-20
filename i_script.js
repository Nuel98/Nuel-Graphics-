const textArray = [
  "Front end developer",
  "Graphics designer",
  "UI/UX designer"
];

const typingSpeed = 120;
const erasingSpeed = 80;
const delayBetweenTexts = 1200;

const typewriterElement = document.querySelector(".typewriter");

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = textArray[textIndex];

  if (!isDeleting) {
    typewriterElement.textContent =
      currentText.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentText.length) {
      setTimeout(() => (isDeleting = true), delayBetweenTexts);
    }
  } else {
    typewriterElement.textContent =
      currentText.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % textArray.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? erasingSpeed : typingSpeed);
}

document.addEventListener("DOMContentLoaded", typeEffect);
