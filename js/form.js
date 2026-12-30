import {resetScale} from './scale.js';
import {resetEffects} from './effects.js';
import {sendData} from './api.js';
import { showUploadError , showUploadSuccess } from './messages.js';
import { isEscapeKey } from './utils.js';


const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_DESCRIPTION_LENGTH = 140;

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const closeButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const previewImage = document.querySelector('.img-upload__preview img');

const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const hashtagPattern = /^#[a-zа-яё0-9]{1,19}$/i;

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtags = (value) => {
  const hashtags = getHashtags(value);

  if (hashtags.length === 0) {
    return true;
  }

  return hashtags.every((hashtag) =>
    hashtagPattern.test(hashtag) &&
    hashtag.length <= MAX_HASHTAG_LENGTH
  );
};

const validateHashtagsCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS_COUNT;

const validateUniqueHashtags = (value) => {
  const hashtags = getHashtags(value);
  if (hashtags.length === 0) {
    return true;
  }
  const lowerCaseHashtags = hashtags.map((hashtag) => hashtag.toLowerCase());
  return new Set(lowerCaseHashtags).size === hashtags.length;
};

const validateDescription = (value) => {
  if (value.length === 0) {
    return true;
  }
  return value.length <= MAX_DESCRIPTION_LENGTH;
};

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

  if (previewImage.src.startsWith('blob')) {
    URL.revokeObjectURL(previewImage.src);
  }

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

  const isErrorMessageOpen = document.querySelector('.error');


  if (isEscapeKey && !isTextFieldFocused && !isErrorMessageOpen) {
    evt.preventDefault();
    closeUploadForm();
  }
}

const openUploadForm = () => {
  resetScale();
  resetEffects();
  pristine.reset();

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onFormEscKeydown);
};

uploadInput.addEventListener('change', () => {
  if (uploadInput.files.length > 0) {
    const file = uploadInput.files[0];
    const imageUrl = URL.createObjectURL(file);
    previewImage.src = imageUrl;

    const effectsPreviews = document.querySelectorAll('.effects__preview');
    effectsPreviews.forEach((preview) => {
      preview.style.backgroundImage = `url(${imageUrl})`;
    });
    openUploadForm();
  }
});

closeButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeUploadForm();
});

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const isValid = pristine.validate();
  if (isValid) {
    submitButton.disabled = true;
    sendData(new FormData(uploadForm))
      .then(() => {
        closeUploadForm();
        showUploadSuccess();
      })
      .catch(() => {
        showUploadError();
        const errorElement = document.querySelector('.error');
        if (errorElement) {
          errorElement.style.zIndex = '10000';
        }
      })
      .finally(() => { submitButton.disabled = false; });
  }
});
