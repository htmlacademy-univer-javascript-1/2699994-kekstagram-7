import { openBigPicture } from './big-picture.js';

const renderPictures = (photos) => {
  const pictureTemplate = document.querySelector('#picture').content;
  const picturesContainer = document.querySelector('.pictures');
  const fragment = document.createDocumentFragment();

  document.querySelectorAll('.picture').forEach((picture) => {
    picture.remove();
  });

  for (let i = 0; i < photos.length; i++) {
    const photo = photos[i];

    const pictureElement = pictureTemplate.querySelector('.picture').cloneNode(true);

    const image = pictureElement.querySelector('img');
    image.src = photo.url;
    image.alt = photo.description;

    const likesElement = pictureElement.querySelector('.picture__likes');
    likesElement.textContent = photo.likes;

    const commentsElement = pictureElement.querySelector('.picture__comments');
    commentsElement.textContent = photo.comments.length;

    pictureElement.addEventListener('click', (evt) => {
      evt.preventDefault();
      openBigPicture(photo);
    });
    fragment.appendChild(pictureElement);
  }

  picturesContainer.appendChild(fragment);
};

export {renderPictures};
