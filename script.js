const newUserBtn = document.getElementById('newUserBtn');
const form = document.getElementById('registrationForm');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');
const message = document.getElementById('message');

newUserBtn.addEventListener('click', () => {
  form.style.display = 'block';
  message.textContent = '';
});

saveBtn.addEventListener('click', () => {
  const name = document.getElementById('name').value;
  const contact = document.getElementById('contact').value;
  const address = document.getElementById('address').value;

  if (name && contact && address) {
    // In real apps, send data to backend here
    message.textContent = `User saved: ${name}, ${contact}, ${address}`;
    message.style.color = 'green';
    form.style.display = 'none';
  } else {
    message.textContent = 'Please fill all fields before saving.';
    message.style.color = 'red';
  }
});

cancelBtn.addEventListener('click', () => {
  form.style.display = 'none';
  message.textContent = 'Cancel success. Returning to previous page...';
  message.style.color = 'green';
  setTimeout(() => {
    message.textContent = '';
  }, 2000);
});
