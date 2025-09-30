<?php
header('Content-Type: application/json');

$host = 'localhost';
$db = 'userdb';
$user = 'root';  
$pass = '';      

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit;
}

$username = $_POST['username'] ?? '';
$action = $_POST['action'] ?? '';

if (!$username) {
    echo json_encode(['success' => false, 'message' => 'Username is required']);
    exit;
}

if ($action === 'get') {
    $stmt = $conn->prepare("SELECT age, dob, contact FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->store_result();
    if ($stmt->num_rows === 0) {
        echo json_encode(['success' => false, 'message' => 'User  not found']);
        $stmt->close();
        $conn->close();
        exit;
    }
    $stmt->bind_result($age, $dob, $contact);
    $stmt->fetch();
    echo json_encode(['success' => true, 'data' => ['age' => $age, 'dob' => $dob, 'contact' => $contact]]);
    $stmt->close();
} elseif ($action === 'update') {
    $age = $_POST['age'] ?? null;
    $dob = $_POST['dob'] ?? null;
    $contact = $_POST['contact'] ?? '';

    if ($age === '') $age = null;
    if ($dob === '') $dob = null;

    $stmt = $conn->prepare("UPDATE users SET age = ?, dob = ?, contact = ? WHERE username = ?");
    $stmt->bind_param("isss", $age, $dob, $contact, $username);
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Profile updated successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to update profile']);
    }
    $stmt->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

$conn->close();
?>