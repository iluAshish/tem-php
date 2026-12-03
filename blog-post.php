<?php
$query = $_SERVER['QUERY_STRING'] ?? '';
header('Location: blog-details.php' . ($query !== '' ? '?' . $query : ''), true, 301);
exit;
