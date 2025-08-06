<?php
header("Content-Type: application/json");

$db = new SQLite3("gdb.db");

$sonuc = $db->query("SELECT * FROM urunler");

$urunler = [];

while ($row = $sonuc->fetchArray(SQLITE3_ASSOC)) {
    $urunler[] = $row;
}

echo json_encode($urunler);



?>