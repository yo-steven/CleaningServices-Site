///////////////////
// Cookies + ToS
///////////////////

let noPrivacyTracking = localStorage.getItem('noTracking')

if (localStorage.getItem('acceptedTerms') === 'true') {
  acceptedTerms()
}
else {
  document.querySelector(".cookiesCard").style.display = "flex";
}

function acceptedTerms() {

  if (localStorage.getItem('acceptedTerms') != 'true') {
    localStorage.setItem('acceptedTerms', "true")
  }
  if (!noPrivacyTracking) {
    localStorage.setItem('noTracking', 'false');
    noPrivacyTracking = localStorage.getItem('noTracking')
  }

  if (noPrivacyTracking == 'false') {
    const head = document.querySelector('head');
    const gtmScript = document.createElement('script');
    gtmScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-TX3R7LFEP1';
    gtmScript.async = true;
    head.appendChild(gtmScript);

    const gtmConfigScript = document.createElement('script');
    gtmConfigScript.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-TX3R7LFEP1');
    `;
    head.appendChild(gtmConfigScript);
  }

  document.body.style.overflowY = '';
  document.querySelector(".cookiesCard").style.display = "none";
  document.querySelector(".outerContainerTerms").style.display = "none";
}

function openPolicies() {
  document.querySelector('.outerContainerTerms').style.display = 'flex'; 
  document.body.style.overflowY = 'hidden';
}

if (noPrivacyTracking == 'true') {
  document.getElementById('TOGA').innerHTML = 'Turn On Google Analytics';
  document.getElementById('TOGA-Status').innerHTML = 'Google Analytics: OFF';
  document.querySelector('.disableBtn').style.backgroundColor = '#c7b600';
  document.querySelector('.disableBtn').classList.add('modified');
} 
else if (noPrivacyTracking == 'false') {
  document.getElementById('TOGA').innerHTML = 'Turn Off Google Analytics';
  document.getElementById('TOGA-Status').innerHTML = 'Google Analytics: ON';
  document.querySelector('.disableBtn').style.backgroundColor = '#ce6464';
  document.querySelector('.disableBtn').classList.remove('modified');
}



// Google Analytics
let openedGAPage = false
function googleAnalyticsPage() {
  window.scrollTo(0, 0);
  document.getElementById('privacy-policy').style.display = 'block'; 
  document.getElementById('termsAndConditions').style.display = 'none'; 
  openedGAPage = true
}
function googleAnalyticsPageBack() {
  document.getElementById('privacy-policy').style.display = 'none'; 
  document.getElementById('termsAndConditions').style.display = 'block';
  openedGAPage = false
}

function turnOffGA() {
  if (noPrivacyTracking == 'false') {
    noPrivacyTracking = 'true';
    document.getElementById('TOGA').innerHTML = 'Turn On Google Analytics';
    document.getElementById('TOGA-Status').innerHTML = 'Google Analytics: OFF';
    document.querySelector('.disableBtn').style.backgroundColor = '#c7b600';
    document.querySelector('.disableBtn').classList.add('modified');
  } 
  else if (noPrivacyTracking == 'true') {
    noPrivacyTracking = 'false';
    document.getElementById('TOGA').innerHTML = 'Turn Off Google Analytics';
    document.getElementById('TOGA-Status').innerHTML = 'Google Analytics: ON';
    document.querySelector('.disableBtn').style.backgroundColor = '#ce6464';
    document.querySelector('.disableBtn').classList.remove('modified');
  }
  localStorage.setItem('noTracking', noPrivacyTracking);
}



//////////////////
// What we offer dynamic
//////////////////


let offersDesc = [
  "Experience the comfort of a freshly cleaned home through our exceptional residential cleaning. Our professional team is dedicated to ensuring every corner of your residence is sparkling clean, providing customized solutions to cater to your unique needs.", 
  "Create a work environment that boosts productivity by investing in our outstanding commercial cleaning. We are proficient with different industries and their specific requirements, extending absolute attention to detail to maintain a pristine setting.", 
  "Eliminate dust and debris with our post-construction cleaning services designed for immaculate results. Our specialists employ advanced techniques and equipment to handle any construction mess, leaving your space spotless and ready for occupancy.",
  "Move into an impeccable new home or office with our move-in cleaning package. We provide thorough cleaning processes that sanitize every surface, assuring you a fresh start in your new space while meeting the highest standards of cleanliness.",
  "Ease the stress of moving out by partnering with us for affordable move-out cleaning services. Our team covers all the essential areas, addressing potential problem spots and ensuring every inch of your former property is left in pristine condition.",
  "Ensure optimal air quality and proper airflow within your property by choosing our expert duct cleaning. We adopt industry-leading practices to eradicate dust, allergens, and contaminants from your heating, ventilation, and air conditioning systems.",
  "Let our professional house cleaning crew revitalize the appearance and extend the lifespan of your carpets. Using state-of-the-art technology paired with eco-friendly solutions, we eliminate dirt, stains, odors, and allergens from carpet fibers."
];

const homeOffers = document.querySelectorAll('.homeOffer');
let homeOfferHovering = false;

homeOffers.forEach((offer, index) => {
  offer.addEventListener('mouseover', () => {
    if (!homeOfferHovering) {
      clearTypewriter(offer.querySelector('p'));
      homeOfferHovering = true;
      offer.querySelector('p').style.opacity = 1;
      offer.querySelector('p').style.maxHeight = "300px";
      typeTextOnElement(offer.querySelector('p'), offersDesc[index], 5, true, 0.25);
    }
  });
  offer.addEventListener('mouseleave', () => {
    clearTypewriter(offer.querySelector('p'));
    homeOfferHovering = false;
    offer.querySelector('p').style.opacity = 0;
    offer.querySelector('p').style.maxHeight = "40px";
    setTimeout(function() {
      offer.querySelector('p').style.opacity = 1;
      offer.querySelector('p').innerHTML = `<i class="fa-solid fa-hand-pointer"></i>`;
    }, 1000)
  });
});



/////////////////
// Canvas
/////////////////
let cnv = document.getElementById("particlesHeader");
let ctx = cnv.getContext("2d");
cnv.width = window.innerWidth;
cnv.height = 500;
window.addEventListener('resize', function() {
  cnv.width = window.innerWidth;
  if (window.innerWidth < 500) {
    particlesLimit = 50;
  }
  else {
    particlesLimit = 125;
  }
});
let particles = [];
let particlesLimit = 125;
if (window.innerWidth < 500) {
  particlesLimit = 50;
}

function initParticles() {
  particles.push({
    x: Math.random() * cnv.width,
    y: cnv.height / 2,
    size: Math.random() * 7,
    speed: Math.random() * 7.5 - 1.75,
    xSpeed: Math.random() * 3 - 1.5,
    accelerate: Math.random() * 5 + 2,
    color: `rgba(1, ${182 + Math.random()*25}, 113, ${Math.random() * 0.2 + 0.8})`,
    opacity: Math.random() * 0.6 + 0.4,
    rotateSpeed: Math.random() * 50 - 25,
    rotation: 0,
  });
}

function particlesLoop() {
  ctx.clearRect(0, 0, cnv.width, cnv.height);


  for (let i = 0; i < particles.length; i++) {
    let particle = particles[i];

    ctx.save();
    ctx.translate(particle.x + particle.size / 2, particle.y + particle.size / 2);
    ctx.rotate((particle.rotation * Math.PI) / 180);
    ctx.globalAlpha = particle.opacity;
    ctx.fillStyle = particle.color;
    ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
    ctx.restore();

    particle.rotation += particle.rotateSpeed;

    particle.x += particle.xSpeed;
    let velocity;
    if (particle.speed < 0) {
      velocity = particle.speed - particle.accelerate;
    } else if (particle.speed > 0) {
      velocity = particle.speed + particle.accelerate;
    }
    particle.y += velocity;

    particle.opacity -= 0.01;
    if (particle.opacity < 0) {
      particles.splice(i, 1);
      i--;
    }

    if (particle.accelerate > 0) particle.accelerate /= 1.5;
    if (particle.accelerate < 0.5) particle.accelerate = 0;
  }

  ctx.globalAlpha = 1;
  if (particles.length < particlesLimit) {
    for (let i = 0; i < 5; i++) {
      initParticles();
    }
  }
}

setInterval(particlesLoop, 1000 / 60);


//////////////
// Form submit
//////////////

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


//////////////
// Add captcha dynamically
//////////////

document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    var recaptchaScript = document.createElement('script');
    recaptchaScript.setAttribute('src', 'https://www.google.com/recaptcha/api.js');
    document.head.appendChild(recaptchaScript);

    var recaptchaDiv = document.createElement('div');
    recaptchaDiv.className = 'g-recaptcha';

    recaptchaDiv.setAttribute('data-sitekey', '6Le7gJQpAAAAAIOTBQ4weQTTX7_FrHujDJCs944P');

    var form = document.getElementById('contactForm');

    form.appendChild(recaptchaDiv);
    var submitBtn = document.createElement("input");
    submitBtn.type = "submit";
    submitBtn.id = "submitButton";
    submitBtn.addEventListener('click', onSubmit);
    form.appendChild(submitBtn);
  }, 7000)
});



