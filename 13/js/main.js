import './form.js';
import { getData } from './api.js';
import { renderThumbnails } from './pictures.js';
import { showAlert } from './messages.js';

getData()
  .then((photos) => {
    renderThumbnails(photos);
  })
  .catch((err) => {
    showAlert(err.message);
  });

