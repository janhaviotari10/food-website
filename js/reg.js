const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const cpassword = document.getElementById('cpassword');
let redirect=document.getElementById('redi');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    validate();
})

const successMsg = (usernameval, passwordval, emailval) => {
    let formcon = document.getElementsByClassName('form-control');
    var count = formcon.length - 1;
    for (var i = 0; i < formcon.length; i++) {
        if (formcon[i].className == "form-control success") {
            var sRate = 0 + i;
            console.log(sRate);
            console.log(count);
            if (sRate == count) {
                localStorage.clear();
                swal("Welcome! " + usernameval, "Registration Successful", "success");

                localStorage.setItem("user", usernameval);
                localStorage.setItem("pass", passwordval);
                localStorage.setItem("email", emailval);
                let redi = `<meta http-equiv = "refresh" content = "2; url = login.html" />`;
                redirect.innerHTML= redi;
            }
        } else {
            return false;
        }
    }
}

// more email validate before initallization
const isEmail = (emailval) => {
    var atsymbol = emailval.indexOf('@');
    if (atsymbol < 1) return false;
    var dot = emailval.lastIndexOf('.');
    if (dot <= atsymbol + 2) return false;
    if (dot == emailval.length - 1) return false;
    return true;
}

//define the validate function
const validate = () => {
    const usernameval = username.value.trim();
    const emailval = email.value.trim();
    const phoneval = phone.value.trim();
    const passwordval = password.value.trim();
    const cpasswordval = cpassword.value.trim();

    //validate username
    if (usernameval == "") {
        setErrorMsg(username, 'username cannot be blank');
    } else if (usernameval.length <= 2) {
        setErrorMsg(username, 'username min 3 char');
    } else {
        setSuccessMsg(username);
    }

    //validate email
    if (emailval == "") {
        setErrorMsg(email, 'email cannot be blank');
    } else if (!isEmail(emailval)) {
        setErrorMsg(email, 'Not valid Email');
    } else {
        setSuccessMsg(email);
    }

    //validate phone
    if (phoneval == "") {
        setErrorMsg(phone, 'Mobile No. cannot be blank');
    } else if (phoneval.length != 10) {
        setErrorMsg(phone, 'Not valid Mobile no.');
    } else {
        setSuccessMsg(phone);
    }

    //validate Password
    if (passwordval == "") {
        setErrorMsg(password, 'password cannot be blank');
    } else if (passwordval.length <= 5) {
        setErrorMsg(password, 'Minimum 6 character');
    } else {
        setSuccessMsg(password);
    }

    //validate cPassword
    if (cpasswordval == "") {
        setErrorMsg(cpassword, 'confirm password cannot be blank');
    } else if (cpasswordval != passwordval) {
        setErrorMsg(cpassword, 'Confirm password not matching');
    } else {
        setSuccessMsg(cpassword);
    }
    successMsg(usernameval, passwordval, emailval);

}
function setSuccessMsg(input) {
    const formControl = input.parentElement;
    formControl.className = "form-control success";

}
function setErrorMsg(input, errormsgs) {
    const formControl = input.parentElement;
    const small = formControl.querySelector('small');
    formControl.className = "form-control error";
    small.innerText = errormsgs;
}