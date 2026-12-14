const getTemplate = () => {
  return document
    .getElementById("card-template")
    .content.querySelector(".card")
    .cloneNode(true);
};

export const deleteCard = (cardElement) => {
  cardElement.remove();
};

export const isCardLikedByUser = (likes = [], userId) => {
  return likes.some((user) => user._id === userId);
};

export const isCardLiked = (likeButton) => {
  return likeButton.classList.contains("card__like-button_is-active");
};

export const updateCardLikes = (likeButton, likeCountElement, likes = [], userId) => {
  likeButton.classList.toggle(
    "card__like-button_is-active",
    isCardLikedByUser(likes, userId)
  );
  if (likeCountElement) {
    likeCountElement.textContent = likes.length;
  }
};

export const createCardElement = (
  data,
  currentUserId,
  { onPreviewPicture, onLikeIcon, onDeleteCard, onInfoClick }
) => {
  const cardElement = getTemplate();
  const likeButton = cardElement.querySelector(".card__like-button");
  const likeCountElement = cardElement.querySelector(".card__like-count");
  const deleteButton = cardElement.querySelector(".card__control-button_type_delete");
  const infoButton = cardElement.querySelector(".card__control-button_type_info");
  const cardImage = cardElement.querySelector(".card__image");
  const cardTitle = cardElement.querySelector(".card__title");

  cardImage.src = data.link;
  cardImage.alt = data.name;
  cardTitle.textContent = data.name;

  updateCardLikes(likeButton, likeCountElement, data.likes, currentUserId);

  if (deleteButton) {
    if (data.owner && data.owner._id !== currentUserId) {
      deleteButton.remove();
    } else if (onDeleteCard) {
      deleteButton.addEventListener("click", () => onDeleteCard(cardElement, data._id));
    }
  }

  if (onLikeIcon) {
    likeButton.addEventListener("click", () =>
      onLikeIcon(likeButton, likeCountElement, data._id)
    );
  }

  if (onPreviewPicture) {
    cardImage.addEventListener("click", () =>
      onPreviewPicture({ name: data.name, link: data.link })
    );
  }

  if (infoButton && onInfoClick) {
    infoButton.addEventListener("click", () => onInfoClick(data._id));
  }

  return cardElement;
};
