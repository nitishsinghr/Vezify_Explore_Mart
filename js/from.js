//Registration form submission handler

function submitForm(event) {
    event.preventDefault();

    const form = document.getElementById('registrationForm');
    const formData = new FormData(form);
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');

    if(password !== confirmPassword) {
        alert("Passwords do not match!");
        return false;
    }

    // Example: POST data to Spring Boot backend API
    fetch('/api/register', {
        method: 'POST',
        body: JSON.stringify({
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            mobileNumber: formData.get('mobileNumber'),
            email: formData.get('email'),
            address: formData.get('address'),
            password: formData.get('password')
        }),
        headers: {
            'Content-Type': 'application/json'
        }
    }).then(res => res.json())
      .then(data => {
        alert(data.message);
        if(data.success) window.location.href = 'login.html';
    }).catch(err => console.log(err));
}


//Login form submission handler

function closeLogin() {
    window.location.href = "index.html"; // Redirect to home page or close modal
}

function submitLogin(event) {
    event.preventDefault();
    const form = document.getElementById("loginForm");
    const formData = new FormData(form);

    // Example fetch request to Spring Boot backend
    fetch('/api/login', {
        method: 'POST',
        body: JSON.stringify({
            username: formData.get('username'),
            password: formData.get('password')
        }),
        headers: {
            'Content-Type': 'application/json'
        }
    }).then(res => res.json())
      .then(data => {
        if(data.success) {
            alert("Login Successful");
            window.location.href = "user-dashboard.html"; // Redirect after login
        } else {
            alert(data.message);
        }
    }).catch(err => console.log(err));
}
