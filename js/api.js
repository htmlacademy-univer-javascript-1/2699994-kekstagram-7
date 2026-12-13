const getData = function() {
  return fetch('https://29.javascript.htmlacademy.pro/kekstagram/data')
    .then((response) => {
      if (response.ok) {
        return response.json();
      }
      throw new Error('Не удалось получить фотографии');
    });
};

const sendData = function(formData) {
  return fetch('https://29.javascript.htmlacademy.pro/kekstagram', {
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
