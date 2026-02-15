function validateForm() {

    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let address = document.getElementById("address").value.trim();
    let message = document.getElementById("message").value.trim();

    let error = document.getElementById("error");

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let mobilePattern = /^[0-9]{10}$/;

    if (fullname === "" || email === "" || mobile === "" ||
        address === "" || message === "") {

        error.innerHTML = "All fields are required!";
        error.style.color = "red";
        return false;
    }

    if (!email.match(emailPattern)) {
        error.innerHTML = "Enter valid email!";
        return false;
    }

    if (!mobile.match(mobilePattern)) {
        error.innerHTML = "Enter valid 10 digit mobile!";
        return false;
    }

    error.style.color = "lightgreen";
    error.innerHTML = "Form submitted successfully!";
    return false; // keep background & form visible
}
