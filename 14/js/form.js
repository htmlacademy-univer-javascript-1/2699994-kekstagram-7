import {resetScale} from './scale.js';
import {resetEffects} from './effects.js';

const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_DESCRIPTION_LENGTH = 140;

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const closeButton = uploadForm.querySelector('.img-upload__cancel');

const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const hashtagPattern = /^#[a-zа-яё0-9]{1,19}$/i;


const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtags = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) =>
    hashtagPattern.test(hashtag) &&
    hashtag.length <= MAX_HASHTAG_LENGTH
  );
};

const validateHashtagsCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS_COUNT;

const validateUniqueHashtags = (value) => {
  const hashtags = getHashtags(value).map((hashtag) =>
    hashtag.toLowerCase()
  );

  return new Set(hashtags).size === hashtags.length;
};

const validateDescription = (value) =>
  value.length <= MAX_DESCRIPTION_LENGTH;

const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'form__error'
}, false);

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Хештег должен начинаться с #, содержать буквы или цифры и иметь длину не более 20 символов'
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagsCount,
  'Нельзя указать больше пяти хештегов'
);

pristine.addValidator(
  hashtagsInput,
  validateUniqueHashtags,
  'Хештеги не должны повторяться'
);

pristine.addValidator(
  descriptionInput,
  validateDescription,
  'Длина комментария не должна превышать 140 символов'
);

function closeUploadForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  uploadInput.value = '';
  pristine.reset();

  resetScale();
  resetEffects();

  document.removeEventListener('keydown', onFormEscKeydown);
}

function onFormEscKeydown(evt) {
  const isTextFieldFocused =
    document.activeElement === hashtagsInput ||
    document.activeElement === descriptionInput;

  if (evt.key === 'Escape' && !isTextFieldFocused) {
    evt.preventDefault();
    closeUploadForm();
  }
}

const openUploadForm = () => {
  resetScale();
  resetEffects();

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onFormEscKeydown);
};

uploadInput.addEventListener('change', () => {
  if (uploadInput.files.length > 0) {
    openUploadForm();
  }
});

closeButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeUploadForm();
});

uploadForm.addEventListener('submit', (evt) => {
  const isValid = pristine.validate();

  if (!isValid) {
    evt.preventDefault();
  }
});
