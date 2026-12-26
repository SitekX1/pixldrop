import Link from "next/link";
import ShopShell from "@/components/shop/ShopShell";

export const metadata = { title: "Datenschutz — PixlDrop" };

export default function Datenschutz() {
  return (
    <ShopShell>
      <div className="shop-wrap" style={{ maxWidth: 760 }}>
        <article className="shop-legal">
      <h1 style={{ fontSize: "clamp(1.4rem, 6vw, 2.6rem)" }}>Datenschutzerklärung</h1>

      <h2>1. Verantwortlicher</h2>
      <p>
        Alexander Sitek
        <br />
        Richard-Strauss-Straße 4
        <br />
        86663 Asbach-Bäumenheim
        <br />
        E-Mail: <a href="mailto:as@sitekx.de">as@sitekx.de</a>
      </p>

      <h2>2. Hosting</h2>
      <p>
        Diese Website wird bei Vercel Inc. gehostet. Beim Aufruf der Seite verarbeitet Vercel
        automatisch technische Daten (u. a. IP-Adresse, Zeitpunkt des Zugriffs, verwendeter
        Browser), die zum Betrieb und zur Sicherheit der Website notwendig sind (sog.
        Server-Logfiles). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
        am sicheren und stabilen Betrieb der Website).
      </p>

      <h2>3. Besuchszählung (Reichweitenmessung)</h2>
      <p>
        Wir zählen anonym, wie oft einzelne Seiten dieses Shops aufgerufen werden, und
        werten dabei aus, ob der Aufruf von einem automatisierten Programm (Bot) stammt. Pro
        Aufruf speichern wir die aufgerufene Seite, die Herkunft (angegebene Quelle, z. B. der
        Zusatz <code>?quelle=</code> in unseren Kurzlinks, bzw. Domain der verweisenden Seite,
        sonst &bdquo;direkt&ldquo;), den Zeitpunkt, die Angabe, ob es
        sich voraussichtlich um einen Bot handelt, und eine grobe Geräteklasse (Handy, Tablet
        oder Desktop). Dazu wird der Browser-Typ beim Aufruf auf unserem Server kurz
        ausgewertet und nicht gespeichert. Wir speichern keine IP-Adresse, setzen keine Cookies
        und legen nichts auf deinem Gerät ab. Die Daten werden bei Supabase (Serverstandort
        EU/Irland) gespeichert und enthalten keine Angaben, die dich identifizieren.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
        (berechtigtes Interesse an Erfolgsmessung, Verbesserung des Angebots und Abwehr
        automatisierter Zugriffe). Du kannst dieser Verarbeitung nach Art. 21 DSGVO jederzeit
        widersprechen, z. B. per E-Mail an as@sitekx.de.
      </p>

      <h2>4. Affiliate-Link (Amazon-Partnerprogramm)</h2>
      <p>
        <strong>Amazon-Partnerprogramm:</strong> Auf einigen Produktseiten im Shop (3D-Druck)
        findest du einen als Werbung gekennzeichneten Partnerlink zu Amazon.de. Ich nehme am
        Partnerprogramm von Amazon (Amazon.de) teil. Der Link enthält eine Partner-Kennung
        (Tracking-ID), damit Amazon einen Kauf mir zuordnen kann. Der Link wird erst
        aufgerufen, wenn du ihn anklickst; vorher fließen keine Daten an Amazon, und ich setze
        selbst keine Cookies ein und übermittle keine Daten von dir an Amazon. Mit dem Klick
        verlässt du diese Website: Beim Aufruf und bei einem Kauf verarbeitet Amazon Daten (z. B.
        IP-Adresse, Cookies, Kaufdaten) in eigener Verantwortung, ggf. auch zur Provisionsabrechnung. Ich
        erhalte von Amazon nur Auswertungen ohne direkten Personenbezug (z. B. Zahl der Käufe und
        Provision). Dazu gelten die{" "}
        <a href="https://www.amazon.de/gp/help/customer/display.html?nodeId=201909010" target="_blank" rel="noopener noreferrer">
          Datenschutzhinweise von Amazon
        </a>
        . Rechtsgrundlage für das Einbinden des Links ist Art. 6 Abs. 1 lit. f DSGVO
        (berechtigtes Interesse an der Finanzierung des Angebots durch Provisionen). Mit
        deinem Klick und Kauf bei Amazon hat die Datenverarbeitung durch Amazon nichts mehr mit
        diesem Shop zu tun.
      </p>

      <h2 id="kontaktformular">5. Kontaktformular im Impressum</h2>
      <p>
        Über das Kontaktformular im <Link href="/impressum">Impressum</Link> kannst du uns
        direkt erreichen. Dabei verarbeiten wir deinen
        Namen, deine E-Mail-Adresse und deine Nachricht. Der Versand erfolgt über den
        SMTP-Server von <strong>IONOS SE</strong> (Elgendorfer Str. 57, 56410 Montabaur,
        Deutschland) an unsere oben genannte Kontaktadresse und wird dort zur Bearbeitung
        deiner Anfrage genutzt. Die Daten werden nicht an weitere Dritte weitergegeben.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
        Beantwortung von Anfragen) bzw., soweit deine Nachricht bereits eine vertragliche
        Anbahnung betrifft, Art. 6 Abs. 1 lit. b DSGVO. Die Angaben löschen wir, sobald deine
        Anfrage abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten
        entgegenstehen.
      </p>

      <h2>6. Speicherdauer</h2>
      <p>
        Nachrichten über das Kontaktformular löschen wir, sobald die Anfrage abschließend
        bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Die anonyme
        Besuchszählung (Abschnitt 3) enthält keine Angaben, die dich identifizieren; wir
        speichern sie unbefristet. Die Fristen für Bestellungen, Anfragen und Belege im Shop
        stehen in Abschnitt 8.9.
      </p>

      <h2>7. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit sowie Widerspruch gegen die Verarbeitung deiner personenbezogenen
        Daten. Wende dich dazu an die oben genannte Kontaktadresse. Zudem steht dir ein
        Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu. Soweit wir Daten auf Grundlage
        von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, kannst du jederzeit aus Gründen, die sich
        aus deiner besonderen Situation ergeben, widersprechen (Art. 21 DSGVO). Zuständige
        Aufsichtsbehörde: Bayerisches Landesamt für Datenschutzaufsicht, Promenade 18, 91522
        Ansbach.
      </p>

      <h2>8. Online-Shop &bdquo;3D-Druck&ldquo;</h2>
      <p>
        Die folgenden Angaben gelten für den Shop unter /3d-druck. Verantwortlich ist der oben
        genannte Verantwortliche.
      </p>

      <h3>8.1 Bestellung und Vertragsabwicklung</h3>
      <p>
        Bei einer Bestellung verarbeiten wir Name, Lieferanschrift, E-Mail-Adresse, Bestellinhalt
        (Artikel, Farbe, ggf. Wunschtext und Schrift) und Hinweise von dir, um den Vertrag zu
        erfüllen: Auftrag prüfen und bestätigen, Zahlung abwickeln, drucken, versenden, Fragen
        beantworten. <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO. Ohne diese
        Angaben können wir nicht liefern (Bereitstellung vertraglich erforderlich).
      </p>
      <p>
        Nutzt du die Widerrufsfunktion, verarbeite ich Name, Bestell- bzw. Vertragsangabe,
        betroffene Positionen und E-Mail-Adresse, um den Widerruf zu bearbeiten und dir die
        Eingangsbestätigung zu senden (<strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. c
        DSGVO i. V. m. § 356a BGB, im Übrigen lit. b). Der Versand erfolgt über IONOS (siehe 8.5).
        Speicherdauer wie die zugehörige Bestellung.
      </p>
      <p>
        <strong>Automatische Textprüfung:</strong> Wunschtexte werden vor der Bestellung
        automatisch mit Wortlisten auf unzulässige Inhalte (z. B. Beleidigungen, Hass) und
        geschützte Marken abgeglichen. Das geschieht in deinem Browser und beim Absenden
        nochmals auf unserem Server. Beanstandete Texte können nicht bestellt werden; du kannst
        sie ändern oder eine individuelle Anfrage stellen. Beanstandete Eingaben werden von uns
        nicht gespeichert. Es handelt sich um eine bloße
        Eingabeprüfung ohne Profilbildung; eine ausschließlich automatisierte Entscheidung mit
        rechtlicher Wirkung im Sinne von Art. 22 DSGVO findet nicht statt, den Vertrag und
        eine etwaige Ablehnung nach den AGB entscheiden wir selbst.
        <strong> Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragsabwicklung) und lit. f
        DSGVO (berechtigtes Interesse, keine Rechtsverletzungen zu produzieren).
      </p>
      <p>
        <strong>Prüfung und Freigabe des Wunschtextes:</strong> Bestellst du einen geänderten
        Wunschtext, prüfe ich ihn nach der Zahlung selbst (innerhalb von 24 Stunden) und gebe ihn
        frei oder lehne ihn ab. Entscheide ich nicht innerhalb dieser 24 Stunden, wird die Bestellung
        automatisch abgelehnt und der gezahlte Betrag einschließlich Versand erstattet; eine
        Annahme nach Fristablauf findet nicht statt. Dafür sehe ich den Wunschtext zusammen mit der Bestellnummer, und
        ich speichere die Entscheidung (Freigabe oder Ablehnung mit Grund, Zeitpunkt) bei der
        Bestellung. Bei Ablehnung erstatte ich den gezahlten Betrag einschließlich Versand über
        PayPal (siehe 8.3). Die Entscheidung trifft ein Mensch, keine automatisierte Entscheidung
        im Sinne von Art. 22 DSGVO.{" "}
        <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragsabwicklung) und lit. f
        DSGVO (berechtigtes Interesse, keine rechtswidrigen oder rechteverletzenden Inhalte
        herzustellen). Die Speicherdauer richtet sich nach den Bestelldaten (siehe 8.9).
      </p>

      <h3>8.2 Individuelle Anfragen und Bild-Uploads</h3>
      <p>
        Über das Formular &bdquo;Individueller Druck&ldquo; übermittelst du Beschreibung, Maße,
        Wunschfarbe, Name, E-Mail und optional bis zu 3 Bilder. Zweck: Angebot erstellen.{" "}
        <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche
        Maßnahmen). Die Bilder liegen in einem <strong>nicht öffentlichen Speicherbereich</strong>{" "}
        (Supabase Storage); nur wir haben Zugriff. Lade bitte nur Bilder hoch, an denen du die
        Rechte hast und auf denen keine fremden Personen erkennbar sind, soweit diese nicht
        eingewilligt haben. Bilder können Metadaten (z. B. Aufnahmeort) enthalten. Beim Hochladen
        werden Bilder in deinem Browser verkleinert und neu als JPEG gespeichert; dabei entfallen
        übliche Metadaten wie der Aufnahmeort. Nach Ablehnung oder Abschluss der Anfrage löschen
        wir Bilder nach <strong>30 Tagen</strong>.
      </p>
      <p>
        <strong>Angebots-Link:</strong> Zu jedem Angebot erzeuge ich einen zufälligen Link (Token)
        und sende ihn dir per E-Mail (Versand über IONOS-SMTP, siehe 8.5).
        In der Datenbank (Supabase) speichere ich nur einen <strong>Hash des Tokens</strong>, nicht
        den Link selbst, sowie Angebotspreis, Gültigkeitsdatum, Zeitpunkt der Annahme und deine
        Bestätigung des Widerrufsausschlusses. Bei der Annahme speichere ich zusätzlich nur einen
        <strong> gehashten Wert deiner IP-Adresse</strong> (keine Klartext-IP) als Missbrauchsschutz
        (Art. 6 Abs. 1 lit. f DSGVO). Mit der Annahme wird eine Bestellung (zunächst
        offen) angelegt und du wirst zu PayPal weitergeleitet (siehe 8.3). Zweck:
        Abwicklung deines Angebots und Nachweis der Annahme und der Information über den
        Widerrufsausschluss. <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO
        (vorvertragliche Maßnahmen/Vertrag) und lit. f DSGVO (berechtigtes Interesse am Nachweis).
        Die Angebotsdaten werden mit der Anfrage nach den genannten Fristen gelöscht; Nachweise
        zum Vertrag (Annahmezeitpunkt, Bestätigung) bewahre ich zusammen mit den Bestelldaten
        auf (§ 257 HGB, § 147 AO, siehe 8.9).
      </p>

      <h3>8.3 Zahlung (PayPal)</h3>
      <p>
        Du zahlst sofort bei der Bestellung: Nach dem Klick auf &bdquo;Zahlungspflichtig
        bestellen&ldquo; leite ich dich zu PayPal weiter (PayPal (Europe) S.à r.l. et Cie, S.C.A.,
        22-24 Boulevard Royal, L-2449 Luxemburg). Dabei übergebe ich Bestellnummer, Betrag,
        Artikelbezeichnungen sowie Name und Lieferanschrift an PayPal (damit PayPal die
        Lieferadresse anzeigen kann); Wunschtexte übergebe ich nicht. Deine Zahlungsdaten gibst du
        nur bei PayPal ein. Nach bestätigter Zahlung sende ich dir die Bestellbestätigung, bei
        geändertem Wunschtext zunächst eine Eingangsbestätigung und die Bestellbestätigung erst
        nach meiner Textfreigabe. Lehne ich eine bezahlte Bestellung ab, veranlasse ich die
        vollständige Erstattung (einschließlich Versand) über PayPal; dafür übergebe ich PayPal die
        Transaktions-ID und den Betrag. Bei Angeboten (individuelle Anfragen) zahlst du ebenfalls
        per PayPal. PayPal ist für die Zahlungsabwicklung{" "}
        <strong>eigenständig verantwortlich</strong>; dort gelten die{" "}
        <a href="https://www.paypal.com/de/legalhub/paypal/privacy-full" target="_blank" rel="noopener noreferrer">
          Datenschutzbestimmungen von PayPal
        </a>
        . Ich erhalte von PayPal die Zahlungsbestätigung (Betrag, Transaktions-ID, Name, ggf.
        E-Mail). <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO. Zahlungsdaten
        (Karte/Konto) erhalte ich nicht. Transaktions-ID und Betrag speichere ich als Buchungsbeleg
        8 Jahre (siehe 8.9).
      </p>

      <h3>8.4 Benachrichtigung über neue Bestellungen (E-Mail und Telegram)</h3>
      <p>
        Bei jeder Bestellung, Anfrage oder jedem Widerruf erhalte ich eine E-Mail und eine kurze
        Nachricht über den Messenger-Dienst Telegram. Die Telegram-Nachricht enthält{" "}
        <strong>nur die Bestellnummer und die Art des Vorgangs</strong> (z. B. Bestellung,
        Anfrage, Widerruf) sowie den Hinweis, dass die Einzelheiten in meiner E-Mail bzw. im
        Verwaltungsbereich stehen. Namen, Anschriften, E-Mail-Adressen, Wunschtexte, Bilder und
        Links zu Bestelldaten werden <strong>nicht</strong> über Telegram übermittelt. Die
        Einzelheiten sehe ich erst in meinem E-Mail-Postfach (siehe 8.5) bzw. nachdem ich mich in
        meinem geschützten Verwaltungsbereich angemeldet habe. Die Bestellnummer allein lässt für
        Dritte keinen Rückschluss auf deine Person zu (pseudonym). Anbieter von Telegram ist die
        Telegram FZ-LLC (Dubai, Vereinigte Arabische Emirate), ein Drittland ohne
        Angemessenheitsbeschluss der EU-Kommission; da keine Angaben zu deiner Person übermittelt
        werden, ist das Risiko für dich gering. <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1
        lit. f DSGVO (berechtigtes Interesse an zeitnaher Bearbeitung, damit Lieferzeit und die
        24-Stunden-Prüfung von Wunschtexten eingehalten werden).
      </p>

      <h3>8.5 E-Mail-Versand</h3>
      <p>
        Bestellbestätigung, Eingangsbestätigung (bei Bestellungen mit geändertem Wunschtext und bei
        Anfragen), Absage mit Begründung bei abgelehntem Wunschtext, Versandnachricht und Angebote
        versenden wir per E-Mail über den SMTP-Server von <strong>IONOS SE</strong> (Elgendorfer
        Str. 57, 56410 Montabaur), wie beim Kontaktformular (Abschnitt 5).{" "}
        <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO. Mit Dienstleistern werden,
        soweit erforderlich, Auftragsverarbeitungsverträge nach Art. 28 DSGVO geschlossen.
      </p>

      <h3>8.6 Versand</h3>
      <p>
        Für die Zustellung gebe ich Name und Lieferanschrift an das von dir gewählte
        Versandunternehmen weiter: <strong>Hermes Germany GmbH</strong> (Essener Straße 89, 22419
        Hamburg), <strong>DHL Paket GmbH</strong> (Sträßchensweg 10, 53113 Bonn) bzw. bei
        Briefversand <strong>Deutsche Post AG</strong> (Charles-de-Gaulle-Straße 20, 53113 Bonn).
        Deine E-Mail-Adresse gebe ich nur weiter, wenn dies für die Sendungsverfolgung
        erforderlich ist. <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO. Die
        Versanddienstleister verarbeiten die Daten in eigener Verantwortung.
      </p>

      <h3>8.7 Hosting und Datenbank</h3>
      <p>
        Die Seite läuft bei Vercel Inc. (USA), Funktionsregion Frankfurt; die Datenbank bei
        Supabase (Rechenzentrum EU, Irland; Anbieter Supabase Inc., USA). Vercel verarbeitet
        technisch erforderliche Zugriffsdaten (IP-Adresse, Zeitpunkt, Browser),{" "}
        <strong>Rechtsgrundlage</strong> Art. 6 Abs. 1 lit. f DSGVO. Mit Dienstleistern
        werden, soweit erforderlich, Auftragsverarbeitungsverträge geschlossen. Für die Übermittlung in die USA gelten der{" "}
        <strong>EU-US Data Privacy Framework</strong>-Angemessenheitsbeschluss, soweit der
        Anbieter zertifiziert ist, und ergänzend Standardvertragsklauseln (Art. 45, 46 DSGVO).
      </p>

      <h3>8.8 Keine Cookies, kein Tracking</h3>
      <p>
        Im Shop setze ich keine Tracking- oder Marketing-Cookies ein und binde keine externen
        Schriften oder Skripte ein (Schriften lokal). Auch PayPal wird nicht als Skript in die
        Seite geladen, sondern nur durch eine Weiterleitung auf die Seite von PayPal erreicht
        (siehe 8.3); erst dort gelten dessen Bestimmungen. Zur Abwicklung speichert dein Browser
        vorübergehend im <code>sessionStorage</code> dieses Tabs: den Warenkorb, die gewählte
        Versandart, deine bereits eingegebenen Lieferdaten (Name, Anschrift, E-Mail, Hinweis) und
        einen technischen Schlüssel gegen Doppelbestellungen. Das ist erforderlich, damit der
        Bestellvorgang nach der Rückkehr von PayPal fortgesetzt werden kann (§ 25 Abs. 2 Nr. 2
        TDDDG); die Daten enden mit dem Schließen des Tabs. Die Besuchszählung im Shop ist in
        Abschnitt 3 beschrieben.
      </p>

      <h3>8.9 Speicherdauer im Shop</h3>
      <ul>
        <li>
          Name, Anschrift, E-Mail, Wunschtext, Hinweise: bis <strong>90 Tage nach Lieferung</strong>,
          danach anonymisiert oder gelöscht (Zeit für Widerruf und Reklamation).
        </li>
        <li>
          Abgelehnte (auch automatisch abgelehnte) und stornierte Bestellungen: <strong>30 Tage</strong>
          nach Ablehnung bzw. Stornierung, danach anonymisiert; die Erstattung bleibt als
          Buchungsbeleg erhalten (siehe unten).
        </li>
        <li>Bilder zu Anfragen: <strong>30 Tage</strong> nach Ende der Anfrage.</li>
        <li>Anfragen ohne Vertrag: <strong>30 Tage</strong> nach Beendigung der Anfrage.</li>
        <li>
          Buchungsbelege (Betrag, Datum, Artikel, Transaktions-ID): 8 Jahre (§ 147 AO,
          Art. 6 Abs. 1 lit. c DSGVO).
        </li>
        <li>
          Geschäftliche E-Mails (Angebote, Bestätigungen): soweit steuerlich relevant bis zu 6
          Jahre (§ 147 AO).
        </li>
        <li>
          Widerrufserklärungen (Widerrufsfunktion/Formular): wie die zugehörige Bestellung (Art. 6
          Abs. 1 lit. b/c DSGVO).
        </li>
      </ul>
      <p>
        <strong>Sicherungskopien:</strong> Zum Schutz vor Datenverlust sichere ich die
        Shop-Datenbank regelmäßig auf einem lokalen Datenträger in meinem Besitz, der nicht mit
        einem Cloud-Dienst synchronisiert wird. Von den Shop-Kundendaten werden nur die{" "}
        <strong>drei jeweils neuesten Sicherungsstände</strong> aufbewahrt (etwa 90 Tage); ältere
        Stände werden gelöscht. Einnahmen- und Belegdaten sichere ich davon getrennt und
        entsprechend der Aufbewahrungsfrist für Buchungsbelege 8 Jahre. Hochgeladene Kundenbilder
        sind nicht Teil dieser Stände; sie werden nach Ablauf der 30 Tage bei der nächsten
        Sicherung auch aus der lokalen Kopie entfernt. Daten, die im Shop gelöscht oder
        anonymisiert wurden, können deshalb noch bis zu etwa 90 Tage in den Sicherungen
        verbleiben. <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
        Interesse an Datensicherheit und Wiederherstellbarkeit, Art. 32 DSGVO).
      </p>
      <p>
        Nach der Löschung können wir Reklamationen nur anhand deiner Bestellbestätigung
        nachvollziehen. Bitte bewahre sie auf.
      </p>

      <h3>8.10 Deine Rechte im Shop</h3>
      <p>
        Du hast Rechte auf Auskunft (Art. 15), Berichtigung (16), Löschung (17), Einschränkung
        (18), Datenübertragbarkeit (20) und Widerspruch (21 DSGVO) sowie auf Widerruf erteilter
        Einwilligungen (Art. 7 Abs. 3). <strong>Widerspruchsrecht:</strong> Soweit wir Daten auf
        Art. 6 Abs. 1 lit. f stützen, kannst du jederzeit aus Gründen, die sich aus deiner
        besonderen Situation ergeben, widersprechen. Beschwerde: Bayerisches Landesamt für
        Datenschutzaufsicht, Promenade 18, 91522 Ansbach (Art. 77 DSGVO). Es gibt keine
        automatisierte Entscheidungsfindung im Sinne von Art. 22 DSGVO und kein Profiling.
      </p>

      <h3>8.11 Schutz vor Missbrauch</h3>
      <p>
        Zum Schutz der Formulare (Bestellung, Anfrage, Widerruf, Kontakt) vor automatisierten
        Eingaben setze ich ein verstecktes Zusatzfeld, ein zeitlich begrenztes, signiertes
        Formular-Token und eine Begrenzung der Anzahl von Absendungen ein. Dazu wird deine
        IP-Adresse nur als nicht rückrechenbarer Hash (mit geheimem Schlüssel, bei IPv6 nur das
        Netzpräfix) verarbeitet und mit dem jeweiligen Vorgang gespeichert; die Klartext-IP wird
        dafür nicht gespeichert. <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO
        (berechtigtes Interesse an sicherem Betrieb und Schutz vor Missbrauch). Speicherdauer: wie
        der zugehörige Datensatz (siehe 8.9). Dienste Dritter (z. B. Captcha) werden dafür nicht
        eingesetzt.
      </p>

        </article>
      </div>
    </ShopShell>
  );
}
