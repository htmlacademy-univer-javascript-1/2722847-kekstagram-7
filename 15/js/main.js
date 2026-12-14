import './form.js';
import { getData } from './api.js';
import { renderThumbnails } from './pictures.js';
import { showAlert } from './messages.js';
import { initFilters } from './filters.js';

getData()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos, renderThumbnails);
  })
  .catch((err) => {
    showAlert(err.message);
  });

