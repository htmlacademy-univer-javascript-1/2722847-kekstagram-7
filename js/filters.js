import { debounce } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const RANDOM_SORT_THRESHOLD = 0.5;
const RERENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersContainer = document.querySelector('.img-filters');
const filtersForm = filtersContainer.querySelector('.img-filters__form');

let currentFilter = Filter.DEFAULT;
let pictures = [];
let debouncedRender = null;

const sortByComments = (photoA, photoB) => photoB.comments.length - photoA.comments.length;

const sortRandomly = () => Math.random() - RANDOM_SORT_THRESHOLD;

const getFilteredPictures = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return [...pictures].sort(sortRandomly).slice(0, RANDOM_PHOTOS_COUNT);
    case Filter.DISCUSSED:
      return [...pictures].sort(sortByComments);
    default:
      return [...pictures];
  }
};

const onFiltersFormClick = (evt) => {
  const targetButton = evt.target.closest('.img-filters__button');

  if (!targetButton || targetButton.classList.contains(ACTIVE_BUTTON_CLASS)) {
    return;
  }

  const activeButton = filtersForm.querySelector(`.${ACTIVE_BUTTON_CLASS}`);
  if (activeButton) {
    activeButton.classList.remove(ACTIVE_BUTTON_CLASS);
  }

  targetButton.classList.add(ACTIVE_BUTTON_CLASS);
  currentFilter = targetButton.id;

  if (debouncedRender) {
    debouncedRender(getFilteredPictures());
  }
};

const initFilters = (loadedPictures, callback) => {
  pictures = [...loadedPictures];
  currentFilter = Filter.DEFAULT;
  debouncedRender = debounce(callback, RERENDER_DELAY);

  filtersContainer.classList.remove('img-filters--inactive');
  filtersForm.removeEventListener('click', onFiltersFormClick);
  filtersForm.addEventListener('click', onFiltersFormClick);
};

export { initFilters };
