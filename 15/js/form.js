import { isEscapeKey } from './util.js';
import { resetScaleAndEffects } from './scale-and-effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const FILE_TYPES = ['jpg', 'jpeg', 'png'];
const DEFAULT_PREVIEW_IMAGE = 'img/upload-default-image.jpg';
const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

const ValidationError = {
  INVALID_FORMAT: `Хэштег должен начинаться с # и содержать только буквы и цифры (до ${MAX_HASHTAG_LENGTH} символов).`,
  MAX_COUNT: `Нельзя указать больше ${MAX_HASHTAGS_COUNT} хэштегов.`,
  DUPLICATE: 'Один и тот же хэштег нельзя использовать дважды.',
  COMMENT_LENGTH: `Длина комментария не должна превышать ${MAX_COMMENT_LENGTH} символов.`,
};

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const hashtagsField = uploadForm.querySelector('.text__hashtags');
const descriptionField = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectsPreviews = uploadForm.querySelectorAll('.effects__preview');

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'pristine-error',
});

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const hasValidHashtags = (value) => {
  if (!value.trim()) {
    return true;
  }

  const hashtagPattern = new RegExp(
    `^#[A-Za-zА-Яа-яЁё0-9]{1,${MAX_HASHTAG_LENGTH - 1}}$`
  );

  return getHashtags(value).every((hashtag) => hashtagPattern.test(hashtag));
};

const hasValidHashtagsCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS_COUNT;

const hasUniqueHashtags = (value) => {
  const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());
  return hashtags.length === new Set(hashtags).size;
};

const hasValidCommentLength = (value) =>
  value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagsField, hasValidHashtags, ValidationError.INVALID_FORMAT);
pristine.addValidator(hashtagsField, hasValidHashtagsCount, ValidationError.MAX_COUNT);
pristine.addValidator(hashtagsField, hasUniqueHashtags, ValidationError.DUPLICATE);
pristine.addValidator(descriptionField, hasValidCommentLength, ValidationError.COMMENT_LENGTH);

const isValidFileType = (file) => {
  const fileName = file.name.toLowerCase();
  return FILE_TYPES.some((extension) => fileName.endsWith(extension));
};

const updatePreviewImages = (imageUrl) => {
  previewImage.src = imageUrl;
  effectsPreviews.forEach((preview) => {
    preview.style.backgroundImage = imageUrl === DEFAULT_PREVIEW_IMAGE ? '' : `url(${imageUrl})`;
  });
};

const toggleSubmitButton = (isDisabled) => {
  submitButton.disabled = isDisabled;
  submitButton.textContent = isDisabled ? SubmitButtonText.SENDING : SubmitButtonText.IDLE;
};

const resetFormState = () => {
  resetScaleAndEffects();
  updatePreviewImages(DEFAULT_PREVIEW_IMAGE);
  pristine.reset();
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  uploadForm.reset();
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeUploadForm();
  }
}

const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

fileInput.addEventListener('change', () => {
  const [file] = fileInput.files;

  if (file && isValidFileType(file)) {
    updatePreviewImages(URL.createObjectURL(file));
    openUploadForm();
  }
});

cancelButton.addEventListener('click', closeUploadForm);
uploadForm.addEventListener('reset', resetFormState);

[hashtagsField, descriptionField].forEach((field) => {
  field.addEventListener('keydown', (evt) => {
    if (isEscapeKey(evt)) {
      evt.stopPropagation();
    }
  });
});

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  toggleSubmitButton(true);

  sendData(new FormData(evt.target))
    .then(() => {
      closeUploadForm();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(() => {
      toggleSubmitButton(false);
    });
});
