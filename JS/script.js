const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const login = document.querySelector('#login');
const iconClose = document.querySelector('.icon-close');

registerLink.addEventListener('click', ()=> {
    wrapper.classList.add('active');
});

loginLink.addEventListener('click', ()=> {
    wrapper.classList.remove('active');
});

login.addEventListener('click', ()=> {
    wrapper.classList.add('active-popup');
});

iconClose.addEventListener('click', ()=> {
    wrapper.classList.remove('active-popup');
});




const submitError = document.getElementById('submit-error');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');

function validateEmail(){
    let email = document.getElementById('contact-email').value;

    if(email.length === 0){
        emailError.innerHTML = "Email is required";
        return false;
    }
    if(!email.match(/^[A-Za-z\._\[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)){
        emailError.innerHTML = 'Email Invalid';
        return false;
    }

    emailError.innerHTML = ` <i class="fas fa-check-circle" id="check-icon"></i> `;
    return true;
}

function validatePassword(){
    let password = document.getElementById('contact-password').value;

    if(password.length === 0){
        passwordError.innerHTML = "Password is required";
        return false;
    }
    if(password.length < 6){
        passwordError.innerHTML = "Password must not be less than 6 characters";
        return false;
    }

    passwordError.innerHTML = ` <i class="fas fa-check-circle" id="check-icon"></i> `;
    return true;
}


function validateForm(){
    if(!validateEmail() || !validatePassword()){
        submitError.style.display = 'block';
        submitError.innerHTML = 'Please fix error to submit';
        setTimeout(function(){
            submitError.style.display = 'none';
        }, 3000);
        validateEmail();
        validatePassword();
        return false;
    }
}



const nameError = document.getElementById('name-error');
const emailError2 = document.getElementById('email-error2');
const passwordError2 = document.getElementById('password-error2');
const agreeTermsError = document.getElementById('agreeTerms-error');
const submitError2 = document.getElementById('submit-error2');

function validateName(){
    let name = document.getElementById('contact-name').value;

    if(name.length === 0){
        nameError.innerHTML = "username is required";
        return false;
    }
    if(!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)){
        nameError.innerHTML = 'Write full name';
        return false;
    }

    nameError.innerHTML = ` <i class="fas fa-check-circle" id="check-icon"></i> `;
    return true;
}


function validateEmail2(){
    let email2 = document.getElementById('contact-email2').value;

    if(email2.length === 0){
        emailError2.innerHTML = "Email is required";
        return false;
    }
    if(!email2.match(/^[A-Za-z\._\[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)){
        emailError2.innerHTML = 'Email Invalid';
        return false;
    }

    emailError2.innerHTML = ` <i class="fas fa-check-circle" id="check-icon"></i> `;
    return true;
}

function validatePassword2(){
    let password2 = document.getElementById('contact-password2').value;

    if(password2.length === 0){
        passwordError2.innerHTML = "Password is required";
        return false;
    }
    if(password2.length < 6){
        passwordError2.innerHTML = "Password must not be less than 6 characters";
        return false;
    }

    passwordError2.innerHTML = ` <i class="fas fa-check-circle"  id="check-icon"></i> `;
    return true;
}

function validateChecked(){
    let checkbox = document.getElementById('checkbox');

    if(!checkbox.checked){
        agreeTermsError.innerHTML = "Please agree to the terms & conditions";
        return false;
    }
    agreeTermsError.innerHTML = "";
    return true;
}


function validateForm2(){
    console.log(submitError2);
    if(!validateName() || !validateEmail2() || !validatePassword2() || !validateChecked()){
        submitError2.style.display = 'block';
        submitError2.innerHTML = 'Please fix error to submit';
        setTimeout(function(){
            submitError2.style.display = 'none';
        }, 3000);
        validateName(); 
        validateEmail2(); 
        validatePassword2();
        validateChecked()
        return false;
    }
}