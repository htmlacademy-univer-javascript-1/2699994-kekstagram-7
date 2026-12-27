const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram/';

const getData = function() {
  return fetch(`${BASE_URL}data`)
    .then((response) => {
      if (response.ok) {
        return response.json();
      }
      throw new Error('Не удалось получить фотографии');
    });
};

const sendData = function(formData) {
  return fetch(BASE_URL, {
    method: 'POST',
    body: formData
  })
    .then((response) => {
      if (response.ok) {
        return response;
      }
      throw new Error('Не удалось отправить фотографию');
    });
};

export { getData, sendData };
