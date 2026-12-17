//Вспомогательные функции
const randomInt = function (min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};


const getNumber = function() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
};

function debounce (callback, timeoutDelay = 500) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}

const getCount = getNumber();

export {randomInt, getCount, debounce};
