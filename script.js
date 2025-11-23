document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const patientBtn = document.getElementById('patientBtn');
  const donorBtn   = document.getElementById('donorBtn');
  const exchangeBtn = document.getElementById ('exchangeBtn')
  const roleStatus = document.querySelector('.role-id');
  const emailInput = document.getElementById('email');
  const pwdInput   = document.getElementById('password');
  const confirmPwdInput = document.getElementById('confirmpassword')
  const pwdToggle  = document.getElementById('password-img');
  const confirmPwdToggle = document.getElementById('confirmpassword-img');
  const confirmPwd = document.getElementById('confirmpassword');
  const form       = document.querySelector('.login-form');

  // Role toggle
  patientBtn.addEventListener('click', () => {
    patientBtn.classList.add('active');
    donorBtn.classList.remove('active');
    exchangeBtn.classList.remove('active');
    roleStatus.textContent = 'I am Patient';
  });

  donorBtn.addEventListener('click', () => {
    donorBtn.classList.add('active');
    patientBtn.classList.remove('active');
    exchangeBtn.classList.remove('active');
    roleStatus.textContent = 'I am Donor';
  });

    exchangeBtn.addEventListener('click', () => {
    donorBtn.classList.remove('active');
    patientBtn.classList.remove('active');
    exchangeBtn.classList.add('active');
    roleStatus.textContent = 'I am blood Exchange Member';
  });

  // Password visibility toggle
  pwdToggle.addEventListener('click', () => {
    const isPwd = pwdInput.type === 'password';
    pwdInput.type = isPwd ? 'text' : 'password';
    pwdToggle.src = isPwd
      ? 'img/lock-open-solid.svg'
      : 'img/lock-solid.svg';
  });
//confirm password visiabilityn toggle
  confirmPwdToggle.addEventListener('click', () => {
    const iscPwd = confirmPwdInput.type === 'password';
    confirmPwdInput.type = iscPwd ? 'text' : 'password';
    confirmPwdToggle.src = iscPwd
      ? 'img/lock-open-solid-1.svg'
      : 'img/lock-solid.svg';
  });
  // Form submission
 form.addEventListener('submit', (e) => {
  e.preventDefault();

  const role = patientBtn.classList.contains('active')
    ? 'Patient'
    : donorBtn.classList.contains('active')
    ? 'Donor'
    : 'Exchange Member';

    const email    = emailInput.value.trim();
    const password = pwdInput.value;
    const confirmPassword =confirmPwd.value;

      if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }

    console.log(`Role: ${role}`);
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    // → send to your auth endpoint here
  });
});


        
