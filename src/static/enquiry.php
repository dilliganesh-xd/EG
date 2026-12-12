<?php
/**
 * Empire Gratings — website enquiry handler.
 * Receives all site forms (quote, RFQ, contact, call-back, documents),
 * emails them to the sales inbox with any attached drawings, and returns JSON.
 * Works on standard PHP hosting with mail() enabled (like the current site's enquiry.php).
 * TEST ON THE LIVE HOST before launch.
 */

// ---- Configuration ----
$TO        = 'sales@empiregratings.com';
$CC        = 'info@empiregratings.com';          // set '' to disable
$FROM      = 'website@empiregratings.com';       // must be an address on this domain
$FROM_NAME = 'Empire Gratings Website';
$MAX_BYTES = 10 * 1024 * 1024;                   // total attachment limit
$ALLOWED   = ['pdf', 'dwg', 'dxf', 'jpg', 'jpeg', 'png', 'xls', 'xlsx', 'doc', 'docx'];

date_default_timezone_set('Asia/Kolkata');
ini_set('display_errors', '0');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
$wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

function respond($ok, $error = '') {
    global $wantsJson;
    if ($wantsJson) {
        header('Content-Type: application/json; charset=utf-8');
        http_response_code($ok ? 200 : 400);
        echo json_encode(['ok' => $ok, 'error' => $error]);
    } else {
        header('Location: ' . ($ok ? '/thank-you/' : '/contact/?error=1'), true, 303);
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(false, 'Method not allowed');

// Only accept posts that come from this website's own pages (blocks cross-site form abuse)
$ALLOWED_HOSTS = ['empiregratings.com', 'www.empiregratings.com', 'localhost', '127.0.0.1'];
$src = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($src !== '') {
    $h = strtolower((string)parse_url($src, PHP_URL_HOST));
    if (!in_array($h, $ALLOWED_HOSTS, true)) respond(false, 'Forbidden');
}

// Bot traps — bots get a fake "success" so they learn nothing
if (!empty($_POST['_gotcha'])) respond(true);                       // honeypot field filled
if (isset($_POST['_e']) && is_numeric($_POST['_e']) && (int)$_POST['_e'] < 3) respond(true); // submitted < 3 s after page load
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
if ($ua === '' || preg_match('/(curl|wget|python-requests|httpclient|scrapy|sqlmap|nikto|libwww|go-http|java\/)/i', $ua) && empty($_SERVER['HTTP_ACCEPT_LANGUAGE'])) respond(true);

// Very small rate limit: 1 submission / 20 s per IP
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$lock = sys_get_temp_dir() . '/eg_' . md5($ip);
if (is_file($lock) && (time() - filemtime($lock)) < 20) respond(false, 'Please wait a moment and try again.');
@touch($lock);
// Hourly cap: max 8 submissions per IP per hour
$hourFile = sys_get_temp_dir() . '/eg_h_' . md5($ip . date('YmdH'));
$count = is_file($hourFile) ? (int)@file_get_contents($hourFile) : 0;
if ($count >= 8) respond(false, 'Too many requests. Please call or WhatsApp us.');
@file_put_contents($hourFile, (string)($count + 1), LOCK_EX);

$clean = function ($v, $max = 2000) {
    $v = trim(strip_tags((string)$v));
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    return mb_substr($v, 0, $max);
};
$oneLine = function ($v) use ($clean) { return preg_replace('/[\r\n]+/', ' ', $clean($v, 300)); };

$fields = [
    'form_name' => 'Form', 'form_source' => 'Source', 'name' => 'Name', 'company' => 'Company', 'email' => 'Email',
    'phone' => 'Phone', 'product' => 'Product', 'quantity' => 'Quantity', 'material' => 'Material', 'finish' => 'Finish',
    'surface' => 'Surface', 'industry' => 'Industry', 'load_requirement' => 'Load requirement',
    'delivery_location' => 'Delivery location', 'required_by' => 'Required by', 'message' => 'Message', 'page_url' => 'Page',
];
$data = [];
foreach ($fields as $k => $label) {
    if (isset($_POST[$k]) && $_POST[$k] !== '') $data[$label] = $k === 'message' ? $clean($_POST[$k]) : $oneLine($_POST[$k]);
}

$phone = $data['Phone'] ?? '';
$email = $data['Email'] ?? '';
if ($phone === '' && $email === '') respond(false, 'Please provide a phone number or email.');
if ($phone !== '' && strlen(preg_replace('/\D/', '', $phone)) < 8) respond(false, 'Invalid phone number.');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(false, 'Invalid email address.');

// Spam content: links in the name, or a message stuffed with links / script tags -> silently dropped
$all = implode(' ', $data);
$links = preg_match_all('~(https?://|www\.)~i', ($data['Message'] ?? '') . ' ' . ($data['Company'] ?? ''));
if (preg_match('~(https?://|www\.|<|>)~i', $data['Name'] ?? '') || $links > 2 || preg_match('~<\s*(script|iframe|a\s)~i', $all)) respond(true);

// ---- Attachments ----
// Checks the first bytes of the file so a renamed script/executable can't be sent as "drawing.pdf"
function fileLooksLike($path, $ext) {
    $h = (string)@file_get_contents($path, false, null, 0, 8);
    switch ($ext) {
        case 'pdf': return strncmp($h, '%PDF', 4) === 0;
        case 'png': return strncmp($h, "\x89PNG", 4) === 0;
        case 'jpg': case 'jpeg': return strncmp($h, "\xFF\xD8\xFF", 3) === 0;
        case 'docx': case 'xlsx': return strncmp($h, "PK\x03\x04", 4) === 0;
        case 'doc': case 'xls': return strncmp($h, "\xD0\xCF\x11\xE0", 4) === 0;
        case 'dwg': return strncmp($h, 'AC10', 4) === 0 || strncmp($h, 'AC1.', 3) === 0 || strncmp($h, 'AC', 2) === 0;
        case 'dxf': $t = (string)@file_get_contents($path, false, null, 0, 512); return strpos($t, 'SECTION') !== false || strncmp($h, 'AutoCAD', 7) === 0;
    }
    return false;
}

$attachments = [];
$total = 0;
if (!empty($_FILES['attachments']) && is_array($_FILES['attachments']['name'])) {
    foreach ($_FILES['attachments']['name'] as $i => $name) {
        if ($_FILES['attachments']['error'][$i] !== UPLOAD_ERR_OK) continue;
        if (count($attachments) >= 5) break;                              // at most 5 files
        $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
        if (!in_array($ext, $ALLOWED, true)) continue;
        if (preg_match('/\.(php\d?|phtml|phar|exe|js|sh|bat|cmd|html?|svg)\./i', $name)) continue; // double extensions
        $tmp = $_FILES['attachments']['tmp_name'][$i];
        if (!is_uploaded_file($tmp) || !fileLooksLike($tmp, $ext)) continue;  // content must match the extension
        $size = (int)$_FILES['attachments']['size'][$i];
        $total += $size;
        if ($total > $MAX_BYTES) respond(false, 'Attachments are larger than 10 MB. Please send large drawings by email or WhatsApp.');
        $attachments[] = [
            'name' => preg_replace('/[^A-Za-z0-9._-]/', '_', basename($name)),
            'data' => file_get_contents($_FILES['attachments']['tmp_name'][$i]),
        ];
    }
}

// ---- Compose ----
$formName = $data['Form'] ?? 'enquiry';
$subject = 'Website ' . ($formName === 'callback' ? 'call-back request' : 'enquiry') . (isset($data['Product']) ? ' — ' . $data['Product'] : '') . (isset($data['Name']) ? ' — ' . $data['Name'] : '');
$lines = [];
foreach ($data as $label => $value) $lines[] = str_pad($label . ':', 20) . $value;
$lines[] = str_pad('IP:', 20) . $ip;
$lines[] = str_pad('Received:', 20) . date('d M Y, H:i');
if ($attachments) $lines[] = str_pad('Attachments:', 20) . implode(', ', array_column($attachments, 'name'));
$text = implode("\n", $lines) . "\n";

$boundary = 'eg_' . bin2hex(random_bytes(12));
$headers = [
    'From: ' . $FROM_NAME . ' <' . $FROM . '>',
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
];
if ($CC) $headers[] = 'Cc: ' . $CC;
if ($email !== '') $headers[] = 'Reply-To: "' . str_replace(['"', '<', '>', '\\'], '', $oneLine($data['Name'] ?? '')) . '" <' . $email . '>';

$body  = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n" . $text . "\r\n";
foreach ($attachments as $a) {
    $body .= "--$boundary\r\nContent-Type: application/octet-stream; name=\"{$a['name']}\"\r\n"
           . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$a['name']}\"\r\n\r\n"
           . chunk_split(base64_encode($a['data'])) . "\r\n";
}
$body .= "--$boundary--";

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$sent = @mail($TO, $encodedSubject, $body, implode("\r\n", $headers), '-f' . $FROM);
respond((bool)$sent, $sent ? '' : 'Mail could not be sent.');
