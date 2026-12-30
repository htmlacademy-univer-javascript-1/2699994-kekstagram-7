
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const uploadForm = document.querySelector('.img-upload__form');
const smallerButton = uploadForm.querySelector('.scale__control--smaller');
const biggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleValue = uploadForm.querySelector('.scale__control--value');
const previewImage = uploadForm.querySelector('.img-upload__preview img');

let currentScale = MAX_SCALE;

const updateScale = () => {
  scaleValue.value = `${currentScale}%`;
  previewImage.style.transform = `scale(${currentScale / 100})`;
};

smallerButton.addEventListener('click', () => {
  currentScale = Math.max(MIN_SCALE, currentScale - SCALE_STEP);
  updateScale();
});

biggerButton.addEventListener('click', () => {
  currentScale = Math.min(MAX_SCALE, currentScale + SCALE_STEP);
  updateScale();
});

const resetScale = () => {
  currentScale = MAX_SCALE;
  updateScale();
};

resetScale();

export {resetScale};
