<?php
require_once 'db.php';

if ($conn->ping()) {
    echo "Connected successfully to MySQL server.";
} else {
    echo "Connection failed.";
}
?>