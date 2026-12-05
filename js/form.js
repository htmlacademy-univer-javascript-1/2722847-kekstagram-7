const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');

const hashtagsField = uploadForm.querySelector('.text__hashtags');
const descriptionField = uploadForm.querySelector('.text__description');

const scaleField = uploadForm.querySelector('.scale__control--value');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectNone = uploadForm.querySelector('#effect-none');
const effectLevel = uploadForm.querySelector('.effect-level__value');

const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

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

  const hashtags = getHashtags(value);
  const hashtagPattern = new RegExp(
    `^#[A-Za-zА-Яа-яЁё0-9]{1,${MAX_HASHTAG_LENGTH - 1}}$`
  );

  return hashtags.every((hashtag) => hashtagPattern.test(hashtag));
};

const hasValidHashtagsCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS_COUNT;

const hasUniqueHashtags = (value) => {
  const hashtags = getHashtags(value).map((hashtag) =>
    hashtag.toLowerCase()
  );

  return hashtags.length === new Set(hashtags).size;
};

const hasValidCommentLength = (value) =>
  value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagsField,
  hasValidHashtags,
  'Хэштег должен начинаться с # и содержать только буквы и цифры (до 20 символов).'
);

pristine.addValidator(
  hashtagsField,
  hasValidHashtagsCount,
  'Нельзя указать больше пяти хэштегов.'
);

pristine.addValidator(
  hashtagsField,
  hasUniqueHashtags,
  'Один и тот же хэштег нельзя использовать дважды.'
);

pristine.addValidator(
  descriptionField,
  hasValidCommentLength,
  'Длина комментария не должна превышать 140 символов.'
);

const resetForm = () => {
  uploadForm.reset();

  fileInput.value = '';
  hashtagsField.value = '';
  descriptionField.value = '';

  scaleField.value = '100%';
  previewImage.style.transform = 'scale(1)';
  previewImage.style.filter = '';

  effectNone.checked = true;
  effectLevel.value = '';

  pristine.reset();
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);

  resetForm();
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeUploadForm();
  }
}

const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    openUploadForm();
  }
});

cancelButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeUploadForm();
});

[hashtagsField, descriptionField].forEach((field) => {
  field.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape') {
      evt.stopPropagation();
    }
  });
});

uploadForm.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});

