# Veil 0.25.0

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · **Polski** · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[Podręcznik użytkownika](https://suteki.github.io/veil/0.25.0/pl/)** · [README](README.pl.md)

Veil przygotowuje kopię wybranych plików Swift i TypeScript z jednego commita w Git. Przekazuje agentowi kopię z ukrytymi danymi, a następnie umożliwia sprawdzenie jego edytów z powrotem do oryginalnych nazw plików.

## Nowości w wersji 0.25.0

- **Kategorie** · **Wykluczenia projektu** → **Zastosuj i skanuj** · Jedna reguła w wierszu. Wykluczenia są zapisywane na tym Macu dla wybranego folderu i jego gałęzi. W raporcie kod taki jak F00001 zastępuje ścieżkę pliku. Wyszukaj go w wynikach tego skanowania. Po kolejnym skanowaniu kody mogą się zmienić.
- Przekaż agentowi tylko sprawdzoną kopię. Potwierdź ochronę Guard osobno dla każdej sesji. Po aktualizacji uruchom klienta ponownie lub połącz ponownie MCP.
- **Narzędzia → Porównaj agentów** · Odśwież obie kopie, wybierz dwóch agentów i odfiltruj rozbieżne zmiany lub pliki zmienione tylko przez jednego agenta. Sprawdź przywrócone nazwy i pokaż białe znaki. Brak kopii nie oznacza braku zmian. Porównanie tylko odczytuje pliki. Wróć do wybranej kopii, ponownie sprawdź poprawki i zatwierdź wybrane zmiany w planie projektu.

Jeśli starsza wersja nie znajduje aktualizacji, zapisz słowniki i zamknij Veil. Pobierz DMG z tego wydania, zastąp Veil w folderze Aplikacje i otwórz ponownie. Kolejne aktualizacje instaluj w aplikacji.

## Kontrole bezpieczeństwa i prywatności

**Testy** · 179 zaliczone · 5 pominięte

**Bezpieczeństwo i prywatność** · 8/8 · `veil-privacy-0.25.0.zip`

## Wybierz, co chcesz podzielić

- Odczytaj folder lub lokalną gałąź w poszukiwaniu szczegółów zabezpieczających. Dodaj terminy projektu i eksportuj raport w formacie PDF lub TXT.
- Wybierz tylko pliki potrzebne do zadania. Generuj nowe aliasy w każdej sesji lub używaj oddzielnych słowników dla każdego agenta. Porównaj oszacowania tokenów Ultra z oryginalnym i standardowym ukrywaniem.
- Zbadaj zadanie wyjściowe i kod. Przeglądaj zaproponowane zmiany lokalnie i zapisz je osobno przed decyzją, co do kommitowania.
- Używaj Veil samodzielnie lub połącz z AI Integrity Guard dla snapshotów i cofnięć.

## Kontrolowanie działającego zadania

- Odczytywanie repozytorium, skanowanie szczegółów prywatnych i przygotowywanie kopii pokazuje bieżącą fazę, spinner oraz upływ czasu. Aby przerwać, naciśnij Cancel lub klawisz Esc, aby opuścić przegląd. Wynik pozwolony pozwala na ponowne otwarcie zamkniętego panelu lub zastąpienie nowszego wyboru.
- Okno CLI i MCP pokazuje czas pozostałego. Veil odrzuca żądanie z ukrytym kontekstem po 120 sekundach bez zatwierdzenia lub gdy klient MCP rozłączy się.
- Po zakończeniu agenta, poczekaj na zakończenie jego procesu przed ponownym użyciem folderu. Przed rozpoczęciem kolejnego chronionego uruchomienia sprawdź połączenie z Guard.

## Zacznij od eksperymentu

Użyj [siedmiu plików Moonpost](examples/moonpost.zip), aby sprawdzić gałąź, zamaskować jedno obliczenie i porównać trzy propozycje. Z przewodnika dowiesz się, jak zachować słownik, przekazać sesję i zapisać propozycję bez zmiany źródła.

## Języki

Interfejs, ostrzeżenia, raporty, instrukcje i demonstracje Moonpost są dostępne w wszystkich 15 językach. Użyj linków na górze tej strony, aby zmienić język.

## Zainstaluj

Użyj podpisanego DMG dla Apple Silicon z macOS 14 lub nowszego. Aplikacja również wykorzystuje DMG do automatycznych aktualizacji. ZIP zawiera tę samą aplikację do ręcznego zainstalowania. Aby zweryfikować dyskowy obraz, pobierz `SHA256SUMS` do tej samej folderu i uruchom poniższy komendę tam.

```sh
grep '  Veil-0.25.0-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Żadne skanowanie nie gwarantuje prywatności w 100%. Przed udostępnieniem samodzielnie sprawdź zamaskowany kod i treść zadania.
