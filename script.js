(function () {
  var form = document.getElementById('login-form');
  var message = document.getElementById('message');

  if (!form || !message) {
    return;
  }

  var validUsername = 'username38';
  var validPassword = 'password54';

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var username = document.getElementById('username').value.trim();
    var password = document.getElementById('password').value;

    if (username === validUsername && password === validPassword) {
      message.textContent = '';
      window.location.href = 'success.html';
      return;
    }

    message.textContent = 'Invalid username or password. Please try again.';
  });
})();
