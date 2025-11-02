
function storeUserData(username, email, password, role, profilePicture) {
    const userData = {
        username,
        email,
        password: hashPassword(password),  
        role,
        profilePicture
    };
    localStorage.setItem(username, JSON.stringify(userData));
}

function hashPassword(password) {
    return btoa(password); 
}

function registerUser() {
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const fileUpload = document.getElementById('fileUpload').files[0];
    const role = document.getElementById('role').value;

    if (!fileUpload) {
        alert("Please upload a profile picture.");
        return;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
        alert("Password must be at least 8 characters long, include an uppercase letter, a number, and a special character.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
        const profilePicture = event.target.result;
        storeUserData(username, email, password, role, profilePicture);
        alert("Registration successful!");
        document.getElementById('registrationForm').reset();
    };
    reader.readAsDataURL(fileUpload);
}

function loginUser() {
    const loginUsername = document.getElementById('loginUsername').value.trim();
    const loginPassword = document.getElementById('loginPassword').value;

    const storedUserData = JSON.parse(localStorage.getItem(loginUsername));

    if (storedUserData) {
        if (storedUserData.password === hashPassword(loginPassword)) {
            alert(`Login successful! Welcome ${storedUserData.role} ${loginUsername}`);
        } else {
            alert("Incorrect password.");
        }
    } else {
        alert("User not found.");
    }
}
