const isEscapeKey = (evt) => evt.key === 'Escape';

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

export { isEscapeKey, getRandomInt, getRandomEl, createRandomID };
