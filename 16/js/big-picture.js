const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesElement = bigPicture.querySelector('.likes-count');
const commentsElement = bigPicture.querySelector('.comments-count');
const commentsList = bigPicture.querySelector('.social__comments');
const captionElement = bigPicture.querySelector('.social__caption');
const commentsPerStep= 5;
let renderedCommentsCount = 0;
let currentPhoto = null;
const loaderCommentsButton = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentCountElement = bigPicture.querySelector('.social__comment-count');

const onEscKeydown = (evt) => {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
};

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onEscKeydown);
}

closeButton.addEventListener('click', closeBigPicture);

const renderNextComments = () => {
  const nextComments = currentPhoto.comments.slice(
    renderedCommentsCount,
    renderedCommentsCount + commentsPerStep);

  for (let i = 0; i < nextComments.length; i++) {
    const comment = nextComments[i];

    const commentElement = document.createElement('li');
    commentElement.classList.add('social__comment');

    const avatarElement = document.createElement('img');
    avatarElement.classList.add('social__picture');
    avatarElement.src = comment.avatar;
    avatarElement.alt = comment.name;
    avatarElement.width = 35;
    avatarElement.height = 35;

    const textElement = document.createElement('p');
    textElement.classList.add('social__text');
    textElement.textContent = comment.message;

    commentElement.appendChild(avatarElement);
    commentElement.appendChild(textElement);
    commentsList.appendChild(commentElement);
  }

  renderedCommentsCount += nextComments.length;
  commentCountElement.firstChild.textContent = `${renderedCommentsCount} из `;

  if (renderedCommentsCount >= currentPhoto.comments.length) {
    loaderCommentsButton.classList.add('hidden');
  } else {
    loaderCommentsButton.classList.remove('hidden');
  }
};

loaderCommentsButton.addEventListener('click', () => {
  renderNextComments();
});

const openBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  likesElement.textContent = photo.likes;
  commentsElement.textContent = photo.comments.length;
  captionElement.textContent = photo.description;

  commentsList.replaceChildren();
  currentPhoto = photo;
  renderedCommentsCount = 0;

  renderNextComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeydown);

};

export { openBigPicture };
