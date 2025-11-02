
<?php
// Check if form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $fullName = filter_var($_POST['full_name'], FILTER_SANITIZE_STRING);
    $age = filter_var($_POST['age'], FILTER_VALIDATE_INT);
    $email = filter_var($_POST['email'], FILTER_VALIDATE_EMAIL);
    $password = $_POST['password'];

    // Validate the inputs
    $errors = array();

    if (!$fullName) {
        $errors[] = "Full Name is required and must be a valid string.";
    }
    if (!$age || $age <= 0) {
        $errors[] = "Age must be a positive integer.";
    }
    if (!$email) {
        $errors[] = "Valid Email is required.";
    }
    if (strlen($password) < 6) {
        $errors[] = "Password must be at least 6 characters.";
    }

    // Display the results
    if (empty($errors)) {
        echo "<p>Registration Successful!</p>";
        echo "<p>Full Name: $fullName</p>";
        echo "<p>Age: $age</p>";
        echo "<p>Email: $email</p>";
    } else {
        foreach ($errors as $error) {
            echo "<p>$error</p>";
        }
    }
}
?>

<!-- HTML Form -->
<!DOCTYPE html>
<html>
<head>
    <title>Registration Form</title>
</head>
<body>
    <h2>Registration</h2>
    <form method="post" action="registration.php">
        Full Name: <input type="text" name="full_name"><br>
        Age: <input type="number" name="age"><br>
        Email: <input type="email" name="email"><br>
        Password: <input type="password" name="password"><br>
        <input type="submit" value="Register">
    </form>
</body>
</html>
