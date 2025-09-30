<?php
header('Content-Type: application/json');
require_once 'db.php';


$username = trim($_POST['username'] ?? '');
$password = $_POST['password'] ?? '';
$age = intval($_POST['age'] ?? 0);
$dob = $_POST['dob'] ?? '';
$contact = trim($_POST['contact'] ?? '');

if (!$username || !$password) {
    echo json_encode(['success' => false, 'message' => 'Username and password are required.']);
    exit;
}


$stmt = $conn->prepare("SELECT id FROM users WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'Username already taken.']);
    $stmt->close();
    exit;
}
$stmt->close();


$hashed_password = password_hash($password, PASSWORD_DEFAULT);


$stmt = $conn->prepare("INSERT INTO users (username, password, age, dob, contact) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("ssiss", $username, $hashed_password, $age, $dob, $contact);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Registration successful. You can now log in.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Registration failed. Please try again.']);
}

$stmt->close();
$conn->close();
?>