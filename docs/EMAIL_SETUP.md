# Email setup (SMTP)

All website forms post to `enquiry.php`, which sends the enquiry (with attachments) through your mailbox's SMTP server.

1. Create a mailbox such as `website@empiregratings.com` with your email provider.
2. Copy `tools/eg-mail-config.example.php`, name the copy `eg-mail-config.php` and fill in the password.
3. Upload it **one folder above** `public_html`:

   ```
   your-domain-folder/
   |-- eg-mail-config.php    <- here
   `-- public_html/          <- contents of dist/
   ```

4. Send a test enquiry with a PDF from `/request-a-quote/`.

| Provider | host | port | secure |
|---|---|---|---|
| Hostinger | `smtp.hostinger.com` | 465 | `ssl` |
| Google Workspace / Gmail (needs an App Password) | `smtp.gmail.com` | 465 | `ssl` |
| cPanel hosting | usually `mail.yourdomain.com` | 465 | `ssl` |

**If SMTP fails**, the form falls back to PHP `mail()` so the enquiry is not lost, and the reason is written to the
hosting error log (lines starting `Empire enquiry:`). The password is never logged.

Never put `eg-mail-config.php` inside `public_html` or in Git (`.gitignore` blocks it).
