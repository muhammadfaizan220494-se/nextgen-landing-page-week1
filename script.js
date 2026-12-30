
/* Hamburger Menu */

const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');

hamburgerBtn.addEventListener('click', function () {
    navLinks.classList.toggle('active');

    const isOpen = navLinks.classList.contains('active');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
});


/* Application Form */

const form = document.getElementById('applicationForm');


/* Name Validation */

function validateName() {
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('nameError');

    if (nameInput.value.trim() === '') {
        nameError.textContent = 'Name is required.';
        nameError.classList.add('show');
        nameInput.classList.add('invalid');
        return false;
    } else {
        nameError.classList.remove('show');
        nameInput.classList.remove('invalid');
        return true;
    }
}


/* Email Validation */

function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        emailError.classList.add('show');
        emailInput.classList.add('invalid');
        return false;
    } else {
        emailError.classList.remove('show');
        emailInput.classList.remove('invalid');
        return true;
    }
}


/* Phone Validation */

function validatePhone() {
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');

    const phonePattern = /^\+?[0-9]{10,13}$/;

    if (!phonePattern.test(phoneInput.value.trim())) {
        phoneError.textContent = 'Enter a valid phone number (10-13 digits).';
        phoneError.classList.add('show');
        phoneInput.classList.add('invalid');
        return false;
    } else {
        phoneError.classList.remove('show');
        phoneInput.classList.remove('invalid');
        return true;
    }
}


/* Domain Validation */

function validateDomain() {
    const domainInput = document.getElementById('domain');
    const domainError = document.getElementById('domainError');

    if (domainInput.value === '') {
        domainError.textContent = 'Please select a domain.';
        domainError.classList.add('show');
        domainInput.classList.add('invalid');
        return false;
    } else {
        domainError.classList.remove('show');
        domainInput.classList.remove('invalid');
        return true;
    }
}


/* University Validation */

function validateUniversity() {
    const universityInput = document.getElementById('university');
    const universityError = document.getElementById('universityError');

    if (universityInput.value.trim() === '') {
        universityError.textContent = 'University name is required.';
        universityError.classList.add('show');
        universityInput.classList.add('invalid');
        return false;
    } else {
        universityError.classList.remove('show');
        universityInput.classList.remove('invalid');
        return true;
    }
}


/* Statement Validation */

function validateStatement() {
    const statementInput = document.getElementById('statement');
    const statementError = document.getElementById('statementError');

    if (statementInput.value.trim().length < 10) {
        statementError.textContent = 'Statement must contain at least 10 characters.';
        statementError.classList.add('show');
        statementInput.classList.add('invalid');
        return false;
    } else {
        statementError.classList.remove('show');
        statementInput.classList.remove('invalid');
        return true;
    }
}


/* Save and Display Submissions */

function renderSubmissions() {
    const list = document.getElementById('submissionsList');

    const submissions =
        JSON.parse(localStorage.getItem('submissions')) || [];

    list.innerHTML = '';

    submissions.forEach(function (sub) {
        const li = document.createElement('li');

        li.textContent =
            `${sub.name} — ${sub.domain} (${sub.university})`;

        list.appendChild(li);
    });
}


/* Form Submission */

form.addEventListener('submit', function (e) {

    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isDomainValid = validateDomain();
    const isUniversityValid = validateUniversity();
    const isStatementValid = validateStatement();

    const isFormValid =
        isNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isDomainValid &&
        isUniversityValid &&
        isStatementValid;

    if (isFormValid) {

        const submission = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            domain: document.getElementById('domain').value,
            university: document.getElementById('university').value.trim(),
            statement: document.getElementById('statement').value.trim()
        };

        const submissions =
            JSON.parse(localStorage.getItem('submissions')) || [];

        submissions.push(submission);

        localStorage.setItem(
            'submissions',
            JSON.stringify(submissions)
        );

        const thankYou = document.getElementById('thankYouMessage');

        thankYou.textContent =
            `Thank you, ${submission.name}! Your application for ${submission.domain} has been received.`;

        thankYou.classList.remove('hidden');

        form.reset();

        renderSubmissions();
    }

});


/* Validate Fields When User Leaves Them */

document.getElementById('name').addEventListener('blur', validateName);
document.getElementById('email').addEventListener('blur', validateEmail);
document.getElementById('phone').addEventListener('blur', validatePhone);
document.getElementById('domain').addEventListener('blur', validateDomain);
document.getElementById('university').addEventListener('blur', validateUniversity);
document.getElementById('statement').addEventListener('blur', validateStatement);


/* Load Previous Submissions */

renderSubmissions();
