import { isEscapeKey } from './utils.js';


const errorTemplate = document.querySelector('#error').content;
const uploadSuccess = document.querySelector('#success').content;


const showDataError = () => {
  const errorElement = document.createElement('div');
  errorElement.classList.add('data-error');
  errorElement.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

  document.body.appendChild(errorElement);
};

const showUploadSuccess = () => {
  const uploadSuccessElement = uploadSuccess.cloneNode(true);
  document.body.appendChild(uploadSuccessElement);
  const uploadSuccessMessage = document.querySelector('.success');

  const onSuccessButtonClick = uploadSuccessMessage.querySelector('.success__button');
  onSuccessButtonClick.addEventListener('click', closeSuccessMessage);
  document.addEventListener('keydown', onEscKeyDown);

  function onEscKeyDown() {
    if (isEscapeKey) {
      closeSuccessMessage();
    }
  }

  function closeSuccessMessage() {
    uploadSuccessMessage.remove();
    document.removeEventListener('keydown', onEscKeyDown);
  }

  uploadSuccessMessage.addEventListener('click', (evt) => {
    if (evt.target === uploadSuccessMessage) {
      closeSuccessMessage();
    }
  });
};

const showUploadError = () => {
  const errorElement = errorTemplate.cloneNode(true);
  document.body.appendChild(errorElement);
  const errorMessage = document.querySelector('.error');
  const errorButton = errorMessage.querySelector('.error__button');
  errorButton.addEventListener('click', closeErrorMessage);
  document.addEventListener('keydown', onEscKeyDown);

  function onEscKeyDown () {
    if (isEscapeKey) {
      closeErrorMessage();
    }
  }

  function closeErrorMessage() {
    errorMessage.remove();
    document.removeEventListener('keydown', onEscKeyDown);
  }

  errorMessage.addEventListener('click', (evt) => {
    if (evt.target === errorMessage) {
      closeErrorMessage();
    }
  });
};


export {showDataError, showUploadError, showUploadSuccess};
