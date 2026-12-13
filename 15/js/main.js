import { renderPictures } from './pictures.js';
import { getData } from './api.js';
import './form.js';
import { showDataError } from './messages.js';

getData()
  .then((photos) => {
    renderPictures(photos);
  })
  .catch(() => showDataError());


