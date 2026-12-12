<?php
// Email (SMTP) settings for the website enquiry forms.
// 1. Copy this file and name the copy  eg-mail-config.php
// 2. Fill in the mailbox password below (in the copy only).
// 3. Upload the copy ONE FOLDER ABOVE public_html - never inside public_html, never to GitHub.
return [
    'host'     => 'smtp.hostinger.com',           // your email provider's SMTP server
    'port'     => 465,
    'secure'   => 'ssl',                          // 'ssl' for port 465, 'tls' for port 587
    'username' => 'website@empiregratings.com',   // a real mailbox
    'password' => '',                             // that mailbox's password

    'from'     => 'website@empiregratings.com',   // normally the same as username
    'to'       => 'sales@empiregratings.com',     // where enquiries arrive
    'cc'       => 'info@empiregratings.com',      // '' for none
];
