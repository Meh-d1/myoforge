var messageField = document.getElementById('contact-message');
var charCounter  = document.getElementById('char-counter');

if (messageField && charCounter) {
  messageField.addEventListener('input', function() {
    var length = this.value.length;
    var min    = 20;


    charCounter.textContent = length + ' / ' + min + ' min';


    if (length >= min) {
      charCounter.style.color = '#22c55e';
    } else {
      charCounter.style.color = '#ef4444';
    }
  });
}

var contactForm = document.getElementById('contact-form');

if (contactForm) {


  document.getElementById('contact-name').addEventListener('blur',    validateContactName);
  document.getElementById('contact-email').addEventListener('blur',   validateContactEmail);
  document.getElementById('contact-subject').addEventListener('blur', validateContactSubject);
  document.getElementById('contact-message').addEventListener('blur', validateContactMessage);

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();


    var isValid =
      validateContactName()    &
      validateContactEmail()   &
      validateContactSubject() &
      validateContactMessage();

    if (isValid) {

      saveMessageToStorage();


      showToast();


      contactForm.reset();


      if (charCounter) {
        charCounter.textContent = '0 / 20 min';
        charCounter.style.color = '';
      }
    }
  });
}

function validateContactName() {
  var input = document.getElementById('contact-name');
  var value = input.value.trim();

  if (value.length < 2) {
    showError('error-contact-name', 'Name must be at least 2 characters.');
    setFieldState(input, false);
    return false;
  }
  clearError('error-contact-name');
  setFieldState(input, true);
  return true;
}

function validateContactEmail() {
  var input = document.getElementById('contact-email');
  var value = input.value.trim();
  var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (!valid) {
    showError('error-contact-email', 'Please enter a valid email address.');
    setFieldState(input, false);
    return false;
  }
  clearError('error-contact-email');
  setFieldState(input, true);
  return true;
}

function validateContactSubject() {
  var input = document.getElementById('contact-subject');
  var value = input.value.trim();

  if (value.length < 5) {
    showError('error-contact-subject', 'Subject must be at least 5 characters.');
    setFieldState(input, false);
    return false;
  }
  clearError('error-contact-subject');
  setFieldState(input, true);
  return true;
}

function validateContactMessage() {
  var input = document.getElementById('contact-message');
  var value = input.value.trim();

  if (value.length < 20) {
    showError('error-contact-message', 'Message must be at least 20 characters.');
    setFieldState(input, false);
    return false;
  }
  clearError('error-contact-message');
  setFieldState(input, true);
  return true;
}

function saveMessageToStorage() {



  var existing = localStorage.getItem('contactMessages');
  var messages = existing ? JSON.parse(existing) : [];


  var newMessage = {
    id:        Date.now(),
    name:      document.getElementById('contact-name').value.trim(),
    email:     document.getElementById('contact-email').value.trim(),
    subject:   document.getElementById('contact-subject').value.trim(),
    message:   document.getElementById('contact-message').value.trim(),
    date:      new Date().toLocaleDateString('en-GB'),
    read:      false
  };


  messages.unshift(newMessage);


  localStorage.setItem('contactMessages', JSON.stringify(messages));


  updateMessageBadge();
}

function showToast() {
  var toast = document.getElementById('contact-toast');
  if (!toast) return;

  toast.style.display = 'block';
  toast.style.opacity = '1';


  setTimeout(function() {

    toast.style.transition = 'opacity 0.5s';
    toast.style.opacity    = '0';


    setTimeout(function() {
      toast.style.display = 'none';
      toast.style.opacity = '1';
    }, 500);
  }, 4000);
}

function showError(spanId, message) {
  var span = document.getElementById(spanId);
  if (span) { span.textContent = message; span.style.display = 'block'; }
}

function clearError(spanId) {
  var span = document.getElementById(spanId);
  if (span) { span.textContent = ''; span.style.display = 'none'; }
}

function setFieldState(input, isValid) {
  input.classList.remove('input-valid', 'input-invalid');
  input.classList.add(isValid ? 'input-valid' : 'input-invalid');
}

function updateMessageBadge() {

  var badge = document.getElementById('messages-badge');
  if (!badge) return;
  var messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
  var unread   = messages.filter(function(m) { return !m.read; }).length;
  badge.textContent = unread;
}
