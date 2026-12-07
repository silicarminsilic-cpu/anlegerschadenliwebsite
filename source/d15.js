// ===== Rechtliches: Impressum, Datenschutz, Haftung, Nutzung, Einwilligung, Löschung =====
const PH=t=>`<mark class="ph">[${t}]</mark>`;
const BETR="Esche Consulting GmbH";const BADR="Städtle 35<br>9490 Vaduz<br>Liechtenstein";
const LEGAL_STAND="07.12.2026";
const legalNav=cur=>`<nav class="lg-nav" aria-label="Rechtliche Hinweise">${[["impressum","Impressum"],["datenschutz","Datenschutz"],["betroffenenrechte","Auskunft und Löschung"],["haftungsausschluss","Haftungsausschluss"],["nutzungsbedingungen","Nutzungsbedingungen"],["kontaktvermittlung","Kontaktvermittlung"],["hinweise-unternehmen","Für genannte Unternehmen"],["bildnachweise","Bildnachweise"]].map(x=>`<a href="#${x[0]}"${x[0]===cur?' aria-current="page"':""}>${x[1]}</a>`).join("")}</nav>`;
const legalNote="";
const lgPage=(cur,h,eb,lead,body,stand=true)=>crumb([0,h])+`<section class="wrap legal" style="padding:36px 0 56px;max-width:860px"><p class="eyebrow">${eb}</p><h1 style="margin:10px 0 14px">${h}</h1>${lead?`<p class="lead">${lead}</p>`:""}${legalNav(cur)}<div class="body" style="margin-top:26px">${body}</div>${stand?`<p class="mute" style="margin-top:28px;font-size:14px">Stand: ${LEGAL_STAND}</p>`:""}${legalNote}</section>`;

// ---------- Impressum ----------
V.impressum=()=>lgPage("impressum","Impressum","Rechtliches","Anbieterkennzeichnung und Kontakt.",`
<h2>Betreiber und Anbieter</h2>
<p>${BETR}<br>${BADR}</p>
<h2>Vertretung und Register</h2>
<ul><li>Vertretungsberechtigt: Armin Silic, Geschäftsführer (Einzelzeichnungsberechtigung)</li><li>Handelsregister des Fürstentums Liechtenstein, Registernummer FL-0002.747.099-3, Rechtsform GmbH, Sitz Vaduz</li></ul>
<h2>Kontakt</h2>
<ul><li>E-Mail: <a href="mailto:soforthilfe@anlegerschaden.li">soforthilfe@anlegerschaden.li</a></li></ul>
<h2>Verantwortlich für den Inhalt</h2>
<p>${BETR}, vertreten durch Armin Silic, Geschäftsführer (Anschrift wie oben).</p>
<h2>Art des Angebots</h2>
<p>Anlegerschaden ist ein privates Informationsportal des Betreibers. Es dient auch Marketingzwecken des Betreibers, nämlich der Information interessierter Besucher und der Entgegennahme von Anfragen, die mit Einwilligung der Anfragenden an Rechtsanwälte weitergeleitet werden können. Der Betreiber ist keine Rechtsanwaltskanzlei, keine Behörde, kein Anlageberater und kein Finanzdienstleister.</p>
<h2>Urheberrecht</h2>
<p>Die Inhalte dieses Portals sind urheberrechtlich geschützt. Die Nutzung richtet sich nach den <a href="#nutzungsbedingungen">Nutzungsbedingungen</a>. Bildquellen stehen unter <a href="#bildnachweise">Bildnachweise</a>.</p>
<h2>Haftung, Datenschutz</h2>
<p>Siehe <a href="#haftungsausschluss">Haftungsausschluss</a> und <a href="#datenschutz">Datenschutzerklärung</a>.</p>`);

// ---------- Haftungsausschluss ----------
V.haftungsausschluss=()=>lgPage("haftungsausschluss","Haftungsausschluss und Hinweise zu den Inhalten","Rechtliches","Was dieses Portal leistet und was nicht.",`
<h2>1. Keine Beratung</h2>
<p>Alle Inhalte dienen ausschließlich der allgemeinen Information. Sie sind <strong>keine Rechtsberatung, keine Anlageberatung, keine Steuerberatung und keine Finanzanalyse</strong> und ersetzen keine Beratung im Einzelfall. Zwischen Ihnen und dem Betreiber kommt durch die Nutzung des Portals kein Beratungs-, Vertretungs- oder Mandatsverhältnis zustande.</p>
<h2>2. Keine Garantie und keine Erfolgsaussicht</h2>
<p>Der Betreiber gibt <strong>keine Garantie und keine Erfolgsprognose</strong>. Aus den Inhalten lässt sich nicht ableiten, dass im Einzelfall ein Anspruch besteht, durchsetzbar ist oder noch nicht verjährt ist. Der Betreiber garantiert nicht, dass eine Rechtsanwältin oder ein Rechtsanwalt auf eine Anfrage antwortet, ein Mandat übernimmt oder einen bestimmten Ausgang erzielt.</p>
<h2>3. Herkunft der Informationen</h2>
<p>Die Informationen stammen aus bereits veröffentlichten Quellen Dritter, zum Beispiel aus Mitteilungen von Aufsichtsbehörden, Gerichts- und Insolvenzbekanntmachungen, Medienberichten und Veröffentlichungen von Kanzleien. Der Betreiber stellt sie zusammen und ordnet sie ein. Die jeweilige Quelle ist mit Datum und Link angegeben. Der Betreiber hat die Quellen nicht eigenständig rechtlich überprüft. Zusammenfassungen können Fehler enthalten oder durch spätere Entwicklungen überholt sein. Maßgeblich ist stets die Originalquelle.</p>
<h2>4. Verdacht ist kein Urteil</h2>
<p>Wo das Portal Verfahren, Warnungen oder Vorwürfe gegen Unternehmen oder Personen wiedergibt, handelt es sich um die Wiedergabe der genannten Quelle. <strong>Ein Verdacht, eine Warnung oder ein laufendes Verfahren ist keine Feststellung einer Schuld.</strong> Für die Betroffenen gilt die Unschuldsvermutung, soweit keine rechtskräftige Entscheidung vorliegt. Wo uns Stellungnahmen der Unternehmen vorliegen, geben wir sie wieder. Unternehmen können eine Richtigstellung verlangen, siehe <a href="#hinweise-unternehmen">Hinweise für genannte Unternehmen</a>.</p>
<h2>5. Aktualität und Vollständigkeit</h2>
<p>Jede Seite nennt ihren Stand. Das Portal bildet keine Echtzeitdaten ab und erhebt keinen Anspruch auf Vollständigkeit. Dass ein Unternehmen oder Fall nicht aufgeführt ist, bedeutet nicht, dass keine Risiken bestehen.</p>
<h2>6. Externe Links und Quellen</h2>
<p>Für Inhalte verlinkter Seiten Dritter sind allein deren Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar. Bei Bekanntwerden von Verstößen entfernen wir den Link.</p>
<h2>7. Rechtsanwälte und Dritte</h2>
<p>Rechtsanwälte, an die Anfragen mit Ihrer Einwilligung weitergeleitet werden, sind unabhängig und handeln in eigener Verantwortung. Der Betreiber ist nicht Vertragspartner eines späteren Mandats, erteilt keine Weisungen und übernimmt keine Haftung für Beratung, Vertretung, Honorare oder Ergebnisse der Rechtsanwälte. Der Betreiber wählt Rechtsanwälte mit Sorgfalt nach Zulassung im jeweiligen Land und fachlichem Schwerpunkt aus.</p>
<h2>8. Haftungsbeschränkung</h2>
<p>Der Betreiber haftet nach den gesetzlichen Vorschriften für Vorsatz und grobe Fahrlässigkeit, für die Verletzung von Leben, Körper oder Gesundheit und, soweit zwingend vorgeschrieben, auch nach Produkthaftungs- und Verbraucherschutzvorschriften. Im Übrigen ist die Haftung für Schäden aus der Nutzung der kostenlosen Informationsinhalte <strong>soweit gesetzlich zulässig</strong> ausgeschlossen, insbesondere für Schäden, die dadurch entstehen, dass Sie sich auf Inhalte des Portals verlassen, sowie für entgangenen Gewinn, mittelbare Schäden und Folgeschäden. Zwingende Rechte von Verbrauchern bleiben unberührt.</p>
<h2>9. Verfügbarkeit</h2>
<p>Der Betreiber kann das Portal jederzeit ändern, unterbrechen oder einstellen. Ein Anspruch auf ständige Verfügbarkeit besteht nicht.</p>
<h2>10. Marken und Namen</h2>
<p>Firmennamen, Marken und Produktbezeichnungen werden nur genannt, um Sachverhalte zu bezeichnen, über die Dritte berichtet haben. Zwischen dem Betreiber und den genannten Unternehmen besteht keine geschäftliche Verbindung.</p>`);

// ---------- Nutzungsbedingungen ----------
V.nutzungsbedingungen=()=>lgPage("nutzungsbedingungen","Nutzungsbedingungen","Rechtliches","Regeln für die Nutzung des Portals, des Fallformulars und der Kontaktvermittlung.",`
<h2>1. Geltungsbereich</h2>
<p>Diese Bedingungen gelten für die Nutzung von Anlegerschaden, betrieben von ${BETR}, Städtle 35, 9490 Vaduz, Liechtenstein. Das Portal richtet sich an Verbraucher und andere Interessierte in Liechtenstein, Österreich, Deutschland und der Schweiz.</p>
<h2>2. Leistung</h2>
<p>Der Betreiber stellt Informationen aus bereits vorhandenen Quellen bereit, ordnet sie ein und bietet ein Formular an, mit dem Besucher ein Anliegen schildern können. Auf Wunsch und nur mit gesonderter Einwilligung kann der Betreiber die Anfrage an ausgewählte Rechtsanwälte weiterleiten. Das ist eine reine Weiterleitung von Kontaktdaten und Angaben. Der Betreiber berät nicht, vertritt nicht und führt keine Verhandlungen.</p>
<h2>3. Kostenfrei für Sie</h2>
<p>Die Nutzung des Portals, das Absenden einer Anfrage und die Weiterleitung sind für Anfragende <strong>kostenlos</strong>. Der Betreiber verlangt von Anfragenden weder Gebühr noch Provision noch eine Erfolgsbeteiligung. Wichtig: Wenn Sie eine Rechtsanwältin oder einen Rechtsanwalt beauftragen, schließen Sie mit dieser Person einen eigenen Vertrag, und dafür können Honorar und Kosten anfallen, zum Beispiel auch für eine Erstberatung. Klären Sie das mit der Kanzlei, bevor Sie beauftragen, und lassen Sie sich Honorar und Leistungsumfang schriftlich nennen. Prüfen Sie auch, ob eine Rechtsschutzversicherung die Kosten übernimmt.</p>
<h2>4. Transparenz zur Finanzierung</h2>
<p>Das Portal verfolgt kommerzielle Interessen des Betreibers. Der Betreiber kann für vermittelte Kontakte von Kanzleien eine Vergütung erhalten. Für Sie als Anfragende bleibt die Nutzung kostenlos. Eine Vergütung von Dritten beeinflusst weder die Darstellung der Fälle noch die Höhe Ihrer Kosten.</p>
<h2>5. Ihre Angaben</h2>
<ul><li>Bitte machen Sie nur wahrheitsgemäße Angaben.</li><li>Geben Sie keine Daten Dritter an, wenn Sie dazu nicht befugt sind.</li><li>Bitte tragen Sie keine besonders sensiblen Angaben ein (zum Beispiel zu Gesundheit, Religion, politischer Haltung oder Strafverfahren gegen Sie), soweit sie für die Anfrage nicht erforderlich sind.</li><li>Laden Sie keine Unterlagen hoch und geben Sie keine Zugangsdaten, Passwörter, PINs oder vollständigen Konto- und Kartennummern an. Der Betreiber fragt nie danach.</li><li>Das Portal ist für Personen ab 18 Jahren gedacht.</li></ul>
<h2>6. Einwilligungen</h2>
<p>Die Einwilligung zur Verarbeitung Ihrer Anfrage und die Einwilligung zur Weitergabe an Rechtsanwälte sind getrennt. Die Weitergabe ist freiwillig. Sie können beide jederzeit mit Wirkung für die Zukunft widerrufen, siehe <a href="#betroffenenrechte">Auskunft und Löschung</a>. Einzelheiten in den <a href="#kontaktvermittlung">Hinweisen zur Kontaktvermittlung</a> und in der <a href="#datenschutz">Datenschutzerklärung</a>.</p>
<h2>7. Inhalte, Urheberrecht, Datenbanknutzung</h2>
<ul><li>Texte, Zusammenstellungen, Gestaltung und Datenbestand des Portals sind urheberrechtlich beziehungsweise als Datenbank geschützt. Zitate aus Quellen Dritter bleiben deren Rechteinhabern vorbehalten.</li><li>Sie dürfen Inhalte für private, nicht kommerzielle Zwecke lesen, ausdrucken und kurz mit Quellenangabe und Link zitieren.</li><li>Jede weitere Vervielfältigung, Veröffentlichung, systematische oder automatisierte Abfrage (Scraping), das Kopieren des Datenbestands oder die Nutzung zum Training von KI-Systemen ist ohne vorherige schriftliche Zustimmung nicht erlaubt. Der Betreiber behält sich die Nutzung für Text- und Data-Mining ausdrücklich vor.</li><li>Fotos sind Symbolbilder. Urheber und Lizenz stehen in den <a href="#bildnachweise">Bildnachweisen</a>.</li></ul>
<h2>8. Verbotene Nutzung</h2>
<p>Nicht erlaubt sind unrichtige oder missbräuchliche Anfragen, Anfragen im Namen Dritter ohne deren Wissen, das Überlasten oder Stören des Portals und die Nutzung für rechtswidrige Zwecke.</p>
<h2>9. Änderungen</h2>
<p>Der Betreiber kann Portal und Bedingungen mit Wirkung für die Zukunft ändern. Maßgeblich ist die zum Zeitpunkt der Nutzung veröffentlichte Fassung.</p>
<h2>10. Anwendbares Recht, Gerichtsstand, Salvatorik</h2>
<p>Es gilt liechtensteinisches Recht, soweit dem keine zwingenden Verbraucherschutzvorschriften Ihres Wohnsitzstaats entgegenstehen. Gerichtsstand ist Vaduz, soweit gesetzlich zulässig; für Verbraucher gelten die zwingenden gesetzlichen Gerichtsstände. Ist eine Bestimmung unwirksam, bleibt die Wirksamkeit der übrigen unberührt.</p>`);

// ---------- Kontaktvermittlung ----------
V.kontaktvermittlung=()=>lgPage("kontaktvermittlung","Hinweise zur Kontaktvermittlung an Rechtsanwälte","Transparenz","So läuft die Weiterleitung Ihrer Anfrage ab, und was Sie davon haben.",`
<h2>Das Wichtigste in Kürze</h2>
<ul><li><strong>Kostenlos für Sie.</strong> Keine Gebühr, keine Provision und keine Erfolgsbeteiligung an Sie.</li><li><strong>Nur mit Ihrer Einwilligung.</strong> Ohne Ihre ausdrückliche, gesonderte Zustimmung geben wir Ihre Angaben nicht an Rechtsanwälte weiter.</li><li><strong>Keine Beratung, keine Garantie.</strong> Wir beraten nicht. Es gibt keine Zusage, dass eine Kanzlei antwortet oder ein Mandat übernimmt.</li><li><strong>Jederzeit widerrufbar.</strong> Sie können Ihre Einwilligung widerrufen und Löschung verlangen.</li></ul>
<h2>Ablauf</h2>
<ol><li>Sie schildern Ihr Anliegen im <a href="#fall-melden">Fallformular</a>. Pflichtangaben sind Bereich, Kurzschilderung, Name und E-Mail-Adresse.</li><li>Sie bestätigen die Einwilligung zur Verarbeitung Ihrer Anfrage und die Kenntnisnahme, dass keine Beratung stattfindet.</li><li>Wenn Sie möchten, willigen Sie zusätzlich getrennt in die Weitergabe an Rechtsanwälte ein. Das Kästchen ist nicht vorausgewählt.</li><li>Sie erhalten eine E-Mail mit Bestätigungslink (Double-Opt-in). Erst nach Ihrem Klick erfolgt eine Weiterleitung.</li><li>Eine oder mehrere ausgewählte Kanzleien nehmen mit Ihnen Kontakt auf, wenn sie Ihren Fall prüfen können. Danach entscheiden Sie frei, ob Sie beauftragen.</li></ol>
<h2>Welche Daten werden weitergegeben</h2>
<p>Name, Kontaktdaten, Land, Angaben zum Unternehmen oder Produkt, Ihre Kurzschilderung sowie die von Ihnen freiwillig gemachten Angaben zu Beträgen und Unterlagen. Nicht weitergegeben werden Zugangsdaten oder Daten, die Sie nicht eingegeben haben.</p>
<h2>An wen</h2>
<p>An Rechtsanwältinnen und Rechtsanwälte beziehungsweise Kanzleien, die für Ihr Anliegen und Ihr Land in Betracht kommen: Den Namen der Kanzlei teilen wir Ihnen mit der Weiterleitung per E-Mail mit. Ab Erhalt sind die Kanzleien für ihre Datenverarbeitung selbst verantwortlich und unterliegen der anwaltlichen Verschwiegenheit.</p>
<h2>Kosten</h2>
<p>Die Weiterleitung kostet Sie nichts. Das gilt nicht automatisch für die Tätigkeit der Kanzlei: Honorare, Erstberatung und Auslagen vereinbaren Sie mit der Kanzlei. Fragen Sie vor Beauftragung nach Honorar und Leistungsumfang.</p>
<h2>Finanzierung und Unabhängigkeit</h2>
<p>Das Portal wird vom Betreiber für eigene Marketingzwecke betrieben. Der Betreiber kann von Kanzleien eine Vergütung für vermittelte Kontakte erhalten. Für Sie bleibt alles kostenlos, und die Vergütung beeinflusst weder die Darstellung der Fälle noch Ihre Kosten.</p>
<h2>Widerruf</h2>
<p>Sie können jederzeit widerrufen, formlos oder über <a href="#betroffenenrechte">Auskunft und Löschung</a>. Wir informieren Kanzleien, an die wir bereits weitergeleitet haben, über den Widerruf und bitten um Löschung. Eine bis zum Widerruf erfolgte Weitergabe bleibt rechtmäßig.</p>
<p><a class="btn" href="#fall-melden">Zum Fallformular</a></p>`);

// ---------- Datenschutz ----------
V.datenschutz=()=>lgPage("datenschutz","Datenschutzerklärung","Rechtliches","Wer Ihre Daten verarbeitet, wofür, auf welcher Grundlage, wie lange, und welche Rechte Sie haben.",`
<p>Diese Erklärung gilt für Anlegerschaden. Maßgeblich sind die Datenschutz-Grundverordnung (DSGVO), die im Europäischen Wirtschaftsraum einschließlich Liechtenstein gilt, sowie die nationalen Datenschutzgesetze, soweit anwendbar (Liechtenstein, Österreich, Deutschland, Schweiz).</p>
<h2>1. Verantwortlicher</h2>
<p>${BETR}, Städtle 35, 9490 Vaduz, Liechtenstein, E-Mail: <a href="mailto:soforthilfe@anlegerschaden.li">soforthilfe@anlegerschaden.li</a><br>Datenschutzkontakt: <a href="mailto:soforthilfe@anlegerschaden.li">soforthilfe@anlegerschaden.li</a></p>
<h2>2. Überblick: Datenarten, Zwecke und Rechtsgrundlagen</h2>
<div class="tw"><table><thead><tr><th>Vorgang</th><th>Daten</th><th>Zweck</th><th>Rechtsgrundlage</th></tr></thead><tbody>
<tr><td>Besuch des Portals</td><td>Technische Zugriffsdaten (z. B. IP-Adresse, Zeitpunkt, Browser, aufgerufene Seite)</td><td>Auslieferung, Sicherheit, Fehlersuche</td><td>Berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO</td></tr>
<tr><td>Fallformular: Verarbeitung der Anfrage</td><td>Name, E-Mail, ggf. Telefon, Land, Bereich, Unternehmen, Schilderung, Beträge, Einwilligungsprotokoll</td><td>Bearbeitung und Einordnung Ihrer Anfrage, Antwort an Sie</td><td>Einwilligung, Art. 6 Abs. 1 lit. a DSGVO</td></tr>
<tr><td>Weiterleitung an Rechtsanwälte (optional)</td><td>Die Angaben aus Ihrer Anfrage</td><td>Kontaktaufnahme der Kanzlei mit Ihnen</td><td>Gesonderte Einwilligung, Art. 6 Abs. 1 lit. a DSGVO</td></tr>
<tr><td>Kontaktformular</td><td>Name, E-Mail, Nachricht</td><td>Beantwortung Ihrer Frage</td><td>Art. 6 Abs. 1 lit. b oder f DSGVO</td></tr>
<tr><td>Newsletter (optional)</td><td>E-Mail, Themen, Länder, Bestätigungsdaten</td><td>Versand des Fall-Radars</td><td>Einwilligung, Art. 6 Abs. 1 lit. a DSGVO, Double-Opt-in</td></tr>
<tr><td>Nachweis und Rechtsverteidigung</td><td>Einwilligungsprotokoll (Zeitpunkt, Wortlaut, Version)</td><td>Nachweis der Einwilligung, Abwehr von Ansprüchen</td><td>Rechtliche Verpflichtung und berechtigtes Interesse, Art. 6 Abs. 1 lit. c und f DSGVO</td></tr>
<tr><td>Betroffenenanfragen</td><td>Kontaktdaten, Inhalt der Anfrage, Identitätsprüfung</td><td>Erfüllung Ihrer Rechte</td><td>Rechtliche Verpflichtung, Art. 6 Abs. 1 lit. c DSGVO</td></tr>
</tbody></table></div>
<h2>3. Pflicht zur Angabe, Freiwilligkeit</h2>
<p>Die Angaben im Formular sind freiwillig. Ohne Name und E-Mail-Adresse können wir Ihre Anfrage nicht bearbeiten. Die Weitergabe an Rechtsanwälte ist freiwillig und für Ihre Nutzung des Portals nicht Voraussetzung. Ihre Einwilligung ist nicht an die Nutzung weiterer Leistungen gekoppelt.</p>
<h2>4. Besonders schützenswerte Daten</h2>
<p>Bitte geben Sie keine Daten an, die nicht erforderlich sind, insbesondere keine Angaben zu Gesundheit, Religion, politischer Meinung oder Strafverfahren gegen Sie. Soweit Sie solche Angaben dennoch freiwillig in das Freitextfeld schreiben, verarbeiten wir sie nur auf Grundlage Ihrer ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a DSGVO) und löschen sie auf Wunsch. Geben Sie niemals Passwörter, PINs oder vollständige Konto- und Kartennummern an.</p>
<h2>5. Empfänger</h2>
<ul><li><strong>Rechtsanwälte:</strong> nur bei Ihrer gesonderten Einwilligung, siehe <a href="#kontaktvermittlung">Kontaktvermittlung</a>. Ab Erhalt sind sie eigenständig verantwortlich.</li><li><strong>Dienstleister im Auftrag</strong> (Auftragsverarbeiter nach Art. 28 DSGVO): Hosting und E-Mail-Betrieb durch cyon GmbH, Basel, Schweiz. Formulareingaben werden über unser Versandskript auf diesem Server als E-Mail an unser Postfach übermittelt und nicht in einer Datenbank gespeichert.</li><li><strong>Behörden und Gerichte,</strong> soweit wir gesetzlich verpflichtet sind.</li></ul>
<p>Eine Weitergabe zu Werbezwecken an Dritte, ein Verkauf Ihrer Daten oder eine Veröffentlichung Ihrer Angaben findet nicht statt.</p>
<h2>6. Übermittlung in Drittländer</h2>
<p>Wir verarbeiten Daten in der Schweiz. Für die Schweiz besteht ein Angemessenheitsbeschluss der Europäischen Kommission. Kanzleien, an die Sie weiterleiten lassen, sitzen im Land Ihres Anliegens (Liechtenstein, Österreich, Deutschland oder Schweiz).</p>
<h2>7. Speicherdauer und Löschung</h2>
<p>Wir speichern Daten nur so lange, wie es für den Zweck erforderlich ist, und löschen sie danach. Konkrete Fristen:</p>
<div class="tw"><table><thead><tr><th>Daten</th><th>Speicherdauer</th></tr></thead><tbody>
<tr><td>Anfrage ohne Weiterleitung</td><td>90 Tage nach Abschluss der Bearbeitung, danach Löschung</td></tr>
<tr><td>Anfrage mit Weiterleitung (bei uns)</td><td>6 Monate nach der Weiterleitung, danach Löschung</td></tr>
<tr><td>Einwilligungsprotokoll (Nachweis)</td><td>3 Jahre ab Ende des Jahres der Einwilligung bzw. des Widerrufs, entsprechend den Verjährungsfristen</td></tr>
<tr><td>Kontaktformular</td><td>6 Monate nach Beantwortung</td></tr>
<tr><td>Newsletter</td><td>Bis zum Widerruf. Nach Abmeldung nur noch ein Sperreintrag, damit Sie keine Mails mehr erhalten.</td></tr>
<tr><td>Technische Zugriffsdaten (Server-Protokolle des Hosters)</td><td>Kurzzeitig nach den Vorgaben des Hosters</td></tr>
</tbody></table></div>
<p>Alle Anfragen liegen als E-Mails in unserem Postfach und werden dort nach diesen Fristen gelöscht. Bei Widerruf oder berechtigtem Löschbegehren löschen wir Ihre Daten unverzüglich, soweit keine gesetzliche Aufbewahrungspflicht entgegensteht. Wir fordern Kanzleien, an die wir Ihre Anfrage bereits mit Ihrer Einwilligung weitergegeben haben, zur Löschung auf, soweit das möglich ist.</p>
<h2>8. Ihre Rechte</h2>
<p>Sie haben nach der DSGVO das Recht auf <strong>Auskunft</strong> (Art. 15), <strong>Berichtigung</strong> (Art. 16), <strong>Löschung</strong> (Art. 17), <strong>Einschränkung</strong> der Verarbeitung (Art. 18), <strong>Datenübertragbarkeit</strong> (Art. 20) und <strong>Widerspruch</strong> (Art. 21). Eine erteilte <strong>Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen</strong> (Art. 7 Abs. 3). Die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt unberührt. Nutzen Sie dafür <a href="#betroffenenrechte">Auskunft und Löschung</a> oder schreiben Sie an <a href="mailto:soforthilfe@anlegerschaden.li">soforthilfe@anlegerschaden.li</a>. Wir antworten in der Regel innerhalb eines Monats.</p>
<h2>9. Beschwerderecht</h2>
<p>Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, zum Beispiel bei der Datenschutzstelle des Fürstentums Liechtenstein, der Österreichischen Datenschutzbehörde, der für Ihr Bundesland zuständigen Landesdatenschutzbehörde in Deutschland oder dem Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten in der Schweiz.</p>
<h2>10. Cookies, lokale Speicherung, Tracking</h2>
<p>Wir setzen keine Tracking- und keine Marketing-Cookies ein und nutzen keine Analyse- oder Werbedienste. Schriftarten laden wir von unserem eigenen Server. Funktionen wie Checklisten speichern Ihre Eingaben ausschließlich im lokalen Speicher Ihres Browsers; sie werden nicht übermittelt und lassen sich über die Browsereinstellungen löschen. Sollten wir später Statistik- oder Marketing-Werkzeuge einsetzen, geschieht das nur nach Ihrer Einwilligung, und diese Erklärung wird ergänzt.</p>
<h2>11. Sicherheit</h2>
<p>Die Übertragung erfolgt verschlüsselt (HTTPS). Der Zugriff auf Anfragen ist auf berechtigte Personen beschränkt.</p>
<h2>12. Keine automatisierte Entscheidung</h2>
<p>Eine ausschließlich automatisierte Entscheidung mit rechtlicher Wirkung findet nicht statt.</p>
<h2>13. Änderungen</h2>
<p>Wir passen diese Erklärung an, wenn sich Verarbeitungen oder Rechtslage ändern. Es gilt die jeweils veröffentlichte Fassung.</p>`);

// ---------- Auskunft und Löschung ----------
V.betroffenenrechte=()=>lgPage("betroffenenrechte","Auskunft, Widerruf und Löschung","Ihre Datenschutzrechte","Wählen Sie, was Sie möchten. Wir bearbeiten Ihre Anfrage in der Regel innerhalb eines Monats.",`
<form class="card stack" id="dsr" novalidate>
<fieldset class="nl-c" style="border:0;padding:0"><legend>Ihr Anliegen</legend><div class="stack" style="gap:8px">${[["widerruf","Einwilligung widerrufen (auch die Weitergabe an Rechtsanwälte)"],["loeschung","Meine Daten löschen"],["auskunft","Auskunft über meine gespeicherten Daten"],["berichtigung","Daten berichtigen"],["einschraenkung","Verarbeitung einschränken"],["widerspruch","Der Verarbeitung widersprechen"],["uebertragung","Daten in einem gängigen Format erhalten"],["newsletter","Newsletter abbestellen"]].map((x,i)=>`<label class="opt"><input type="radio" name="art" value="${x[0]}"${i===0?" checked":""}><span>${x[1]}</span></label>`).join("")}</div></fieldset>
<label class="f">E-Mail-Adresse, mit der Sie die Anfrage gestellt haben<input type="email" name="e" autocomplete="email"></label>
<label class="f">Hinweis (optional)<textarea rows="3" name="m" placeholder="Bitte keine sensiblen Angaben eintragen."></textarea></label>
<p class="mute" style="font-size:14px;margin:0">Zum Schutz Ihrer Daten prüfen wir Ihre Identität, zum Beispiel durch eine Bestätigungs-E-Mail an die angegebene Adresse. Wir fordern dafür keine Ausweiskopie, außer wenn es im Einzelfall unvermeidbar ist.</p>
<p class="err" id="dsre"></p><input type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><button class="btn" style="justify-self:start">Anfrage absenden</button></form>
<h2>Was dann passiert</h2>
<ol><li>Sie erhalten eine E-Mail mit Bestätigungslink. Mit dem Klick bestätigen Sie Ihre Identität.</li><li>Wir erfüllen Ihre Anfrage innerhalb eines Monats. Bei komplexen Fällen kann die Frist nach der DSGVO verlängert werden. Wir informieren Sie dann.</li><li>Bei Widerruf der Weitergabe oder Löschung informieren wir die Kanzleien, an die wir Ihre Anfrage bereits weitergeleitet haben, und bitten um Löschung.</li><li>Daten, die wir aus rechtlichen Gründen aufbewahren müssen (zum Beispiel Nachweis Ihrer Einwilligung und Ihres Widerrufs), sperren wir und verwenden sie nur dafür.</li></ol>
<h2>Alternativ per E-Mail oder Post</h2>
<p><a href="mailto:soforthilfe@anlegerschaden.li">soforthilfe@anlegerschaden.li</a><br>${BETR}, Städtle 35, 9490 Vaduz, Liechtenstein</p>
<p>Weitere Informationen: <a href="#datenschutz">Datenschutzerklärung</a>.</p>`);
V.betroffenenrechte.after=()=>{const f=$("#dsr");f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f);if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test((d.get("e")||"").trim())){$("#dsre").textContent="Bitte eine gültige E-Mail-Adresse angeben.";return}const b=f.querySelector("button");b.disabled=true;$("#dsre").textContent="";const r=await sendForm("dsr",{art:(f.querySelector("input[name=art]:checked+span")||{}).textContent||d.get("art"),em:d.get("e").trim(),m:d.get("m"),hp:d.get("hp")});if(r.ok){f.innerHTML=`<h3>Danke.</h3><p>Referenz: <strong>${esc(r.ref)}</strong></p><p class="mute">Wir haben Ihnen eine E-Mail mit Bestätigungslink geschickt. Bitte klicken Sie darauf, damit wir Ihre Identität prüfen können. Wir erledigen Ihr Anliegen in der Regel innerhalb eines Monats.</p>`}else{b.disabled=false;$("#dsre").textContent=r.err}}};

// ---------- Hinweise für genannte Unternehmen ----------
V["hinweise-unternehmen"]=()=>lgPage("hinweise-unternehmen","Hinweise für genannte Unternehmen und Personen","Richtigstellung und Gegendarstellung","Wenn Sie auf einer Seite erwähnt werden und etwas nicht stimmt oder nicht mehr aktuell ist.",`
<h2>Unser Grundsatz</h2>
<p>Wir geben nur wieder, was in den genannten Quellen steht, mit Datum und Link. Ein Verdacht, eine Warnung oder ein laufendes Verfahren ist kein Urteil. Wo uns Stellungnahmen vorliegen, nehmen wir sie auf.</p>
<h2>Was Sie tun können</h2>
<ul><li><strong>Fehler melden:</strong> Wenn eine Angabe sachlich falsch, unvollständig oder überholt ist, teilen Sie uns die Seite, die betroffene Stelle und einen Beleg mit (zum Beispiel Gerichtsbeschluss, Registerauszug, Behördenmitteilung).</li><li><strong>Stellungnahme:</strong> Sie können eine kurze Stellungnahme einreichen. Wir geben sie sachlich wieder und kennzeichnen sie als Ihre Angabe.</li><li><strong>Aktualisierung:</strong> Wir ergänzen neue Entwicklungen, zum Beispiel eine Einstellung des Verfahrens, einen Freispruch oder eine Löschung einer Warnung.</li></ul>
<h2>Wie wir vorgehen</h2>
<p>Wir bestätigen den Eingang und prüfen innerhalb von fünf Werktagen. Nachweislich unrichtige Angaben korrigieren wir zügig und kennzeichnen die Änderung mit Datum. Bei Beanstandungen mit rechtlichem Gewicht prüfen wir die betroffene Stelle sofort und nehmen sie bei Zweifel vorläufig vom Netz.</p>
<h2>Kontakt</h2>
<p>E-Mail: <a href="mailto:soforthilfe@anlegerschaden.li">soforthilfe@anlegerschaden.li</a><br>Postanschrift: ${BETR}, Städtle 35, 9490 Vaduz, Liechtenstein</p>
<p>Bitte nennen Sie die betroffene Seite, Ihre Rolle (Unternehmen oder Person) und, wenn Sie für ein Unternehmen schreiben, Ihre Vertretungsbefugnis. Das Recht auf Gegendarstellung nach dem anwendbaren Medienrecht bleibt unberührt.</p>`);

// ---------- Bildnachweise ----------
V.bildnachweise=()=>{const rows=[...new Set(Object.values(PHOTOS).map(p=>p.datei))].map(d=>Object.values(PHOTOS).find(p=>p.datei===d));
return lgPage("bildnachweise","Bildnachweise","Rechtliches","Alle Fotos sind Symbolbilder und zeigen keine betroffenen Unternehmen, Projekte oder Personen.",`<div class="tw"><table><thead><tr><th>Bild</th><th>Urheber / Quelle</th><th>Lizenz</th></tr></thead><tbody>${rows.map(p=>`<tr><td>${esc(p.alt)}</td><td>${esc(p.urheber)}</td><td>${esc(p.lizenz)}</td></tr>`).join("")}</tbody></table></div><p>Fotos mit dem Vermerk „Pexels“ stammen von pexels.com und stehen unter der Pexels-Lizenz. Für Bilder mit dem Vermerk „Lizenznachweis ausstehend“ liegt noch kein Nachweis vor.</p><p>Wenn Sie Rechte an einem Bild haben und eine Änderung wünschen, schreiben Sie an <a href="mailto:soforthilfe@anlegerschaden.li">soforthilfe@anlegerschaden.li</a>.</p>`)};

// ---------- Hinweis auf jeder Fallseite ----------
const caseLegalH=()=>`<section class="wrap" style="padding:0 0 24px;max-width:820px"><div class="note l"><strong>Hinweis zu dieser Seite.</strong> Allgemeine Information aus den genannten Quellen, Stand der Seite siehe oben. Keine Rechtsberatung, keine Garantie und keine Aussage über Ihren Einzelfall. Ein Verdacht oder Verfahren ist kein Urteil. <a href="#haftungsausschluss">Haftungsausschluss</a> · <a href="#hinweise-unternehmen">Falsche Angabe melden</a></div></section>`;
CASES.forEach(c=>{const _v=V[c.hash];V[c.hash]=()=>insBeforeCta(_v(),caseLegalH());if(_v.after)V[c.hash].after=_v.after});
