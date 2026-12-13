
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectsList = document.querySelector('.effects__list');
const previewImage = document.querySelector('.img-upload__preview img');
const originalEffect = document.querySelector('#effect-none');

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

// Создаём слайдер
window.noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 1
  },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

// Обновляем эффект при изменении слайдера
effectLevelSlider.noUiSlider.on('update', (values, handle, unencoded) => {
  const effect = EFFECTS[currentEffect];

  if (!effect) {
    return;
  }

  const value = Number(unencoded[0].toFixed(2));

  effectLevelValue.value = value;
  previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

// Выбираем эффект и сбрасываем интенсивность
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

// Переключаем фильтр по радиокнопкам
effectsList.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
});

// Сбрасываем эффект
const resetEffects = () => {
  originalEffect.checked = true;
  setEffect('none');
};

resetEffects();

export {resetEffects};
