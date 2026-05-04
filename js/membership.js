document.querySelectorAll('.plan-select-btn').forEach(function(button) {


  button.addEventListener('click', function() {


    var planName  = button.dataset.plan;
    var planPrice = button.dataset.price;


    sessionStorage.setItem('selectedPlan',  planName);
    sessionStorage.setItem('selectedPrice', planPrice);


    showMiniCart(planName, planPrice);


    prefillPlanRadio(planName);
  });
});

function showMiniCart(planName, planPrice) {

  var cart = document.getElementById('mini-cart');
  cart.style.display = 'flex';


  document.getElementById('cart-plan-name').textContent  = planName;
  document.getElementById('cart-plan-price').textContent = planPrice;
}

function prefillPlanRadio(planName) {

  var radioId = 'plan-radio-' + planName.toLowerCase();
  var radio   = document.getElementById(radioId);


  if (radio) {
    radio.checked = true;
  }
}

var savedPlan  = sessionStorage.getItem('selectedPlan');
var savedPrice = sessionStorage.getItem('selectedPrice');

if (savedPlan && savedPrice) {
  showMiniCart(savedPlan, savedPrice);
  prefillPlanRadio(savedPlan);
}

var regForm = document.getElementById('registration-form-el');

if (regForm) {


  document.getElementById('full-name').addEventListener('blur', function() {
    validateFullName();
  });
  document.getElementById('email').addEventListener('blur', function() {
    validateEmail();
  });
  document.getElementById('phone').addEventListener('blur', function() {
    validatePhone();
  });
  document.getElementById('dob').addEventListener('blur', function() {
    validateDob();
  });


  regForm.addEventListener('submit', function(event) {
    event.preventDefault();


    var isValid =
      validateFullName() &
      validateEmail()     &
      validatePhone()     &
      validateDob()       &
      validateGender()    &
      validatePlan()      &
      validateTerms();

    if (isValid) {

      document.getElementById('form-success').style.display = 'block';


      sessionStorage.removeItem('selectedPlan');
      sessionStorage.removeItem('selectedPrice');


      document.getElementById('mini-cart').style.display = 'none';


      regForm.reset();
    }
  });
}

function validateFullName() {
  var input = document.getElementById('full-name');
  var value = input.value.trim();


  var isValid = /^[A-Za-zÀ-ÿ\s]{3,}$/.test(value);

  if (!isValid) {
    showError('error-full-name', 'Name must be at least 3 letters (no numbers or symbols).');
    setFieldState(input, false);
    return false;
  } else {
    clearError('error-full-name');
    setFieldState(input, true);
    return true;
  }
}

function validateEmail() {
  var input = document.getElementById('email');
  var value = input.value.trim();


  var isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (!isValid) {
    showError('error-email', 'Please enter a valid email address.');
    setFieldState(input, false);
    return false;
  } else {
    clearError('error-email');
    setFieldState(input, true);
    return true;
  }
}

function validatePhone() {
  var input = document.getElementById('phone');

  var digits = input.value.replace(/\D/g, '');


  var isValid = digits.length >= 8 && digits.length <= 15;

  if (!isValid) {
    showError('error-phone', 'Phone number must have 8 to 15 digits.');
    setFieldState(input, false);
    return false;
  } else {
    clearError('error-phone');
    setFieldState(input, true);
    return true;
  }
}

function validateDob() {
  var input = document.getElementById('dob');
  var value = input.value;

  if (!value) {
    showError('error-dob', 'Date of birth is required.');
    setFieldState(input, false);
    return false;
  }


  var today    = new Date();
  var birthDate = new Date(value);


  var age = today.getFullYear() - birthDate.getFullYear();
  var monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  if (age < 16) {
    showError('error-dob', 'You must be at least 16 years old to register.');
    setFieldState(input, false);
    return false;
  } else {
    clearError('error-dob');
    setFieldState(input, true);
    return true;
  }
}

function validateGender() {
  var selected = document.querySelector('input[name="gender"]:checked');
  if (!selected) {
    showError('error-gender', 'Please select your gender.');
    return false;
  }
  clearError('error-gender');
  return true;
}

function validatePlan() {

  var selected = document.querySelector('input[name="plan"]:checked');

  if (!selected) {
    showError('error-plan', 'Please select a membership plan.');
    return false;
  } else {
    clearError('error-plan');
    return true;
  }
}

function validateTerms() {
  var checkbox = document.getElementById('terms');

  if (!checkbox.checked) {
    showError('error-terms', 'You must accept the Terms & Conditions to continue.');
    return false;
  } else {
    clearError('error-terms');
    return true;
  }
}

function showError(spanId, message) {
  var span = document.getElementById(spanId);
  if (span) {
    span.textContent = message;
    span.style.display = 'block';
  }
}

function clearError(spanId) {
  var span = document.getElementById(spanId);
  if (span) {
    span.textContent = '';
    span.style.display = 'none';
  }
}

function setFieldState(input, isValid) {
  input.classList.remove('input-valid', 'input-invalid');
  input.classList.add(isValid ? 'input-valid' : 'input-invalid');

}
