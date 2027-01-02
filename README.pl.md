# Veil

[![Wersja 0.25.1](badges/pl/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Testy 187/187](badges/pl/total.svg)](#bezpieczeństwo-i-przejrzystość) [![Testy osobne 5/5](badges/pl/separate.svg)](#bezpieczeństwo-i-przejrzystość) [![Bezpieczeństwo i prywatność 8/8](badges/pl/checks.svg)](#bezpieczeństwo-i-przejrzystość) [![macOS Notaryzacja Apple](badges/pl/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Raporty Podpisane](badges/pl/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[Kontrole dewelopera i historia wersji](#bezpieczeństwo-i-przejrzystość)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · **Polski** · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Podręcznik użytkownika](https://suteki.github.io/veil/0.25.1/pl/)** · [Pobierz na Maca](https://github.com/Suteki/veil/releases) · [Informacje o wydaniu · 0.25.1](NOTES.pl.md)

**Veil** to aplikacja na macOS, która pomaga ukryć wewnętrzne nazwy i udostępnić agentowi AI tylko potrzebny mu kod.

Wybierz pliki Swift lub TypeScript z pojedynczego kommitu w Git. Veil tworzy osobny kopię na Twoim Macu i zastępuje nazwy plików, funkcji i zmiennych aliasami. Gdy agent zwraca edycje, Veil przywraca oryginalne nazwy do sprawdzenia. Ty decydujesz, co wchodzi do repozytorium.

Veil działa samodzielnie. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) dodaje monitorowanie sesji, snappy i cofnięcie.

[GateCheck](https://github.com/Suteki/gatecheck) sprawdza ustawienia zabezpieczeń macOS, DNS i repozytoria Git bez wprowadzania zmian.

[Pierwsze uruchomienie](#zacznij-od-sprawdzenia-prywatności) · [Przykłady zastosowań](#udostępnianie-kodu-do-przeglądu) · [Wypróbuj Moonpost](#wypróbuj-zmianę-którą-możesz-cofnąć) · [Veil + Guard](#ochrona-sesji-za-pomocą-guard) · [CLI / MCP](#terminal-i-mcp)

![Wybór jednego pliku, ukrywanie go, sprawdzenie mnożnika i przygotowanie przekazania](media/veil-flow-pl.gif)

*Moonpost to fikcyjna firma kurierska. Na rzeczywistych ekranach Veil widać lokalne zmiany plików i symulację odbioru sesji przez Guard. Możesz powtórzyć ten przykład bez wysyłania kodu do modelu.*

**Żadna automatyczna kontrola nie gwarantuje prywatności w 100%.** Przed wysłaniem samodzielnie sprawdź każdy plik i treść zadania. Lokalny agent z dostępem do oryginalnego folderu nadal może odczytać jego zawartość.

Dane Moonpost są fikcyjne, w tym identyfikatory sesji i kart.

## Zacznij od sprawdzenia prywatności

Na Macu z układem Apple i systemem macOS 14 lub nowszym otwórz podpisany i poświadczony obraz DMG. Przeciągnij **Veil** do folderu Aplikacje i otwórz program. Na [ekranie głównym](media/veil-home-pl.png) możesz osobno uruchomić **kontrolę prywatności** przed utworzeniem kopii. Język zmienisz w menu globusa na pasku narzędzi.

Jeśli starsza wersja nie znajduje aktualizacji, zapisz słowniki i zamknij Veil. Pobierz DMG z tego wydania, zastąp Veil w folderze Aplikacje i otwórz ponownie. Kolejne aktualizacje instaluj w aplikacji.

- Wybierz folder, aby w nim zostały uwzględnione bieżące pliki, ukryte elementy oraz lokalne edycje. Wybierz lokalną gałąź Git, aby sprawdzić pliki w niej zapisane. Opcja gałęzi nie uwzględnia niezapisanych edycji.
- Dodaj prywatne terminy, takie jak nazwa produktu. Otwórz znalezienie, aby je sprawdzić lokalnie. Sprawdź pliki pominięte i ograniczenia, nawet jeśli skan nie wykrył nic.
- Eksportuj wybrane sekcje lub podsumowanie jako raport w formacie PDF lub TXT. Przeczytaj raport przed jego udostępnieniem. Ukończenie kontroli nie świadczy o bezpiecznym projekcie.

**Kontrola prywatności → Wykluczenia projektu → Uwzględnij reguły .gitignore**

Reguły dotyczą też podfolderów i plików śledzonych przez Git. Odznacz tę opcję, aby sprawdzić również te pliki.

![Wykluczenia projektu](media/veil-exclusions-pl.png)

`veil --no-gitignore audit ./`

![Cztery pliki zaznaczone po dodaniu Moonpost do lokalnego wyszukiwania](media/veil-audit-pl.png)

## Udostępnianie kodu do przeglądu

**Czy w ostatnich zmianach pojawia się nazwa klienta?** Uruchom [kontrolę prywatności](media/veil-audit-pl.png) dla folderu, podając nazwę klienta jako szukaną frazę. Powtórz dla gałęzi. Wynik tylko w folderze może wskazywać na niezatwierdzoną zmianę. Sprawdź obie listy pominiętych plików.

**Wzór na rabat jest poufny.** Przeczytaj [zamaskowaną kopię](media/veil-compare-pl.png). Jeśli `0.17` ujawnia ustaloną stawkę, pomiń wzór. Przygotuj osobny test z fikcyjnymi stawkami i sprawdź też treść polecenia.

**Potrzebuję dwóch niezależnych propozycji.** Z tego samego commitu utwórz osobne kopie dla [Codex i Claude Code](media/veil-agents-pl.png). Zachowaj słownik każdej kopii. Przywróć nazwy i przetestuj obie propozycje tym samym zestawem testów.

**Ktoś poprawił plik podczas pracy agenta.** [Przejrzyj zmiany](media/veil-review-pl.png) i zapisz propozycję osobno. Porównaj ją z aktualnym plikiem i przenieś tylko brakującą zmianę, aby zachować wcześniejszą poprawkę.

**Wiersze wyglądają identycznie. Co się zmieniło?** Podczas przeglądu włącz opcję **Pokaż białe znaki**. Kropka oznacza spację, ⇥ tabulator, a ↵ koniec wiersza. Przed przyjęciem zmiany sprawdź kody Unicode. Oznaczenia pojawiają się tylko w podglądzie.

![Przed udostępnieniem · Raport prywatności](media/veil-compare-pl.png)

[Zasady maskowania · Obsługa numerów](media/veil-policy-pl.png)

## Bezpieczeństwo i przejrzystość

**0.25.1 · 2027-01-02** · Wszystkie testy (187) zakończyły się powodzeniem. Dotyczy to również 5 testów pominiętych za pierwszym razem i uruchomionych osobno. Tabela zawiera pierwotne wyniki z podpisanych raportów.

Deweloper podpisuje podsumowanie testów, prób obciążeniowych oraz kontroli bezpieczeństwa i prywatności tego instalatora. Pominięte testy są liczone oddzielnie.

Kontrole dewelopera dotyczą tylko wskazanych kompilacji i scenariuszy. Nie obejmują treści szyfrowanego ruchu i nie wykluczają przesyłania danych w innych sytuacjach. Nie stanowią niezależnej certyfikacji.

| Wersja | Kompilacja | Testy · zaliczone | Pominięte | Bezpieczeństwo i prywatność | Raporty |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### Tryb offline

Otwórz **Veil → Bezpieczeństwo i prywatność**, aby zobaczyć, co pozostaje na Twoim Macu, kiedy aplikacja się połączy, oraz jak sprawdzić wersję zainstalowaną. Włącz tryb **offline**, aby zatrzymać sprawdzanie aktualizacji, pobieranie plików, analizę integralności odległej i zwrot informacji. Możesz nadal sprawdzić podpis lokalny. Agent z dostępem do oryginalnego projektu może nadal go odczytać.

Włącz to osobno w każdej aplikacji. Nie izoluje innych agentów, przeglądarków ani usług systemowych. Wyłącz to, aby ponownie otrzymywać aktualizacje.

![Tryb offline](media/veil-privacy-pl.png)

### Zweryfikuj instalator

Pobierz DMG i `veil-privacy-0.25.1.zip` z tego samego wydania. Rozpakuj ZIP w pustym folderze i umieść w nim DMG. Potwierdź odcisk klucza publicznego innym zaufanym kanałem. Wykonaj polecenia w tym folderze w Terminalu. Przerwij, jeśli którakolwiek kontrola się nie powiedzie.

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[Dostępność](media/veil-accessibility-pl.png)

## Wypróbuj zmianę, którą możesz cofnąć

Zadaniem jest zwiększenie rezerwy paliwa dla lotu Moonpost z 5% do 8%. Agent potrzebuje tylko `Reserve.swift`. Dane kontaktowe oraz adresy dyspanserów można pominąć.

[Pobierz siedem plików przykładowych](examples/moonpost.zip) i postępuj z [lokalnym ustawieniem Git](examples/README.md#polski). Użyj nowego katalogu poza istniejącymi repozytoriami.

1. Odczytaj `flight/reserve` z użyciem `Moonpost` jako wyrażenia niestandardowego. Cztery z siedmiu plików powinny zostać zaznaczone.
2. Otwórz tę gałąź do ukrywania. [Wybierz tylko `Reserve.swift`](media/veil-scope-pl.png), wybierz **Per Agent → Antigravity** i włącz **Ultra**. Brak agenta zostanie uruchomiony przez to ustawienie.
3. [Porównaj obie wersje](media/veil-compare-pl.png) w Veil. Nazwy `landingReserve`, `usableFuel` i `safetyMargin` nie powinny występować w [zamaskowanej kopii](media/veil-ultra-pl.png). Mnożnik powinien pozostać widoczny.
4. Eksportuj do nowego folderu poza repozytorium. W eksportowanym pliku Swift zmień tylko `0.05` na `0.08` za pomocą edytora tekstu.
5. Wybierz **Sprawdź edycje**. Przeczytaj różnicę z oryginalnymi nazwami, zaznacz `Reserve.swift` i wybierz **Zapisz oddzielnie…**. Porównaj zapisany projekt z oryginalnym. W repozytorium powinno nadal być `0.05`.

![Przeglądanie zaproponowanego zmiany z nazwami funkcji przywróconymi](media/veil-review-pl.png)

## Porównaj trzy propozycje

Użyj **Per Session**, aby uzyskać nową listę aliasów podczas każdej sesji. Wybierz **Per Agent**, aby każdy odbiorca otrzymał osobny zestaw i słownik. Zachowuj każdą propozycję z osobnym słownikiem. Zapisz szyfrowane kopiowanie słowników przed zakończeniem sesji lub przekazaniem pracy.

![Oddzielne kopiowe dla Codex, Claude Code i Antigravity](media/veil-agents-pl.png)

Przykład przypisuje 7% do Codex, 9% do Claude Code i 8% do Antigravity. Są to testowe dane wejściowe. Porównaj propozycje względem tego samego wstępnej kommitu. Wybierz zmianę o 8% i uruchom testy projektu przed zatwierdzeniem.

**Narzędzia → Porównaj agentów** · Odśwież obie kopie, wybierz dwóch agentów i odfiltruj rozbieżne zmiany lub pliki zmienione tylko przez jednego agenta. Sprawdź przywrócone nazwy i pokaż białe znaki. Brak kopii nie oznacza braku zmian. Porównanie tylko odczytuje pliki. Wróć do wybranej kopii, ponownie sprawdź poprawki i zatwierdź wybrane zmiany w planie projektu.

![Porównaj agentów](media/veil-choices-pl.gif)

### Czy tryb Ultra zużywa mniej tokenów?

Otwórz [porównanie tokenów](media/veil-tokens-pl.png). Porównaj Ultra z standardowym maskowaniem **i** oryginalne. Krótsze aliasy mogą zmniejszyć koszty maskowania, ale nawet mały plik może wymagać więcej tokenów niż oryginalny. Liczby różnią się w zależności od tokenizera i aliasów. Nie są to miary kosztów dostawcy ani jakości odpowiedzi.

![Nowe aliasy · Szacowana liczba tokenów](media/veil-tokens-pl.png)

[Porównaj agentów](media/veil-proposals-pl.png)

## Ochrona sesji za pomocą Guard

1. Otwórz zgodne wersje obu aplikacji w tym samym użytkowniku macOS. Przygotuj kopię zaszyfrowaną poza repozytorium źródłowym.
2. Wybierz **Zabezpiecz tę sesję przy użyciu Guard**. Oczekuj na potwierdzenie i porównaj ID sesji w Agent Pulse. Sprawdź stan snaptu przed zależnościem od odbudowy.
3. Aby przekazać [handoff](media/veil-guard-pl.png), zapisz najpierw inne aktywne słowniki. Wybierz **Przekaz do Guard**. Odbierający program wykorzystuje kopię i aliasy. Sprawdź ponownie swój wybór. Uprawnienie do zapisu nie przenosi się.
4. Przeglądaj zaproponowane zmiany w Guard. Sprawdź ścieżki i zrób kopię zapasową przed zatwierdzeniem zapisu, lub zapisz osobno. Jeśli miejsce jest ograniczone lub oryginalny plik został zmieniony, zatrzymaj się i przeprowadź ponowną ocenę.

![Ochrona sesji za pomocą Guard](media/veil-guard-pl.png)

[Gościnny macOS · Guard](media/veil-guest-pl.png)

## Terminal i MCP

Z folderu Moonpost, po utworzeniu gałęzi demo, uruchom te lokalne sprawdzenia.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

Przykład w CLI wykorzystuje wbudowane reguły i flagi trzech plików. Czwarty trafienie w szkicu pochodzi z dodania nazwy `Moonpost`.

Użyj `"$veil" --help` do wyboru zakresu, zarządzania pakietami z szyfrowaniem, przeglądania propozycji, zgłaszania problemów i odbudowy. Interfejs wiersza polecenia (CLI) przechowuje oddzielne rekordy sesji od aplikacji. Konfiguracja podstawowego MCP nie udziela dostępu do dowolnych folderów.

W Guard otwórz **Ustawienia → Diagnostyka → Skonfiguruj MCP** i skonfiguruj Guard oraz Veil oddzielnie dla tego samego klienta. Uruchom go ponownie i sprawdź `guard_status` oraz `veil_status`. Aby przekazać sesję z ochroną, włącz **Zabezpieczone zadania z zatwierdzeniem** na obu serwerach, ponownie uruchom klienta i sprawdź `guard_preflight` oraz `veil_connected`.

W przypadku Antigravity, Claude Code, Gemini CLI lub Kiro polecenie `veil run` przygotowuje jednorazowe przekazanie. Przed zatwierdzeniem sprawdź kod, odbiorcę, zamaskowane zadanie i pliki. Żądanie wygasa po 120 sekundach bez odpowiedzi. Anuluj każde nieoczekiwane żądanie.

![Wskazówka · Codex CLI](media/veil-prompt-pl.png)

![veil --help](media/cli.png)

## Contynuuj po przerwie

Użyj **Health Check**, aby sprawdzić Git, lokalne zasady, tokenizator i możliwość odzyskania przed długim zadaniem. W **Tools → Masking policy → Advanced privacy** wybierz, jak są przypisywane imiona. Nowa przygotowanie generuje nowe aliasy. Otwórz ponownie istniejącą sesję, aby zachować jej słownik.

W **Narzędzia → Zarządzaj danymi…**, eksportuj skrzynię i zachowaj klucz osobno. Sprawdź archiwum przed usunięciem danych. Jeśli sesja została przerwana, ponownie otwórz potwierdzenie sesji i sprawdź kommit i workspace przed zaimportowaniem edytów.

![Zarządzaj danymi · Sejf Veil](media/veil-vault-pl.png)

## Limity i odbudowa

- Ten workflow dotyczy wybranych plików Swift i TypeScript z jednego kommitu. Historia Git, pliki niepowiązane oraz pliki multimedialne nie są uwzględniane w kopiowaniu ukrytym. Nigdy nie przesyłaj słownika, oryginalnego porównania, ścieżek lokalnych ani nieprzeglądanych instrukcji wraz z kopią.
- Nazy mogą się zmieniać, podczas gdy struktura, liczby, zależności i zachowanie pozostają zidentyfikowalne. Kod ukryty może nie kompilować się. Sprawdź ponownie odtworzony kod i przetestuj go lokalnie.
- Katalog z maską nie może izolować procesu od pozostałej części Maca. W przypadku, gdy izolacja jest istotna, użyj osobnego gościa z dostępem tylko do sprawdzonej kopii.
- Przegubiona słownik może sprawić, że nie będzie możliwe odbudowanie oryginalnych nazw.

![Odzyskaj zmiany · Reguły odzyskiwania](media/veil-rules-pl.png)
