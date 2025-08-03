// Get elements for form switching
const switchBtn = document.getElementById('switchBtn');
const signUpForm = document.getElementById('signupForm');
const signInForm = document.getElementById('signinForm');

// Toggle between Sign Up and Sign In
switchBtn.addEventListener('click', () => {
  signUpForm.classList.toggle('active');
  signUpForm.classList.toggle('hidden');
  signInForm.classList.toggle('active');
  signInForm.classList.toggle('hidden');
});


const gridItem1 = document.getElementById('gridItem1');
const gridItem2 = document.getElementById('gridItem2');
const gridItem3 = document.getElementById('gridItem3');
const popupModal = document.getElementById('popupModal');
const closePopupBtn = document.getElementById('closePopupBtn');

gridItem1.addEventListener('click', showPopup);
gridItem2.addEventListener('click', showPopup);
gridItem3.addEventListener('click', showPopup);

// Show popup
function showPopup() {
  popupModal.style.display = 'block';
}

// Close popup
closePopupBtn.addEventListener('click', () => {
  popupModal.style.display = 'none';
});

// Show popup on signup submit
const signupFormElement = document.getElementById('signupFormElement');
signupFormElement.addEventListener('submit', function (e) {
  e.preventDefault(); // prevent form reload
  popupModal.style.display = 'block'; // show popup
});
