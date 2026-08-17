/* =====================================================
   GET ELEMENTS FROM HTML
   ===================================================== */

// Get the form
const form = document.getElementById("registrationForm");

// Get passport elements
const passport = document.getElementById("passport");
const passportPreview = document.getElementById("passportPreview");
const passportPlaceholder = document.getElementById("passportPlaceholder");

// Get success message
const successMessage = document.getElementById("successMessage");


/* =====================================================
   PASSPORT IMAGE PREVIEW
   ===================================================== */

// This event runs whenever the user selects a file
passport.addEventListener("change", function () {

    // Get the selected file
    const file = passport.files[0];

    // If no file was selected
    if (!file) {
        return;
    }

    // Check if the selected file is an image
    if (!file.type.startsWith("image/")) {

        showError(
            "passport",
            "Please select a valid image."
        );

        passport.value = "";

        return;
    }


    // File size validation
    // 2 MB = 2 * 1024 * 1024 bytes
    if (file.size > 2 * 1024 * 1024) {

        showError(
            "passport",
            "Image must not be more than 2MB."
        );

        passport.value = "";

        return;
    }


    // FileReader allows us to display the image
    const reader = new FileReader();


    reader.onload = function (event) {

        // Put the image inside the img element
        passportPreview.src = event.target.result;

        // Display the image
        passportPreview.style.display = "block";

        // Hide the placeholder
        passportPlaceholder.style.display = "none";

    };


    // Read the selected image
    reader.readAsDataURL(file);

});


/* =====================================================
   SHOW / HIDE PASSWORD
   ===================================================== */

function togglePassword(inputId, button) {

    // Find the password input
    const input = document.getElementById(inputId);


    // Check the current input type
    if (input.type === "password") {

        // Change password to normal text
        input.type = "text";

        button.textContent = "🙈";

    } else {

        // Change text back to password
        input.type = "password";

        button.textContent = "👁️";

    }

}


/* =====================================================
   ERROR FUNCTION
   ===================================================== */

function showError(inputId, message) {

    // Find the input
    const input = document.getElementById(inputId);

    // Find its error message
    const error = document.getElementById(inputId + "Error");


    // Add red border
    if (input) {
        input.classList.add("input-error");
    }


    // Display error message
    if (error) {
        error.textContent = message;
    }

}


/* =====================================================
   CLEAR ERROR
   ===================================================== */

function clearError(inputId) {

    const input = document.getElementById(inputId);

    const error = document.getElementById(inputId + "Error");


    if (input) {
        input.classList.remove("input-error");
    }


    if (error) {
        error.textContent = "";
    }

}


/* =====================================================
   EMAIL VALIDATION
   ===================================================== */

function isValidEmail(email) {

    /*
       This pattern checks whether the email
       has a basic valid structure.

       Example:
       student@gmail.com
    */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}


/* =====================================================
   FORM SUBMISSION
   ===================================================== */

form.addEventListener("submit", function (event) {

    // Prevent the browser from submitting the form
    event.preventDefault();


    // Assume the form is valid initially
    let isValid = true;


    /* =================================================
       GET FORM VALUES
       ================================================= */

    const firstName =
        document.getElementById("firstName").value.trim();

    const lastName =
        document.getElementById("lastName").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const dob =
        document.getElementById("dob").value;

    const gender =
        document.getElementById("gender").value;

    const state =
        document.getElementById("state").value;

    const education =
        document.getElementById("education").value;

    const address =
        document.getElementById("address").value.trim();

    const password =
        document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const terms =
        document.getElementById("terms").checked;


    /* =================================================
       CLEAR OLD ERRORS
       ================================================= */

    clearError("firstName");
    clearError("lastName");
    clearError("email");
    clearError("phone");
    clearError("dob");
    clearError("gender");
    clearError("state");
    clearError("education");
    clearError("address");
    clearError("password");
    clearError("confirmPassword");
    clearError("passport");
    clearError("terms");


    /* =================================================
       FIRST NAME VALIDATION
       ================================================= */

    if (firstName === "") {

        showError(
            "firstName",
            "First name is required."
        );

        isValid = false;

    }


    /* =================================================
       LAST NAME VALIDATION
       ================================================= */

    if (lastName === "") {

        showError(
            "lastName",
            "Last name is required."
        );

        isValid = false;

    }


    /* =================================================
       EMAIL VALIDATION
       ================================================= */

    if (email === "") {

        showError(
            "email",
            "Email address is required."
        );

        isValid = false;

    }

    else if (!isValidEmail(email)) {

        showError(
            "email",
            "Please enter a valid email address."
        );

        isValid = false;

    }


    /* =================================================
       PHONE VALIDATION
       ================================================= */

    if (phone === "") {

        showError(
            "phone",
            "Phone number is required."
        );

        isValid = false;

    }

    else if (!/^[0-9]{11}$/.test(phone)) {

        /*
           Nigerian phone number example:

           08012345678

           Exactly 11 digits.
        */

        showError(
            "phone",
            "Phone number must contain 11 digits."
        );

        isValid = false;

    }


    /* =================================================
       DATE OF BIRTH
       ================================================= */

    if (dob === "") {

        showError(
            "dob",
            "Please select your date of birth."
        );

        isValid = false;

    }


    /* =================================================
       GENDER
       ================================================= */

    if (gender === "") {

        showError(
            "gender",
            "Please select your gender."
        );

        isValid = false;

    }


    /* =================================================
       STATE
       ================================================= */

    if (state === "") {

        showError(
            "state",
            "Please select your state."
        );

        isValid = false;

    }


    /* =================================================
       EDUCATION
       ================================================= */

    if (education === "") {

        showError(
            "education",
            "Please select your education level."
        );

        isValid = false;

    }


    /* =================================================
       ADDRESS
       ================================================= */

    if (address === "") {

        showError(
            "address",
            "Address is required."
        );

        isValid = false;

    }

    else if (address.length < 10) {

        showError(
            "address",
            "Please enter a more complete address."
        );

        isValid = false;

    }


    /* =================================================
       PASSWORD
       ================================================= */

    if (password === "") {

        showError(
            "password",
            "Password is required."
        );

        isValid = false;

    }

    else if (password.length < 8) {

        showError(
            "password",
            "Password must be at least 8 characters."
        );

        isValid = false;

    }


    /* =================================================
       CONFIRM PASSWORD
       ================================================= */

    if (confirmPassword === "") {

        showError(
            "confirmPassword",
            "Please confirm your password."
        );

        isValid = false;

    }

    else if (password !== confirmPassword) {

        showError(
            "confirmPassword",
            "Passwords do not match."
        );

        isValid = false;

    }


    /* =================================================
       PASSPORT VALIDATION
       ================================================= */

    if (passport.files.length === 0) {

        showError(
            "passport",
            "Please upload your passport photograph."
        );

        isValid = false;

    }


    /* =================================================
       TERMS VALIDATION
       ================================================= */

    if (!terms) {

        showError(
            "terms",
            "You must agree to the terms."
        );

        isValid = false;

    }


    /* =================================================
       FINAL RESULT
       ================================================= */

    if (isValid) {

        // Display success message
        successMessage.style.display = "block";


        /*
           In a real application, this is where
           the form data would normally be sent
           to a backend server.

           Example:

           fetch("/register", {
               method: "POST",
               body: formData
           });
        */


        // Display message in browser console
        console.log("Registration successful!");

        console.log({
            firstName,
            lastName,
            email,
            phone,
            dob,
            gender,
            state,
            education,
            address
        });


        // Reset the form
        form.reset();


        // Reset passport preview
        passportPreview.style.display = "none";

        passportPlaceholder.style.display = "block";


        // Hide success message after 5 seconds
        setTimeout(function () {

            successMessage.style.display = "none";

        }, 5000);

    }

});