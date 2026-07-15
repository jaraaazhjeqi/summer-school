// ============================================
// Login / Register — Form Logic
// ============================================

// --- DOM refs ---
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const formTitle = document.getElementById('formTitle');
const formSubtitle = document.getElementById('formSubtitle');
const switchText = document.getElementById('switchText');
const switchLink = document.getElementById('switchLink');
const loginError = document.getElementById('loginError');
const registerError = document.getElementById('registerError');
const successBox = document.getElementById('successBox');
const successMsg = document.getElementById('successMsg');

let isRegister = false;

// --- Show Register Form ---
function showRegister() {
    isRegister = true;
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
    switchText.classList.add('hidden');
    successBox.classList.add('hidden');
    formTitle.textContent = 'Create Account';
    formSubtitle.textContent = 'Sign up to get started';
    clearErrors();
    clearRegisterFields();
}

// --- Show Login Form ---
function showLogin() {
    isRegister = false;
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    switchText.classList.remove('hidden');
    switchLink.textContent = 'Sign up';
    switchLink.setAttribute('onclick', 'showRegister()');
    switchText.innerHTML = `Don't have an account? <a href="#" id="switchLink" onclick="showRegister()">Sign up</a>`;
    formTitle.textContent = 'Welcome Back';
    formSubtitle.textContent = 'Log in to your account';
    clearErrors();
    clearLoginFields();
}

// --- Clear helpers ---
function clearErrors() {
    loginError.textContent = '';
    registerError.textContent = '';
}

function clearLoginFields() {
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
}

function clearRegisterFields() {
    document.getElementById('regName').value = '';
    document.getElementById('regEmail').value = '';
    document.getElementById('regPassword').value = '';
    document.getElementById('regConfirm').value = '';
}

// --- Login Handler ---
function handleLogin(e) {
    e.preventDefault();
    loginError.textContent = '';

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email) {
        loginError.textContent = 'Please enter your email.';
        return;
    }
    if (password.length < 6) {
        loginError.textContent = 'Password must be at least 6 characters.';
        return;
    }

    // Simulate login (replace with real auth later)
    loginForm.classList.add('hidden');
    switchText.classList.add('hidden');
    successBox.classList.remove('hidden');
    successMsg.textContent = `Logged in as ${email}`;
    formTitle.textContent = 'Welcome!';
    formSubtitle.textContent = 'You are now signed in.';
}

// --- Register Handler ---
function handleRegister(e) {
    e.preventDefault();
    registerError.textContent = '';

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;

    if (name.length < 2) {
        registerError.textContent = 'Name must be at least 2 characters.';
        return;
    }
    if (!email) {
        registerError.textContent = 'Please enter your email.';
        return;
    }
    if (password.length < 6) {
        registerError.textContent = 'Password must be at least 6 characters.';
        return;
    }
    if (password !== confirm) {
        registerError.textContent = 'Passwords do not match.';
        return;
    }

    // Simulate register (replace with real auth later)
    registerForm.classList.add('hidden');
    successBox.classList.remove('hidden');
    successMsg.textContent = `Account created for ${email}`;
    formTitle.textContent = 'Success!';
    formSubtitle.textContent = 'Your account has been created.';
}
