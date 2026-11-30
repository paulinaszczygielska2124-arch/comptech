# CompTech — Projekt Strony Internetowej Freelancera

Kompletna, modularna strona internetowa zbudowana w oparciu o czysty HTML5, CSS3 oraz JavaScript (ES6+).

## 1. Jak uruchomić projekt w Visual Studio Code?
Projekt wykorzystuje moduły ES6 (`<script type="module">`) oraz asynchroniczne pobieranie plików JSON (`fetch('data/projects.json')`). Z tego względu **nie należy** otwierać pliku `index.html` bezpośrednio przez dwukrotne kliknięcie (`file://`), ponieważ przeglądarka zablokuje żądania `fetch` ze względów bezpieczeństwa (CORS).

**Kroki uruchomienia:**
1. Otwórz folder `website/` w programie **Visual Studio Code**.
2. Zainstaluj rozszerzenie **Live Server** (autor: Ritwick Dey) z zakładki Extensions (`Ctrl+Shift+X`).
3. Kliknij prawym przyciskiem myszy plik `index.html` i wybierz **"Open with Live Server"** (lub kliknij przycisk **Go Live** na dolnym pasku VS Code).
4. Strona otworzy się automatycznie pod adresem lokalnym (np. `http://127.0.0.1:5500/`).

## 2. Jak skonfigurować działający formularz kontaktowy (Formspree)?
1. Załóż darmowe konto na stronie [https://formspree.io/](https://formspree.io/).
2. Utwórz nowy formularz (**New Form**) i podaj swój adres e-mail, na który mają trafiać wiadomości od klientów.
3. Skopiuj wygenerowany identyfikator formularza (np. `xjkvepqr` z adresu `https://formspree.io/f/xjkvepqr`).
4. Otwórz plik `index.html`, znajdź znacznik `<form id="contact-form" ...>` i zamień `YOUR_FORMSPREE_FORM_ID` na swój identyfikator:
   ```html
   action="[https://formspree.io/f/TWOJ_KOD_FORMSPREE](https://formspree.io/f/TWOJ_KOD_FORMSPREE)"