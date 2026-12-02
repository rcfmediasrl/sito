<?php
// GENERAL SOLUTIONS - invio modulo contatti (hosting Register con PHP)
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
$TO   = 'direzione@infogeneralsolutions.it';
$FROM = 'noreply@infogeneralsolutions.it'; // DEVE essere una casella/alias esistente sul dominio

function out($ok, $msg, $code = 200) {
  http_response_code($code);
  echo json_encode(array('ok' => $ok, 'message' => $msg), JSON_UNESCAPED_UNICODE);
  exit;
}
function field($k, $max, $multiline = false) {
  $v = isset($_POST[$k]) ? (string)$_POST[$k] : '';
  $v = trim(str_replace("\0", '', $v));
  if (!$multiline) $v = preg_replace('/[\r\n]+/', ' ', $v);
  return mb_substr($v, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 'Metodo non consentito.', 405);

// Antispam: honeypot + tempo minimo di compilazione + limite per IP
if (field('website', 100) !== '') out(true, 'Richiesta inviata.');
$ts = (int)field('ts', 20);
if ($ts > 0 && (time() - intdiv($ts, 1000)) < 3) out(false, 'Invio troppo rapido, riprova.', 429);
$lock = sys_get_temp_dir() . '/gs_' . md5(isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'x');
if (is_file($lock) && (time() - filemtime($lock)) < 60) out(false, 'Attendi un minuto prima di inviare un\'altra richiesta.', 429);

$name = field('name', 120); $email = field('email', 160);
$service = field('service', 80); $message = field('message', 4000, true);
$allowed = array('Richiesta generica', 'Sicurezza e protezione', 'Accoglienza e portierato', 'Indagini e informazioni', 'NCC — informazioni sul servizio in arrivo');
if (!in_array($service, $allowed, true)) $service = 'Richiesta generica';
if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) out(false, 'Controlla i campi obbligatori.', 422);
if (field('privacy_ack', 5) === '') out(false, 'Devi confermare di aver letto l\'informativa privacy.', 422);

$subject = '=?UTF-8?B?' . base64_encode('Richiesta dal sito - ' . $service) . '?=';
$body = "Nuova richiesta dal sito General Solutions\r\n\r\nNome: $name\r\nEmail: $email\r\nServizio: $service\r\n\r\nMessaggio:\r\n$message\r\n\r\n--\r\nRicevuta il " . date('d/m/Y H:i') . "\r\nPrivacy: informativa letta e confermata dall'utente\r\n";
$headers = "From: General Solutions <$FROM>\r\nReply-To: $email\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nX-Mailer: PHP\r\n";

if (@mail($TO, $subject, $body, $headers, '-f' . $FROM)) {
  @touch($lock);
  out(true, 'Grazie! Richiesta inviata, ti risponderemo al più presto.');
}
out(false, 'Invio non riuscito. Scrivici a direzione@infogeneralsolutions.it o chiamaci.', 500);
