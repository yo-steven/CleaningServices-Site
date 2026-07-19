///////////////////
// Reduce navbar size on scroll down


///////////////////
// Improve scroll performance with throttling
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Enhanced navbar functionality
const header = document.querySelector('#header');
const navBar = document.querySelector("#header #navbar");
const navBarList = document.querySelector("#header #navbar ul");
const mobileNavbar = document.querySelector("#header #navbar #mobileNavbar");
let navBarAnimate = false;


// Handle scroll events
const handleScroll = throttle(() => {
  const scrollY = window.scrollY;
  const isMobile = window.innerWidth <= 768;

  if (!isMobile) {
    // Desktop navigation behavior
    if (scrollY > 75 && !navBarAnimate) {
      navBar.classList.add("navBarAnimate");
      navBarAnimate = true;
    } else if (scrollY <= 25 && navBarAnimate) {
      navBar.classList.remove("navBarAnimate");
      navBarAnimate = false;
    }
  } else {
    // Mobile navigation behavior
    const headerHeight = header.offsetHeight;
    navBar.style.position = scrollY >= headerHeight ? "fixed" : "relative";
    header.style.paddingTop = scrollY >= headerHeight ? "64px" : "0px";
  }
}, 100);

document.addEventListener("scroll", handleScroll);

// Enhanced mobile menu toggle
mobileNavbar.addEventListener("click", () => {
  const isExpanded = navBarList.classList.contains("navBarMobileExpand");
  mobileNavbar.classList.toggle("active");

  if (!isExpanded) {
    navBarList.classList.add("navBarMobileExpand");
    navBar.style.height = `${64 + navBarList.scrollHeight}px`;
  } else {
    navBarList.classList.remove("navBarMobileExpand");
    navBar.style.height = "64px";
  }
});

document.addEventListener("scroll", handleScroll);


// Add active state to current page link
const currentPage = window.location.pathname;
const navLinks = document.querySelectorAll("#header #navbar ul li a");
navLinks.forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Handle window resize
window.addEventListener('resize', throttle(() => {
  if (window.innerWidth > 768) {
    navBar.style.height = navBarAnimate ? "45px" : "64px";
    navBarList.style.opacity = "1";
  }
}, 100));


////
// Detect page and correspond with btn color
function setActiveNavButton() {
  const pathname = window.location.pathname;
  const navLinks = document.querySelectorAll("#navbar ul li a");

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === pathname) {
      link.style.background = "var(--secondaryBtns)";
      link.style.color = "var(--black)";

      if (window.innerWidth <= 768) {
        link.style.background = "radial-gradient(circle, #FFEC30 5%, transparent 75%)";
      }
    }
  });
}
// Call setActiveNavButton to set active button style on page load
setActiveNavButton();




///////////////////
// Footer
///////////////////
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const today = new Date();
const dayName = days[today.getDay()];

const tableRows = document.querySelectorAll(".workingHours tr");
if (tableRows) {
  tableRows.forEach((row) => {
    if (row.cells[0].textContent === dayName) {
      row.classList.add("activeDate");
    }
  });
}
//////////////////
// Services box sticky
//////////////////
const services = document.querySelector(".services");
let servicesParent;
if (services) {
  servicesParent = services.parentElement;
  document.addEventListener("scroll", updateServicesPosition);
}
function updateServicesPosition() {
  const services = document.querySelector(".services");
  const parent = services.parentElement;
  const header = document.querySelector("#header");

  // Margin top for the .services element
  const marginTop = 45;

  const headerBottom = header.offsetHeight - marginTop / 2;
  const parentTop = parent.offsetTop;
  const parentHeight = parent.offsetHeight;
  const servicesHeight = services.offsetHeight + marginTop;

  let scrollPastNavbar = window.scrollY + headerBottom - parentTop;
  scrollPastNavbar = Math.max(0, scrollPastNavbar);

  const maxTop = parentHeight - servicesHeight;

  let newTop = Math.min(maxTop, scrollPastNavbar);

  services.style.top = `${newTop}px`;
}


//////////////////
// Mailing List Handler
//////////////////
document.getElementById("submitIcon").addEventListener("click", function () {
  const email = document.querySelector(".newsLetterBox input").value;
  if (email) {
    fetch("/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email: email })
    })
    .then(response => response.json())
    .then(data => {
      if (data.message) {
        window.location.href = 'thankYou.html';
      }
    })
    .catch(error => {
      console.error("Error:", error);
    });
  } else {
    alert("Please enter an email address.");
  }
});


//////////////////
// Review Btn

let reviewGlobalBtn = document.querySelector(".reviewGlobalBtn");

// Typewriter instance variables
let reviewTextTypewriters = [];
let reviewTextRemoveTypewriter;

typewriteText("REVIEW US!", reviewGlobalBtn.querySelector(".reviewText"), 35, 0);


function typewriteText(text, element, speed, deaccelerateSpeed) {
  const textSpan = element;
  textSpan.textContent = "";
  for (let i = 0; i < text.length; i++) {
    const timeout = setTimeout(() => {
      textSpan.textContent += text[i];
    }, (i * speed) + deaccelerateSpeed);
    reviewTextTypewriters.push(timeout);
  }
  if (deaccelerateSpeed > 0) {
    deaccelerateSpeed -= 1;
  }
}



//////////////////
// Chatbot UI
//////////////////
const chatbotToggle = document.querySelector(".chatbotBtn");
const chatbotMobileCloseBtn = document.querySelector(".botCloseBtn");
const chatbotUI = document.querySelector(".chatbot");
// Opening and Closing of Chatbot
chatbotToggle.addEventListener("click", () => {
  chatbotUI.classList.toggle("active");
  if (window.innerWidth <= 490) {
    chatbotToggle.style.display = "none";
  }
});
// Mobile Close Button
chatbotMobileCloseBtn.addEventListener("click", () => {
  chatbotUI.classList.toggle("active");
  if (window.innerWidth <= 490) {
    chatbotToggle.style.display = "flex";
  }
});
// Chatbox Functionality
const chatbox = document.querySelector(".chatbox");
const chatInput = document.querySelector(".chatInput textarea");
const chatSendBtn = document.querySelector(".chatSendBtn");
let userMessage;
// Create Chat Bubble
const createChatMessage = (message, className) => {
  const chatLi = document.createElement("li");
  chatLi.classList.add("chat", className);
  let chatContent = className === "outgoing" ? `<p></p>` : `<i class="fa-solid fa-robot"></i><p></p>`;
  chatLi.innerHTML = chatContent;
  // Avoid User inputting HTML tags
  className === "outgoing" ? chatLi.querySelector("p").textContent = message : typewriteText(message, chatLi.querySelector("p"), 25, 20);

  return chatLi;
};


const chatHandler = async () => {
  userMessage = chatInput.value.trim();
  if (!userMessage) return;
  ////////////////////
  // Create User Message in Chatbox
  chatbox.appendChild(createChatMessage(userMessage, "outgoing"));

  // Clear the input
  chatInput.value = "";

  ////////////////////
  // Send User Message
  let data;
  try {
    const response = await fetch('/webhook', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: userMessage })
    });
    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }
    data = await response.json();
  } catch (error) {
    console.error('Error communicating with webhook:', error);
    data = { response: 'Our chatbot is currently down, please reach us directly.', buttons: [{ title: "Contact Us Directly", payload: "/contact" }]};
  }

  // Display the bot response
  chatbox.appendChild(createChatMessage(data.response, "incoming"));

  // Scroll to bottom of Chatbox on overflow
  chatbox.scrollTo(0, chatbox.scrollHeight);

  // Display buttons if any
  document.querySelector('.chatbot .chatBtns').innerHTML = "";
  if (data.buttons) {
    data.buttons.forEach(button => {
      const buttonElement = document.createElement('button');
      buttonElement.textContent = button.title;
      buttonElement.classList.add("chatBtn")
      buttonElement.onclick = () => window.open(button.payload);
      document.querySelector('.chatbot .chatBtns').appendChild(buttonElement);
    });
  }
};
chatSendBtn.addEventListener("click", chatHandler);




//////////////////
// HTML Reveal
//////////////////
const revealInserts = ["animateUp", "animateLeft", "animateRight", "animateDown", "animate" /*opacity only*/, "typeWrote", "underlined", "customA"]

const phaseInElements = document.querySelectorAll(".phaseInElements");
let revealingNewElement = false;
var targetYLevel = window.innerHeight * 0.8;

function htmlDetection() {
  if (!revealingNewElement) {

    // If scroll is at the bottom, animate all elements to avoid lacking the bottom elements (Like a lever flick yk)
    if (Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight) {
      targetYLevel = window.innerHeight;
    }
    else {
      targetYLevel = window.innerHeight * 0.8;
    }

    for (let i = 0; i < phaseInElements.length; i++) {
      var element = phaseInElements[i];
      var bounding = element.getBoundingClientRect();

      // If in seeking range to appear
      if (bounding.top < targetYLevel && hasntBeenAnimated(element) && !revealingNewElement) {
        revealElements(element);
      } 
        // Out of the seeking range to disappear
      else if (
        bounding.top >= window.innerHeight && hasBeenAnimated(element)) {
        revealInserts.forEach(insert => {
          element.classList.remove(insert);
        })
        if (element.classList.contains("typewriter")) {
          clearTypewriter(element);
        }
      }
    }
  }
}


setInterval(htmlDetection, 1000 / 60);


// Testing if current element has already been elemented by testing for a possible insert
function hasBeenAnimated(element) {
  return revealInserts.some(insert => {
    return element.classList.contains(insert);
  })
}

function hasntBeenAnimated(element) {
  return revealInserts.every(insert => {
    return !element.classList.contains(insert);
  })
}



function revealElements(element) {
  revealingNewElement = true;
  // cooldowns & custom cooldowns
  var cooldown = 0;
  // Cooldown adders
  if (element.hasAttribute('animateCooldown')) {
    cooldown = parseInt(element.getAttribute('animateCooldown'), 10);
  }
  //
  setTimeout(function () {
    revealingNewElement = false;
  }, cooldown);
  if (element.classList.contains("typewriter")) {
    element.classList.add("typeWrote");
    typeTextOnElement(element, element.getAttribute("typeWriterText"), parseInt(element.getAttribute("typeWriterSpeed")), false, 0.25);
  } else if (element.classList.contains("opacityOnly")) {
    element.classList.add("animate");
  } else if (element.classList.contains("rightSide")) {
    element.classList.add("animateRight");
  } else if (element.classList.contains("leftSide")) {
    element.classList.add("animateLeft");
  } else if (element.classList.contains("downSide")) {
    element.classList.add("animateDown");
  } else if (element.classList.contains("underline")) {
    element.classList.add("underlined");
  } else if (element.classList.contains("custom")) {
    element.classList.add("customA");
  } else {
    element.classList.add("animateUp");
  }
}

// TypeWriter
const typewriterLoops = new Map();

function typeTextOnElement(element, text, speed, increasingSpeed, delayAmount) {
  let entireText = "";
  let typewriterCount = 0;
  let underscoring = false;
  let loopSpeed = speed;

  if (increasingSpeed) {
    loopSpeed = speed + (delayAmount * text.length);
  }

  function type() {
    if (loopSpeed > speed) {
      loopSpeed /= 1.1;
      if (loopSpeed <= speed) {
        loopSpeed = speed;
      }
    }
    if (typewriterCount <= text.length) {
      if (typewriterCount % 4 === 0) {
        underscoring = !underscoring;
      }

      if (underscoring && typewriterCount !== text.length) {
        element.innerHTML = text.substring(0, typewriterCount) + "_";
      } else {
        element.innerHTML = text.substring(0, typewriterCount);
      }

      typewriterCount++;
      const timeoutId = setTimeout(type, loopSpeed);
      typewriterLoops.set(element, timeoutId);
    } else {
      // Set the text to the entire text
      element.innerHTML = text;
      typewriterLoops.delete(element);
    }
  }

  type();
}

function clearTypewriter(element) {
  if (typewriterLoops.has(element)) {
    clearTimeout(typewriterLoops.get(element));
    typewriterLoops.delete(element);
  }
}





//////////////////
// HelperLibraries
//////////////////
function getOffsetTop(elem) {
  let offsetTop = 0;
  do {
    if (!isNaN(elem.offsetTop)) {
      offsetTop += elem.offsetTop;
    }
  } while (elem = elem.offsetParent);
  return offsetTop;
}

function measureTextHeight(text, container) {
  const tempElement = document.createElement("p");
  tempElement.style.position = "absolute";
  tempElement.style.visibility = "hidden";
  tempElement.style.whiteSpace = "pre-wrap"; // Ensure wrapping as in real container
  tempElement.style.width = `${container.clientWidth}px`; // Match width for accurate measurement

  tempElement.textContent = text;
  document.body.appendChild(tempElement);

  const height = tempElement.clientHeight;
  document.body.removeChild(tempElement);

  return height;
}