

///////////////////
// Form submission handling
///////////////////

function onSubmit(event) {

  event.preventDefault();

  // Construct data to be sent
  const gData = grecaptcha.getResponse();

  const formData = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value,
  };

  const postData = {
    "g-recaptcha-response": gData,
    formData: formData
  };

  fetch('/submit-form', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(postData),
  })
  .then(response => response.json())
  .then(data => {
    if (data.status === 'success') {
      console.log('Feedback submitted successfully');
      grecaptcha.reset();
      window.location.href = '/thankYou.html';
    } else {
      console.log('Feedback failed to submit');
      popupText("Invalid Captcha")
    }
  })
  .catch(error => {
    popupText("Invalid Captcha")
  });
}

//////////
// For adding a quick popup text 
//////////

let popupCooldown;

function popupText(content) {
  clearTimeout(popupCooldown)

  const popupContent = document.querySelector('.popupContent');

  const pTag = document.createElement('p');
  pTag.className = 'popupText';
  pTag.textContent = content;
  popupContent.appendChild(pTag);
  setTimeout(function() {
    pTag.remove();
  }, 2000);
}