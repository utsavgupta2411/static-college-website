function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;

    // Regular Expressions
    let namePattern = /^[A-Za-z]+$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phonePattern = /^[0-9]{10}$/;

    // Name Validation
    if (name.length < 5) {
        alert("Name must be at least 5 characters long.");
        return false;
    }
    if (!namePattern.test(name)) {
        alert("Name should contain only alphabets.");
        return false;
    }

    // Email Validation
    if (!emailPattern.test(email)) {
        alert("Invalid email format.");
        return false;
    }

    // Phone Validation
    if (!phonePattern.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        return false;
    }

    // Password Validation
    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }

    return true; // All validations passed
}
