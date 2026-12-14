const DEBOUNCE_DELAY = 500;

const isEscapeKey = (evt) => evt.key === 'Escape';

function debounce(callback, timeoutDelay = DEBOUNCE_DELAY) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}

const getRandomInt = (min, max) => {
  const low = Math.ceil(Math.min(Math.abs(min), Math.abs(max)));
  const up = Math.floor(Math.max(Math.abs(min), Math.abs(max)));
  return Math.floor(Math.random() * (up - low + 1) + low);
};

const getRandomEl = (array) => array[getRandomInt(0, array.length - 1)];

const createRandomID = (min, max) => {
  const prevValues = [];

  return () => {
    let currentValue = getRandomInt(min, max);
    while (prevValues.includes(currentValue)) {
      currentValue = getRandomInt(min, max);
    }
    prevValues.push(currentValue);
    return currentValue;
  };
};

export { isEscapeKey, debounce, getRandomInt, getRandomEl, createRandomID };
