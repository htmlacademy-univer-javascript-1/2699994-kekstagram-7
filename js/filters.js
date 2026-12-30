import { renderPictures } from './pictures.js';

import { debounce } from './utils.js';
const MAX_PHOTOS_COUNT = 10;
const setActiveFilter = (activeButton) => {
  document.querySelectorAll('.img-filters__button').forEach((button) => {
    button.classList.remove('img-filters__button--active');
  });

  activeButton.classList.add('img-filters__button--active');
};

const initFilters = (photos) => {
  const defaultFilter = document.querySelector('#filter-default');
  const discussedFilter = document.querySelector('#filter-discussed');
  const randomFilter = document.querySelector('#filter-random');

  const debounceRender = debounce(renderPictures, 500);
  defaultFilter.addEventListener('click', () => {
    setActiveFilter(defaultFilter);
    debounceRender(photos);
  });


  discussedFilter.addEventListener('click', () => {
    const photosCopy = photos.slice();
    photosCopy.sort((a, b) => b.comments.length - a.comments.length);
    setActiveFilter(discussedFilter);
    debounceRender(photosCopy);
  });


  randomFilter.addEventListener('click', () => {
    const photosCopy = photos.slice();
    for (let i = photosCopy.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [photosCopy[i], photosCopy[randomIndex]] =
        [photosCopy[randomIndex], photosCopy[i]];
    }

    const randomPhotos = photosCopy.slice(0, MAX_PHOTOS_COUNT);
    setActiveFilter(randomFilter);
    debounceRender(randomPhotos);
  });
};


export {initFilters};
