# Anlegerschaden – statische Website (cyon, ohne Backend)

Informationsportal für Anlegerrechte. Reine HTML-Seite (72 vorgerenderte Seiten, Sitemap, robots.txt, llms.txt)
plus **ein** kleines PHP-Skript (`public/api/send.php`), das Formulare per E-Mail an
**soforthilfe@anlegerschaden.li** schickt. Keine Datenbank, kein Admin-Bereich, nichts wird auf dem Server gespeichert.

## Aufbau
- `public/` – der komplette Webauftritt, wird 1:1 nach cyon hochgeladen (`index.html`, Unterordner je Seite, `img/`, `assets/`, `.htaccess`, `api/send.php`)
- `.github/workflows/deploy.yml` – lädt bei jedem Push auf `main` den Ordner `public/` per FTPS nach cyon
- `source/` – Bauquellen (nur für spätere Änderungen, wird nicht veröffentlicht)

## Formulare (alle über `/api/send.php`)
| Formular | Was passiert |
|---|---|
| Fall melden | Mail an soforthilfe@ (Betreff „Neue Fallanfrage AS-…“), Bestätigungslink an den Absender (Double-Opt-in). Nach Klick kommt eine zweite Mail „BESTÄTIGT“. Weitergabe an Kanzleien erst nach „BESTÄTIGT“ und nur bei gesetztem Weitergabe-Kästchen. |
| Kontakt | Mail an soforthilfe@; mit Weitergabe-Kästchen wie oben, sonst Eingangsbestätigung |
| Newsletter | Mail „Newsletter-Anmeldung“ + Bestätigungslink; Eintrag in die Verteilerliste erst nach „BESTÄTIGT“ (manuell) |
| Auskunft / Widerruf / Löschung | Mail „Datenschutzanfrage“ + Bestätigungslink zur Identitätsprüfung |

Jede Mail enthält Zeitpunkt, IP, Einwilligungstext-Version und die gesetzten Einwilligungen (Nachweis). Bestätigungslinks sind
14 Tage gültig und per HMAC signiert (Schlüssel wird beim ersten Aufruf in `api/.secret.php` angelegt und nie veröffentlicht).
Bot-Schutz: verstecktes Feld, Mindestdauer 3 s, 8 Anfragen/Stunde/IP, Herkunftsprüfung (nur anlegerschaden.li).

## Einrichtung bei cyon
1. Domain `anlegerschaden.li` auf das Hosting legen, HTTPS (Let's Encrypt) aktivieren, PHP 8.1 oder neuer.
2. E-Mail-Postfach **soforthilfe@anlegerschaden.li** anlegen (Absender des Skripts ist dieselbe Adresse; SPF/DKIM für die Domain aktivieren, damit Bestätigungsmails nicht im Spam landen).
3. FTP-Zugang im cyon-Kundenbereich anlegen.
4. GitHub: neues privates Repo, diesen Ordner pushen (Branch `main`). Unter *Settings → Secrets and variables → Actions* anlegen:
   `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_DIR` (Zielordner der Domain, z. B. `/public_html/`; bei cyon im Kundenbereich nachsehen).
5. Push auslösen (oder *Actions → Deploy nach cyon → Run workflow*).
6. Test: https://anlegerschaden.li/kontakt/ ausfüllen → Mail muss in soforthilfe@ ankommen. Danach Search Console einrichten und `https://anlegerschaden.li/sitemap.xml` einreichen.

## Datenpflege (ohne Backend)
- Anfragen liegen nur als E-Mails im Postfach. Löschfristen laut Datenschutzerklärung (Anfragen 90 Tage bzw. 6 Monate nach Weiterleitung, Einwilligungsnachweis 3 Jahre) per Hand oder Postfachregel einhalten.
- Betroffenenanfragen (Löschung/Auskunft) kommen mit Betreff „Datenschutzanfrage“ und sind innerhalb eines Monats zu erledigen.
