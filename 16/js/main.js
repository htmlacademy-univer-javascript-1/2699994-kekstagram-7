import { renderPictures } from './pictures.js';
import { getData } from './api.js';
import './form.js';
import { showDataError } from './messages.js';
import { initFilters } from './filters.js';

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
    document.querySelector('.img-filters').classList.remove('img-filters--inactive');
  })
  .catch(() => showDataError());


