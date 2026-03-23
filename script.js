// script.js

// --- 1. Firebase Configuration and Initialization ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyC_mGXni52fAPQpfElpgli6nCcZOnlo9ls",
    authDomain: "cohortcollab-auth.firebaseapp.com",
    projectId: "cohortcollab-auth",
    storageBucket: "cohortcollab-auth.firebasestorage.app",
    messagingSenderId: "633833462927",
    appId: "1:633833462927:web:54ce06eeeab97cfff4a4fa",
    measurementId: "G-PKXVNE5EZS"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// --- 2. DOM Element References ---
const mainHeading = document.getElementById('main-heading');
const nameGroup = document.getElementById('name-group');
const confirmPasswordGroup = document.getElementById('confirm-password-group');
const submitButton = document.getElementById('submit-button');
const toggleButton = document.getElementById('toggle-button');
const toggleText = document.getElementById('toggle-text');
const authForm = document.getElementById('auth-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const nameInput = document.getElementById('name');
const errorMessage = document.getElementById('error-message');

let authMode = 'signup';

// --- 3. UI Toggling Function ---
function toggleAuthMode() {
    if (authMode === 'signup') {
        authMode = 'signin';
        mainHeading.innerHTML = 'Welcome Back to <strong>CohortCollab</strong>';
        submitButton.innerHTML = '🔑 Sign In';
        toggleText.textContent = "Don't have an account?";
        toggleButton.textContent = "Sign Up";
        nameGroup.style.display = 'none'; 
        confirmPasswordGroup.style.display = 'none'; 
    } else {
        authMode = 'signup';
        mainHeading.innerHTML = 'Welcome to <strong>CohortCollab</strong>';
        submitButton.innerHTML = '⭐ Sign Up';
        toggleText.textContent = "Already have an account?";
        toggleButton.textContent = "Sign In";
        nameGroup.style.display = 'block'; 
        confirmPasswordGroup.style.display = 'block'; 
    }
    errorMessage.textContent = '';
    authForm.reset(); 
}

toggleButton.addEventListener('click', toggleAuthMode);

// --- 4. Sign In Function ---
async function handleSignIn(email, password) {
    if (!email || !password) {
        errorMessage.textContent = 'Error: Email and password are required.';
        return;
    }
    
    try {
        await signInWithEmailAndPassword(auth, email, password);
        // SUCCESS! Redirect to the dashboard page
        window.location.href = 'homepage.html'; 
    } catch (error) {
        let errorMsg = "Login failed. Please check your credentials.";
        if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
            errorMsg = 'Invalid email or password.';
        }
        console.error('Firebase Sign-in Error:', error.code, error.message);
        errorMessage.textContent = 'Sign In Failed: ' + errorMsg;
    }
}

// --- 5. Sign Up Function with Backend Welcome Email ---
async function handleSignup(email, password, name) {
    if (!name) {
        errorMessage.textContent = "Name is required for signup.";
        return;
    }

    try {
        // Create Firebase account
        await createUserWithEmailAndPassword(auth, email, password);

        // Send welcome email via backend
        await fetch("http://localhost:3000/signup-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, name })
        });

        alert("Signed up successfully! Welcome email sent.");
        // Redirect to dashboard
        window.location.href = 'homepage.html'; 
    } catch (error) {
        console.error('Firebase Sign-up Error:', error.code, error.message);
        let errorMsg = error.message;
        if (error.code === 'auth/email-already-in-use') {
            errorMsg = 'This email address is already in use.';
        }
        errorMessage.textContent = 'Sign Up Failed: ' + errorMsg;
    }
}

// --- 6. Form Submit Handler ---
authForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Stop page reload

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const name = nameInput.value.trim();
    const confirmPassword = confirmPasswordInput.value;

    errorMessage.textContent = ''; 

    if (authMode === 'signin') {
        handleSignIn(email, password);
        return; 
    }

    // --- Sign Up Validations ---
    if (!email || !password || !name) {
        errorMessage.textContent = 'All fields are required.';
        return;
    }

    if (password !== confirmPassword) {
        errorMessage.textContent = 'Passwords do not match!';
        return;
    }

    if (password.length < 6) {
        errorMessage.textContent = 'Password must be at least 6 characters.';
        return;
    }

    // ✅ Call signup function
    await handleSignup(email, password, name);
});
