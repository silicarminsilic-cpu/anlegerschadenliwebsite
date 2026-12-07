<?php
/**
 * Anlegerschaden – Formular-Versand per E-Mail (kein Datenbank-Backend).
 * Nimmt JSON per POST entgegen, sendet die Anfrage an das Postfach des Betreibers
 * und schickt (wo nötig) dem Absender einen Bestätigungslink (Double-Opt-in).
 * Es werden keine Anfragen auf dem Server gespeichert.
 */
declare(strict_types=1);
mb_internal_encoding('UTF-8');

const TO      = 'soforthilfe@anlegerschaden.li';
const FROM    = 'soforthilfe@anlegerschaden.li';
const SITE    = 'https://anlegerschaden.li';
const NAME    = 'Anlegerschaden';
const CONSENT_VERSION = '2026-12-07';
const MIN_SECONDS = 3;        // schneller abgesendete Formulare gelten als Bot
const RATE_MAX    = 8;        // Anfragen je IP und Stunde
const CONFIRM_TTL = 14 * 86400;

function out(int $code, array $data): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}
function secret(): string {
    $f = __DIR__ . '/.secret.php';
    if (is_file($f)) { $s = include $f; if (is_string($s) && strlen($s) >= 32) return $s; }
    $s = bin2hex(random_bytes(32));
    @file_put_contents($f, "<?php\nreturn '" . $s . "';\n", LOCK_EX);
    @chmod($f, 0600);
    return $s;
}
function b64u(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
function unb64u(string $s): string { return (string)base64_decode(strtr($s, '-_', '+/')); }
function clean($v, int $max = 4000): string {
    if (is_array($v)) { $v = implode(', ', array_map(fn($x) => clean($x, 300), $v)); }
    $v = (string)$v;
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    return trim(mb_substr($v, 0, $max));
}
function valid_email(string $e): bool {
    return strlen($e) <= 190 && (bool)filter_var($e, FILTER_VALIDATE_EMAIL) && !preg_match('/[\r\n]/', $e);
}
function send_mail(string $to, string $subject, string $body, ?string $replyTo = null): bool {
    if (getenv('AS_DRYRUN')) { file_put_contents(getenv('AS_DRYRUN'), "TO: $to\nSUBJECT: $subject\nREPLY: $replyTo\n\n$body\n=====\n", FILE_APPEND); return true; }
    $h = ['From: ' . NAME . ' <' . FROM . '>', 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit', 'X-Mailer: anlegerschaden-form'];
    if ($replyTo && valid_email($replyTo)) $h[] = 'Reply-To: ' . $replyTo;
    return mail($to, mb_encode_mimeheader($subject, 'UTF-8', 'B', "\r\n"), $body, implode("\r\n", $h), '-f' . FROM);
}
function sign(string $type, string $id, string $email, int $ts): string {
    return hash_hmac('sha256', "$type|$id|" . strtolower($email) . "|$ts", secret());
}
function ip(): string { return (string)($_SERVER['REMOTE_ADDR'] ?? ''); }
function rate_limited(): bool {
    $f = sys_get_temp_dir() . '/as_rate_' . md5(ip());
    $now = time(); $hits = [];
    if (is_file($f)) { $hits = array_filter(array_map('intval', explode(',', (string)@file_get_contents($f))), fn($t) => $t > $now - 3600); }
    if (count($hits) >= RATE_MAX) return true;
    $hits[] = $now; @file_put_contents($f, implode(',', $hits), LOCK_EX);
    return false;
}
function page(string $title, string $msg): void {
    header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-store');
    echo '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>' . htmlspecialchars($title) . ' | Anlegerschaden</title><style>body{font:17px/1.6 system-ui,sans-serif;color:#16202e;margin:0;padding:48px 20px}main{max-width:560px;margin:0 auto}h1{font:600 28px Georgia,serif;margin:0 0 12px}a{color:#0b4f8a}</style></head><body><main><h1>' . htmlspecialchars($title) . '</h1><p>' . $msg . '</p><p><a href="' . SITE . '/">Zur Startseite</a></p></main></body></html>';
    exit;
}

/* ---------- Bestätigungslink (GET) ---------- */
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (($_GET['a'] ?? '') !== 'confirm') page('Anlegerschaden', 'Dieses Skript nimmt nur Formulardaten entgegen.');
    $type = clean($_GET['t'] ?? '', 20); $id = clean($_GET['id'] ?? '', 40);
    $email = unb64u((string)($_GET['e'] ?? '')); $ts = (int)($_GET['ts'] ?? 0); $sig = (string)($_GET['s'] ?? '');
    if (!valid_email($email) || !hash_equals(sign($type, $id, $email, $ts), $sig)) page('Link ungültig', 'Der Bestätigungslink ist ungültig. Bitte nutzen Sie den Link aus der E-Mail oder senden Sie uns Ihre Anfrage erneut.');
    if ($ts < time() - CONFIRM_TTL) page('Link abgelaufen', 'Der Bestätigungslink ist abgelaufen. Bitte senden Sie Ihre Anfrage erneut.');
    $labels = ['fall' => 'Fallanfrage', 'kontakt' => 'Kontaktanfrage', 'newsletter' => 'Newsletter-Anmeldung', 'dsr' => 'Datenschutzanfrage'];
    $lab = $labels[$type] ?? 'Anfrage';
    send_mail(TO, "[Anlegerschaden] BESTÄTIGT: $lab $id", "$lab $id wurde von $email per Bestätigungslink bestätigt.\nZeitpunkt: " . gmdate('Y-m-d H:i:s') . " UTC\nIP: " . ip() . "\nEinwilligungstext-Version: " . CONSENT_VERSION . "\n", $email);
    page('Danke, bestätigt', 'Ihre E-Mail-Adresse ist bestätigt (' . htmlspecialchars($lab) . ', Referenz ' . htmlspecialchars($id) . '). Sie können dieses Fenster schließen.');
}

/* ---------- Formular (POST, JSON) ---------- */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'err' => 'Methode nicht erlaubt']);
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !preg_match('#^https://(www\.)?anlegerschaden\.li$#i', $origin)) out(403, ['ok' => false, 'err' => 'Nicht erlaubt']);
$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 60000) out(413, ['ok' => false, 'err' => 'Eingabe zu groß']);
$in = json_decode($raw, true);
if (!is_array($in) || !isset($in['type'], $in['data']) || !is_array($in['data'])) out(400, ['ok' => false, 'err' => 'Ungültige Anfrage']);
$type = (string)$in['type']; $d = $in['data'];
if (!in_array($type, ['fall', 'kontakt', 'newsletter', 'dsr'], true)) out(400, ['ok' => false, 'err' => 'Ungültiger Typ']);

// Bot-Schutz: Honeypot und Mindestdauer – bei Verdacht still "erfolgreich"
if (clean($d['hp'] ?? '') !== '' || (int)($in['t'] ?? 0) < MIN_SECONDS) out(200, ['ok' => true, 'ref' => 'OK']);
if (rate_limited()) out(429, ['ok' => false, 'err' => 'Zu viele Anfragen. Bitte versuchen Sie es später erneut.']);

$email = clean($d['em'] ?? ($d['email'] ?? ($d['e'] ?? '')), 190);
if (!valid_email($email)) out(422, ['ok' => false, 'err' => 'Bitte eine gültige E-Mail-Adresse angeben.']);

$pre = ['fall' => 'AS', 'kontakt' => 'KA', 'newsletter' => 'NL', 'dsr' => 'DS'][$type];
$ref = $pre . '-' . date('y') . '-' . strtoupper(substr(bin2hex(random_bytes(4)), 0, 7));
$now = gmdate('Y-m-d H:i:s') . ' UTC';
$lines = [];
$consent = [];
$needConfirm = false; $subjectLabel = '';

if ($type === 'fall') {
    if (empty($d['c1']) || empty($d['c2'])) out(422, ['ok' => false, 'err' => 'Bitte die beiden Pflicht-Einwilligungen bestätigen.']);
    if (clean($d['fn'] ?? '') === '' || clean($d['ln'] ?? '') === '' || clean($d['msg'] ?? '') === '') out(422, ['ok' => false, 'err' => 'Bitte Name und Schilderung ausfüllen.']);
    $subjectLabel = 'Fallanfrage'; $needConfirm = true;
    foreach (($d['fields'] ?? []) as $p) { if (is_array($p) && count($p) >= 2) { $v = clean($p[1]); if ($v !== '') $lines[] = clean($p[0], 80) . ': ' . $v; } }
    $consent = ['Verarbeitung der Anfrage (Pflicht)' => !empty($d['c1']), 'Kenntnisnahme keine Beratung/keine Garantie/kostenlos (Pflicht)' => !empty($d['c2']), 'Weitergabe an Rechtsanwälte (optional)' => !empty($d['c3'])];
} elseif ($type === 'kontakt') {
    if (empty($d['c1'])) out(422, ['ok' => false, 'err' => 'Bitte die Einwilligung zur Verarbeitung bestätigen.']);
    if (clean($d['m'] ?? '') === '' || clean($d['fn'] ?? '') === '') out(422, ['ok' => false, 'err' => 'Bitte Name und Nachricht ausfüllen.']);
    $subjectLabel = 'Kontaktanfrage'; $needConfirm = !empty($d['c3']);
    foreach (($d['fields'] ?? []) as $p) { if (is_array($p) && count($p) >= 2) { $v = clean($p[1]); if ($v !== '') $lines[] = clean($p[0], 80) . ': ' . $v; } }
    $consent = ['Verarbeitung der Anfrage' => !empty($d['c1']), 'Weitergabe an Rechtsanwälte (optional)' => !empty($d['c3'])];
} elseif ($type === 'newsletter') {
    if (empty($d['ok'])) out(422, ['ok' => false, 'err' => 'Bitte die Einwilligung bestätigen.']);
    $subjectLabel = 'Newsletter-Anmeldung'; $needConfirm = true;
    $lines[] = 'Themen: ' . clean($d['topics'] ?? ''); $lines[] = 'Länder: ' . clean($d['countries'] ?? '');
    $consent = ['Newsletter erhalten' => true];
} else { // dsr
    $subjectLabel = 'Datenschutzanfrage'; $needConfirm = true;
    $lines[] = 'Anliegen: ' . clean($d['art'] ?? ''); $lines[] = 'Hinweis: ' . clean($d['m'] ?? '');
}

$body = "$subjectLabel $ref" . ($needConfirm ? ' (noch unbestätigt)' : '') . "\nEingang: $now\nE-Mail: $email\n\n" . implode("\n", $lines) . "\n";
if ($consent) {
    $body .= "\nEinwilligungen (Textversion " . CONSENT_VERSION . ", IP " . ip() . "):\n";
    foreach ($consent as $k => $v) $body .= '- ' . $k . ': ' . ($v ? 'JA' : 'nein') . "\n";
}
$tag = ($type === 'fall' || $type === 'kontakt') && !empty($d['c3']) ? ' – mit Weitergabe-Einwilligung' : '';
if (!send_mail(TO, "[Anlegerschaden] Neue $subjectLabel $ref$tag", $body, $email)) out(500, ['ok' => false, 'err' => 'E-Mail konnte nicht gesendet werden. Bitte schreiben Sie uns direkt an ' . TO . '.']);

if ($needConfirm) {
    $ts = time();
    $link = SITE . '/api/send.php?a=confirm&t=' . $type . '&id=' . $ref . '&e=' . b64u($email) . '&ts=' . $ts . '&s=' . sign($type, $ref, $email, $ts);
    $intro = [
        'fall' => "wir haben Ihre Fallmeldung (Referenz $ref) erhalten. Bitte bestätigen Sie Ihre E-Mail-Adresse" . (!empty($d['c3']) ? ' und Ihre Einwilligung zur Weitergabe an Rechtsanwälte' : '') . ' mit einem Klick:',
        'kontakt' => "wir haben Ihre Anfrage (Referenz $ref) erhalten. Bitte bestätigen Sie Ihre E-Mail-Adresse und Ihre Einwilligung zur Weitergabe an Rechtsanwälte mit einem Klick:",
        'newsletter' => "bitte bestätigen Sie Ihre Anmeldung zum Fall-Radar-Newsletter von Anlegerschaden (Referenz $ref):",
        'dsr' => "wir haben Ihre Datenschutzanfrage (Referenz $ref) erhalten. Zur Prüfung Ihrer Identität bestätigen Sie bitte diese E-Mail-Adresse:",
    ][$type];
    $mail = "Guten Tag,\n\n$intro\n\n$link\n\nDer Link ist 14 Tage gültig. Wenn Sie diese Anfrage nicht gestellt haben, ignorieren Sie diese E-Mail. Es erfolgt dann keine Weitergabe, und Sie können jederzeit die Löschung verlangen (" . TO . ").\n\nHinweis: Anlegerschaden bietet keine Rechtsberatung und keine Garantie. Die Nutzung und die Weiterleitung sind für Sie kostenlos. Mehr: " . SITE . "/kontaktvermittlung/ und " . SITE . "/datenschutz/\n\nAnlegerschaden\n";
    send_mail($email, 'Bitte bestätigen: Ihre Anfrage bei Anlegerschaden (' . $ref . ')', $mail);
} elseif ($type === 'kontakt') {
    send_mail($email, 'Ihre Anfrage bei Anlegerschaden (' . $ref . ')', "Guten Tag,\n\nwir haben Ihre Nachricht (Referenz $ref) erhalten und melden uns bei Ihnen. Eine Rechtsberatung oder Erfolgsgarantie ist damit nicht verbunden.\n\nAnlegerschaden\n" . SITE . "\n");
}
out(200, ['ok' => true, 'ref' => $ref, 'confirm' => $needConfirm]);
