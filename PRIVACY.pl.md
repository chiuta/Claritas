# Claritas — Polityka prywatności

**Wersja 1.10.2 · Ostatnia aktualizacja: 18 Nov 2026** · English · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · [Português](PRIVACY.pt.md) · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Tekst źródłowy. Tłumaczenia są wspomagane maszynowo i nie zostały jeszcze sprawdzone przez rodzimych użytkowników języka; w razie rozbieżności wiążący jest tekst angielski.

Claritas to darmowe rozszerzenie ułatwień dostępu o otwartym kodzie (MIT). **Nie ma telemetrii, analityki, kont ani własnych serwerów.** Ten dokument dokładnie opisuje, co przechowuje, oraz nieliczne przypadki, w których Twoja przeglądarka (nie Claritas) łączy się ze stroną trzecią.

## Co przechowuje Claritas
Wszystko jest zapisywane w magazynie rozszerzenia w Twojej przeglądarce (`storage.local`):
- Twoje ustawienia, profile i reguły dla poszczególnych witryn;
- opcjonalne funkcje, które włączasz: lista czytelnicza i notatki, Twój CSS dla poszczególnych witryn, importowany plik słownika, zakreślenia.

Zrzuty ekranu i nagrania ekranu są tworzone w przeglądarce i zapisywane bezpośrednio w folderze Pobrane. Claritas nigdy ich nie wysyła.

Wszystko to możesz wyeksportować lub usunąć z poziomu okna podręcznego albo usuwając rozszerzenie.

## Co czyta Claritas
Aby wykonywać swoją pracę (poprawiać kontrast, czytać na głos, przeprowadzać audyt itd.), skrypt treści czyta odwiedzane przez Ciebie strony **wewnątrz Twojej przeglądarki**. Claritas nigdzie nie wysyła treści stron. Przycisk „Co opuszcza przeglądarkę?” w panelu modułów opcjonalnych czyta własny kod rozszerzenia i wymienia każde znalezione wywołanie sieciowe, abyś mógł to sam sprawdzić.

Aby oszacować kontrast tekstu umieszczonego na obrazie tła, skrypt treści może zdekodować ten obraz lokalnie (mały canvas), gdy jest to obraz `data:`/`blob:` lub pochodzi z tej samej witryny co strona (zwykle jest już w pamięci podręcznej przeglądarki). Obrazy z innych witryn nigdy nie są pobierane przez Claritas, a żadne informacje o obrazie nie są przechowywane ani wysyłane.

## Przypadki, w których dane mogą opuścić przeglądarkę
Nigdy nie są one domyślnie włączone albo następują tylko po Twojej wyraźnej akcji:
1. **Przycisk definicji**: otwiera dexonline.ro lub Wiktionary w nowej karcie, tylko po jego naciśnięciu. Te witryny widzą wtedy wyszukiwane przez Ciebie słowo.
2. **Sterowanie głosem i napisy na żywo (Chrome)**: usługa rozpoznawania mowy przeglądarki przetwarza dźwięk na warunkach Google. Firefox nie ma takiej usługi.
3. **Synchronizacja ustawień (domyślnie wyłączona)**: używa własnego `storage.sync` przeglądarki, który synchronizuje dostawca przeglądarki. Obejmuje tylko ustawienia i reguły dla witryn, nigdy słownik, notatki, zrzuty ekranu ani nagrania.
4. **AI na urządzeniu (domyślnie wyłączone)**: korzysta z Prompt API w Chrome z modelem już obecnym na Twoim komputerze. Claritas nie wysyła tekstu stron na żaden serwer; Chrome może pobrać własny model, co jest zachowaniem Chrome.
5. **Pakiety opcjonalne** (`-ocr`, `-axe`, `-pdf`) są dołączone i działają lokalnie; nie wysyłają żadnych żądań.

## Uprawnienia
- `storage`: zapisywanie Twoich ustawień.
- Dostęp do wszystkich witryn (skrypt treści na `<all_urls>`, wszystkie ramki): wymagany, aby stosować poprawki kontrastu, motywy i narzędzia na każdej stronie, na której zdecydujesz się z nich korzystać. Rozszerzenie można wyłączyć globalnie lub dla danej witryny.

## Dzieci
Claritas nie zbiera danych osobowych od nikogo, także od dzieci.

## Zmiany
Zmiany tej polityki pojawiają się w tym pliku i w historii repozytorium: https://github.com/chiuta/Claritas

## Kontakt
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
