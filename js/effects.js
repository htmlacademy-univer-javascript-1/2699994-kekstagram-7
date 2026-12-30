const uploadForm = document.querySelector('.img-upload__form');
const effectLevelContainer = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelSlider = effectLevelContainer.querySelector('.effect-level__slider');
const effectLevelValue = effectLevelContainer.querySelector('.effect-level__value');
const effectsList = uploadForm.querySelector('.effects__list');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const originalEffect = uploadForm.querySelector('#effect-none');

const EFFECTS = {
  none: null,
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'grayscale',
    unit: ''
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'sepia',
    unit: ''
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    filter: 'invert',
    unit: '%'
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    filter: 'blur',
    unit: 'px'
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    filter: 'brightness',
    unit: ''
  }
};

let currentEffect = 'none';

window.noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 1
  },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

effectLevelSlider.noUiSlider.on('update', (values, handle, unencoded) => {
  const effect = EFFECTS[currentEffect];

  if (!effect) {
    return;
  }

  const value = Number(unencoded[0].toFixed(2));

  effectLevelValue.value = value;
  previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const setEffect = (effectName) => {
  currentEffect = effectName;

  const effect = EFFECTS[currentEffect];

  if (!effect) {
    effectLevelContainer.classList.add('hidden');
    previewImage.style.filter = 'none';
    effectLevelValue.value = '';
    return;
  }

  effectLevelContainer.classList.remove('hidden');

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step,
    start: effect.max
  });
};

effectsList.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
});

const resetEffects = () => {
  originalEffect.checked = true;
  setEffect('none');
};

resetEffects();

export {resetEffects};
