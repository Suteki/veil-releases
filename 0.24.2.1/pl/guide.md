# Veil · 0.24.2.1

[Podręcznik użytkownika](https://suteki.github.io/veil/0.24.2.1/pl/) · [Pobierz na Maca](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### Pierwsze kroki

- [Przegląd](#overview)
- [Zacznij od sprawdzenia prywatności](#install)
- [Udostępnianie kodu do przeglądu](#cases)
- [Limity i odbudowa](#limits)

### Przykładowy projekt

- [Moonpost · Git](#moonpost-git)
- [Wypróbuj zmianę, którą możesz cofnąć](#moonpost)
- [Porównaj trzy propozycje](#compare)

### Instrukcje

- [Demo · Maskowanie i przywracanie](#v-demo)
- [Kontrola prywatności · Powody pominięcia](#v-audit)
- [Gałąź i pliki · Zależności](#v-scope)
- [Zasady maskowania · Obsługa numerów](#v-numbers)
- [Nowe aliasy · Szacowana liczba tokenów](#v-rotation)
- [Przed udostępnieniem · Raport prywatności](#v-export)
- [Na agenta · Porównaj agentów](#v-recipients)
- [Kopia dla innego agenta · ZIP](#v-zip)
- [Wskazówka · Codex CLI](#v-codex)
- [Chroń tę sesję w Guard](#v-guard)
- [Gościnny macOS · Guard](#v-guest)
- [Odzyskaj zmiany · Reguły odzyskiwania](#v-return)
- [Pokaż białe znaki](#review-changes)
- [Przegląd planu projektu · Cofnij](#v-apply)
- [Wznów sesję · Zaszyfrowany sejf](#v-recovery)
- [Zarządzaj danymi · Sejf Veil](#v-vault)
- [Diagnostyka · Raporty](#v-diagnostics)
- [Całkowita autentyczność aplikacji · Aktualizacje Veil](#v-updates)
- [Ochrona sesji za pomocą Guard](#connected)
- [Contynuuj po przerwie](#recovery)

### Informacje techniczne

- [Skróty i ustawienia](#shortcuts)
- [Dostępność](#accessibility)
- [Terminal i MCP](#terminal)
- [Poradnik CLI](#cli-reference)
- [Narzędzia MCP](#mcp-tools)
- [Tryb offline](#offline)
- [Kontrolowanie działającego zadania](#cancel)
- [Informacje o wersji](#release)

<a id="overview"></a>

## Przegląd

**Veil** to aplikacja na macOS, która pomaga ukryć wewnętrzne nazwy i udostępnić agentowi AI tylko potrzebny mu kod.

Wybierz pliki Swift lub TypeScript z pojedynczego kommitu w Git. Veil tworzy osobny kopię na Twoim Macu i zastępuje nazwy plików, funkcji i zmiennych aliasami. Gdy agent zwraca edycje, Veil przywraca oryginalne nazwy do sprawdzenia. Ty decydujesz, co wchodzi do repozytorium.

Veil działa samodzielnie. [AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/pl/) dodaje monitorowanie sesji, snappy i cofnięcie.

[GateCheck](https://github.com/Suteki/gatecheck) sprawdza ustawienia zabezpieczeń macOS, DNS i repozytoria Git bez wprowadzania zmian.

![Wybór jednego pliku, ukrywanie go, sprawdzenie mnożnika i przygotowanie przekazania](../media/veil-flow-pl.gif)

*Moonpost to fikcyjna firma kurierska. Na rzeczywistych ekranach Veil widać lokalne zmiany plików i symulację odbioru sesji przez Guard. Możesz powtórzyć ten przykład bez wysyłania kodu do modelu.*

**Żadna automatyczna kontrola nie gwarantuje prywatności w 100%.** Przed wysłaniem samodzielnie sprawdź każdy plik i treść zadania. Lokalny agent z dostępem do oryginalnego folderu nadal może odczytać jego zawartość.

<a id="install"></a>

## Zacznij od sprawdzenia prywatności

[Pobierz na Maca · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

Jeśli starsza wersja Veil nie może się zaktualizować, zainstaluj aktualną wersję ręcznie jeden raz. Zapisz słowniki, zamknij Veil i zastąp aplikację w folderze Aplikacje. Otwórz ją ponownie i sprawdź wersję.

Ponowne uruchomienie przywraca aktywne okno tego samego konta macOS. CLI i MCP mogą działać równolegle.

Na Macu z układem Apple i systemem macOS 14 lub nowszym otwórz podpisany i poświadczony obraz DMG. Przeciągnij **Veil** do folderu Aplikacje i otwórz program. Na [ekranie głównym](../media/veil-home-pl.png) możesz osobno uruchomić **kontrolę prywatności** przed utworzeniem kopii. Język zmienisz w menu globusa na pasku narzędzi.

![Veil](../media/veil-home-pl.png)

- Wybierz folder, aby w nim zostały uwzględnione bieżące pliki, ukryte elementy oraz lokalne edycje. Wybierz lokalną gałąź Git, aby sprawdzić pliki w niej zapisane. Opcja gałęzi nie uwzględnia niezapisanych edycji.
- Dodaj prywatne terminy, takie jak nazwa produktu. Otwórz znalezienie, aby je sprawdzić lokalnie. Sprawdź pliki pominięte i ograniczenia, nawet jeśli skan nie wykrył nic.
- Eksportuj wybrane sekcje lub podsumowanie jako raport w formacie PDF lub TXT. Przeczytaj raport przed jego udostępnieniem. Ukończenie kontroli nie świadczy o bezpiecznym projekcie.

![Kontrola prywatności](../media/veil-scan-pl.png) ![Kontrola prywatności · Powody pominięcia](../media/veil-audit-pl.png)

<a id="cases"></a>

## Udostępnianie kodu do przeglądu

**Czy w ostatnich zmianach pojawia się nazwa klienta?** Uruchom [kontrolę prywatności](../media/veil-audit-pl.png) dla folderu, podając nazwę klienta jako szukaną frazę. Powtórz dla gałęzi. Wynik tylko w folderze może wskazywać na niezatwierdzoną zmianę. Sprawdź obie listy pominiętych plików.

![Kontrola prywatności · Powody pominięcia](../media/veil-audit-pl.png)

**Wzór na rabat jest poufny.** Przeczytaj [zamaskowaną kopię](../media/veil-compare-pl.png). Jeśli `0.17` ujawnia ustaloną stawkę, pomiń wzór. Przygotuj osobny test z fikcyjnymi stawkami i sprawdź też treść polecenia.

![Przegląd i utwórz… → Porównaj → Pokaż oryginał](../media/veil-compare-pl.png)

**Potrzebuję dwóch niezależnych propozycji.** Z tego samego commitu utwórz osobne kopie dla [Codex i Claude Code](../media/veil-agents-pl.png). Zachowaj słownik każdej kopii. Przywróć nazwy i przetestuj obie propozycje tym samym zestawem testów.

![Na agenta · Porównaj agentów](../media/veil-agents-pl.png)

**Ktoś poprawił plik podczas pracy agenta.** [Przejrzyj zmiany](../media/veil-review-pl.png) i zapisz propozycję osobno. Porównaj ją z aktualnym plikiem i przenieś tylko brakującą zmianę, aby zachować wcześniejszą poprawkę.

![Odzyskaj zmiany](../media/veil-review-pl.png)

<a id="limits"></a>

## Limity i odbudowa

- Ten workflow dotyczy wybranych plików Swift i TypeScript z jednego kommitu. Historia Git, pliki niepowiązane oraz pliki multimedialne nie są uwzględniane w kopiowaniu ukrytym. Nigdy nie przesyłaj słownika, oryginalnego porównania, ścieżek lokalnych ani nieprzeglądanych instrukcji wraz z kopią.
- Nazy mogą się zmieniać, podczas gdy struktura, liczby, zależności i zachowanie pozostają zidentyfikowalne. Kod ukryty może nie kompilować się. Sprawdź ponownie odtworzony kod i przetestuj go lokalnie.
- Katalog z maską nie może izolować procesu od pozostałej części Maca. W przypadku, gdy izolacja jest istotna, użyj osobnego gościa z dostępem tylko do sprawdzonej kopii.
- Przegubiona słownik może sprawić, że nie będzie możliwe odbudowanie oryginalnych nazw.

![Zasady maskowania](../media/veil-policy-pl.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[Pobierz siedem przykładowych plików](../examples/moonpost.zip)

Zespół dostaw na Księżycu chce zwiększyć rezerwę paliwa na lądowanie z 5% do 8%. Archiwum ZIP zawiera przykładowy kod Swift i TypeScript, konfigurację oraz fikcyjne dane kontaktowe z zarezerwowanymi domenami. Nie ma w nim danych logowania ani historii Git.

Rozpakuj archiwum w nowym folderze poza istniejącymi repozytoriami. Upewnij się, że Git jest zainstalowany. W Terminalu przejdź do folderu `Moonpost` i wykonaj poniższe polecenia. Dane testowego autora dotyczą tylko tego commita.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![Gałąź i pliki](../media/veil-scope-pl.png)

<a id="moonpost"></a>

## Wypróbuj zmianę, którą możesz cofnąć

Zadaniem jest zwiększenie rezerwy paliwa dla lotu Moonpost z 5% do 8%. Agent potrzebuje tylko `Reserve.swift`. Dane kontaktowe oraz adresy dyspanserów można pominąć.

[Pobierz siedem plików przykładowych](../examples/moonpost.zip) i postępuj z [lokalnym ustawieniem Git](#moonpost-git). Użyj nowego katalogu poza istniejącymi repozytoriami.

1. Odczytaj `flight/reserve` z użyciem `Moonpost` jako wyrażenia niestandardowego. Cztery z siedmiu plików powinny zostać zaznaczone.

   ![1 · Kontrola prywatności · Powody pominięcia](../media/veil-audit-pl.png)

2. Otwórz tę gałąź do ukrywania. [Wybierz tylko `Reserve.swift`](../media/veil-scope-pl.png), wybierz **Per Agent → Antigravity** i włącz **Ultra**. Brak agenta zostanie uruchomiony przez to ustawienie.

   ![2 · Gałąź i pliki](../media/veil-scope-pl.png)

3. [Porównaj obie wersje](../media/veil-compare-pl.png) w Veil. Nazwy `landingReserve`, `usableFuel` i `safetyMargin` nie powinny występować w [zamaskowanej kopii](../media/veil-ultra-pl.png). Mnożnik powinien pozostać widoczny.

   ![3 · Przegląd i utwórz… → Porównaj → Pokaż oryginał](../media/veil-compare-pl.png)

4. Eksportuj do nowego folderu poza repozytorium. W eksportowanym pliku Swift zmień tylko `0.05` na `0.08` za pomocą edytora tekstu.

   ![4 · Ultra · Nowe aliasy · Szacowana liczba tokenów](../media/veil-ultra-pl.png)

5. Wybierz **Sprawdź edycje**. Przeczytaj różnicę z oryginalnymi nazwami, zaznacz `Reserve.swift` i wybierz **Zapisz oddzielnie…**. Porównaj zapisany projekt z oryginalnym. W repozytorium powinno nadal być `0.05`.

   ![5 · Odzyskaj zmiany](../media/veil-review-pl.png)

<a id="compare"></a>

## Porównaj trzy propozycje

Użyj **Per Session**, aby uzyskać nową listę aliasów podczas każdej sesji. Wybierz **Per Agent**, aby każdy odbiorca otrzymał osobny zestaw i słownik. Zachowuj każdą propozycję z osobnym słownikiem. Zapisz szyfrowane kopiowanie słowników przed zakończeniem sesji lub przekazaniem pracy.

![Na agenta · Porównaj agentów](../media/veil-agents-pl.png)

Przykład przypisuje 7% do Codex, 9% do Claude Code i 8% do Antigravity. Są to testowe dane wejściowe. Porównaj propozycje względem tego samego wstępnej kommitu. Wybierz zmianę o 8% i uruchom testy projektu przed zatwierdzeniem.

![Odzyskaj zmiany](../media/veil-review-pl.png)

### Czy tryb Ultra zużywa mniej tokenów?

Otwórz [porównanie tokenów](../media/veil-tokens-pl.png). Porównaj Ultra z standardowym maskowaniem **i** oryginalne. Krótsze aliasy mogą zmniejszyć koszty maskowania, ale nawet mały plik może wymagać więcej tokenów niż oryginalny. Liczby różnią się w zależności od tokenizera i aliasów. Nie są to miary kosztów dostawcy ani jakości odpowiedzi.

![Nowe aliasy · Szacowana liczba tokenów](../media/veil-tokens-pl.png)

<a id="v-demo"></a>

## Demo · Maskowanie i przywracanie

Wypróbuj cały proces bez modelu we wbudowanej demonstracji. Projekt Moonpost do pobrania zawiera inne zadanie.

1. **Demo → Podgląd kopii** · `Reserve.swift`

   ![1 · Veil](../media/veil-home-pl.png) ![1 · Gałąź i pliki](../media/veil-scope-pl.png)

2. **Przegląd i utwórz… → Porównaj → Utwórz kopię** · Potwierdź podgląd, utwórz folder i zamień wyłącznie `+` na `-` w wyeksportowanym pliku Swift.

   ![2 · Przegląd i utwórz… → Porównaj → Pokaż oryginał](../media/veil-compare-pl.png)

3. **Sprawdź edycje → Zapisz oddzielnie…** Wybierz folder, który można zmienić, poza źródłem i kopią agenta.

   ![3 · Odzyskaj zmiany](../media/veil-review-pl.png)

4. **Otwórz wynik** · Porównaj oba pliki. W zapisanej propozycji powinien zmienić się tylko operator. Przykładowe repozytorium nadal zawiera `+`.

   ![4 · Otwórz wynik](../media/veil-saved-pl.png)

<a id="v-audit"></a>

## Kontrola prywatności · Powody pominięcia

Wykonaj dwa sprawdzenia z tymi samymi hasłami. Wynik tylko w folderze może pochodzić z ignorowanego pliku lub zmian poza commitem.

1. **Narzędzia → Kontrola prywatności → Katalog** · Zawiera pliki ukryte, edycje lokalne oraz pliki ignorowane przez Git. Pomina metadane .git.

   ![1 · Veil](../media/veil-home-pl.png)

2. **Gałąź Git** · Sprawdza punkt jednej lokalnej gałęzi bez przekazywania gałęzi. Nie uwzględnia historii i lokalnych edycji.

3. **Dodatkowe nazwy do wyszukania** · Marki, klienci lub nazwy wewnętrzne, oddzielone przecinkiem. `Moonpost, Skylark`. Użyj do 128 nazw, w tym terminów zasad, z maksymalnie 256 bajtów na nazwę.

   ![2–3 · Kontrola prywatności](../media/veil-scan-pl.png)

4. **Sprawdź → Przeglądaj pierwszy** · Przeglądaj potencjalne sekrety i dopasowania do wybranych wyrazów.

5. **Pominęte** · Pozostałe pozycje sprawdź osobno. Sprawdza nazwy plików i tekst UTF-8 do 1 MiB na plik na klucze, hasła, adresy, ścieżki lokalne, metadane i znaki ukryte. Do 100 000 pozycji i 256 MiB treści.

   ![4–5 · Kontrola prywatności · Powody pominięcia](../media/veil-audit-pl.png)

**Raport · PDF / TXT** · Filtry listy nie ograniczają raportu. Raporty używają kodów i numerów linii bez ścieżek plików lub treści. Veil zachowuje wyniki tylko w pamięci.

![Raport · PDF / TXT](../media/veil-audit-report-pl.png)

**Wyczyścić wynik** · To usunie wyniki i ustawienia sprawdzenia. Pliki i zapisane raporty pozostaną na dysku.

Ta kontrola nie daje 100% gwarancji. Przed udostępnieniem sprawdź pliki ręcznie.

<a id="v-scope"></a>

## Gałąź i pliki · Zależności

Upuść folder Git lub naciśnij ⌘O. Wybierz gałąź i pliki z pojedynczego kommitu. Kopia nie zawiera lokalnych edycji.

1. **Szukaj ścieżek** · `Reserve.swift`. Sprawdź identyfikator commita. Wyszukanie pliku nie usuwa wcześniejszego zaznaczenia.

2. **Tylko zaznaczone** · Wybierz do 40 plików, łącznie 1 MiB. Dla skomplikowanego kodu zredukuj liczbę plików.

   ![1–2 · Szukaj ścieżek](../media/veil-scope-pl.png)

3. **Narzędzia → Zależności → Początek pliku → Szukaj zależności** · Najpierw zaznacz potencjalne zależności. Wybierz plik początkowy i sprawdź proponowany zestaw. Uzupełnij brakujące importy samodzielnie.

4. **Zastąpienie wyboru i sprawdzenie** · Veil odczytuje tylko wybrane pliki z kommitu. Zalecenia dotyczące zależności są przybliżone. Przeglądaj je i uruchom testy.

   ![3–4 · Gałąź i pliki · Zależności](../media/veil-context-pl.png)

**Brak plików pasujących do tych filtrów** · **Pokaż wszystkie pliki** · Jeżeli nie można zaznaczyć pliku, sprawdź jego rozszerzenie i rozmiar. Pliki puste i większe niż 256 KiB są wykluczone. Odrzuć inne pliki, by stworzyć miejsce. Liczba plików oraz ich całkowity rozmiar są ograniczone.

**Ponownie załadować gałęzie i wyczyścić zaznaczenie** · Gałąź została zmieniona. Odśwież listę i wybierz gałąź ponownie.

<a id="v-numbers"></a>

## Zasady maskowania · Obsługa numerów

Ustaw zasady przed podglądem. Jeśli w kodzie występuje poufna stawka, np. `0.17`, oceń, czy agent potrzebuje rzeczywistej wartości.

1. **Narzędzia → Zasady maskowania** · Opcja Standardowy zachowuje proste liczby, a Strukturalny jedynie krótkie liczby. Opcja Maksymalna zastępuje wszystkie liczby. Po przywróceniu sprawdź obliczenia.

   ![1 · Narzędzia → Zasady maskowania](../media/veil-policy-pl.png)

2. **Dostosowany → Obsługa numerów** · Przy małym zadaniu obniż limit plików. Pozostaw włączoną kontrolę kompilatorem, jeśli jest dostępna.

   ![2 · Dostosowany → Obsługa numerów](../media/veil-numbers-pl.png)

3. **Ograniczone terminy, jeden na linii** · `Moonpost` ↵ `Skylark`.

4. **Zastosuj zasadę** · Administrator może ustawić bardziej ostrzeżone ograniczenia. Te ustawienia są ważne azdo okno zostanie zamknięte.

   ![3–4 · Ograniczone terminy, jeden na linii](../media/veil-terms-pl.png)

**Podgląd kopii → Raport prywatności → Porównaj** · Struktura kodu i zależności mogą wskazywać na projekt. Ten raport obejmuje pliki. Omówienie promptu należy przeprowadzić osobno.

![Przegląd i utwórz… → Porównaj → Pokaż oryginał](../media/veil-compare-pl.png)

<a id="v-rotation"></a>

## Nowe aliasy · Szacowana liczba tokenów

Przed utworzeniem folderu wypróbuj drugi zestaw nazw i porównaj wyniki.

1. **Narzędzia → Zasady maskowania → Zaawansowana prywatność → Na sesję** · Każda sesja ma nowy słownik. Przekazywanie do Veil lub Guard zachowuje go.

   ![1 · Narzędzia → Zasady maskowania → Zaawansowana prywatność → Na sesję](../media/veil-policy-pl.png)

2. **Ultra · krótkie aliasy** · Najczęstsze nazwy mają najkrótsze skróty. Wybór plików, odróżnienie i zasady prywatności pozostają niezmienione. Imię skrócone jest bardziej prawdopodobne, że się powtarza w niezależnych sesjach. Veil sprawdza przekrój między kopiami agentów w otwartej sesji.

   ![2 · Ultra · krótkie aliasy](../media/veil-scope-pl.png)

3. **Podgląd kopii → Nowe aliasy → Porównaj kopie** · Podobna struktura kodu może wskazać projekt, nawet po zmianie nazw.

   ![3 · Podgląd kopii → Nowe aliasy → Porównaj kopie](../media/veil-ultra-pl.png)

4. **Raport prywatności → Podsumowanie** · Porównaj liczbę tokenów oryginału, kopii standardowej i bieżącej. Nawet skrócona kopia może przewyższyć oryginał. Tylko treści plików. Wskazówki, odpowiedzi, cache i wielokrotne odczyty są wykluczane. Model może liczyć tokeny inaczej.

   ![4 · Nowe aliasy · Szacowana liczba tokenów](../media/veil-tokens-pl.png)

<a id="v-export"></a>

## Przed udostępnieniem · Raport prywatności

Przejrzyj każdy plik lokalnie. Import może zdradzić markę nawet po zmianie nazw wszystkich funkcji.

1. **Weryfikacja w pełni zrealizowana** · Test potwierdza, że Veil potrafi odzyskać oryginał przed edycją. Nie ocenia, co może wywnioskować recenzent.

   ![1 · Ultra · Nowe aliasy · Szacowana liczba tokenów](../media/veil-ultra-pl.png)

2. **Przegląd i utwórz… → Porównaj → Pokaż oryginał** · Struktura kodu i zależności mogą wskazywać na projekt. Sprawdź kopię i wskazówki osobno. Ten raport obejmuje pliki przygotowane do eksportu.

   ![2 · Przegląd i utwórz… → Porównaj → Pokaż oryginał](../media/veil-compare-pl.png)

3. **Utwórz kopię** · Sprawdź każdy plik, zaznacz pole potwierdzenia i wybierz pusty folder poza repozytorium. Lokalny agent może nadal odczytać oryginał. Aby odizolować pracę, otwórz tylko kopię w maszynie wirtualnej z macOS.

   ![3 · Utwórz kopię](../media/veil-confirmation-pl.png)

4. **Narzędzia → Zapisz słownik** · Aby przywrócić oryginalne nazwy, potrzebujesz słownika lub kodu odzyskiwania. Przechowuj kody poza folderami roboczymi.

   ![4 · Wznów sesję · Zaszyfrowany sejf](../media/veil-library-pl.png)

**Otwórz kopię** · Udzielaj tylko folderu wygenerowanego. Zachowuj nazwy plików i aliasy. Sprawdź edycje i zapisz słownik przed zamknięciem.

Ta kontrola nie daje 100% gwarancji. Przed udostępnieniem sprawdź pliki ręcznie.

<a id="v-recipients"></a>

## Na agenta · Porównaj agentów

Udostępnij tę samą wersję początkową dwóm recenzentom z oddzielnymi słownikami. Wybierz odbiorców i utwórz osobny folder dla każdego.

1. **Narzędzia → Zasady maskowania → Zaawansowana prywatność → Na agenta** · Każdy agent ma swoje unikaty i katalog. Przełącz się powróć, aby wziąć pod uwagę edycje danego agenta.

   ![1 · Narzędzia → Zasady maskowania → Zaawansowana prywatność → Na agenta](../media/veil-policy-pl.png)

2. **Codex → Claude Code → Codex** · Nowa kopia używa tej samej kommitu z własnymi nazwami i kodem odzysku. Edycje z pierwszego agenta pozostają w Twojej aktualnej sesji.

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-pl.png)

3. **Sprawdź edycje** · Powtórz sprawdzenie dla każdego odbiorcy po zapisaniu zmian w jego kopii.

   ![3 · Sprawdź edycje](../media/veil-review-pl.png)

4. **Narzędzia → Porównaj agentów** · Ostatnia analiza każdej kopii. Sprawdź ponownie po edycjach.

   ![4 · Na agenta · Porównaj agentów](../media/veil-agents-pl.png)

**Zakończ sesję** · Słowniki wszystkich agentów zostaną zamknięte. Zapisz kod odzyskiwania lub słownik każdej kopii. Foldery pozostaną na dysku.

<a id="v-zip"></a>

## Kopia dla innego agenta · ZIP

Recenzję zewnętrzną zacznij od istniejącego folderu roboczego. Nigdy nie dołączaj kodu odzyskiwania do wysyłanego archiwum.

1. **Narzędzia → Kopia dla innego agenta… → Agent** · Inny agent otrzymuje osobny kopię.

   ![1 · Narzędzia → Kopia dla innego agenta… → Agent](../media/veil-zip-pl.png)

2. **Formatuj → ZIP bez metadanych źródłowych** · ZIP zawiera tylko przewidziane pliki. Oryginalne czasy tworzenia oraz ukryte dane Finder są odrzucone. Archiwum nie jest szyfrowane.

3. **Sprawdzono nową kopię → Utwórz kopię** · Uruchomienie zewnętrzne nie dziedziczy ochrony Guard. Przerywaj sesję w Veil, aby ją włączyć.

   ![2–3 · Formatuj → ZIP bez metadanych źródłowych](../media/veil-format-pl.png)

4. **Prywatny kod odzyskiwania** · Zapisz ten kod osobno. Udzielaj tylko kopii agentowi. Aby sprawdzić edycje, wybierz ten sam branch, pliki i zasady, a następnie kliknij Przerysuj. Najpierw wyciągnij ZIP.

   ![4 · Prywatny kod odzyskiwania](../media/veil-receipt-pl.png)

**Przywróć… → Wybierz kopię → Sprawdź edycje** · Sprawdź kod powrotu, gałąź, komitet, zasady i wybrane pliki.

<a id="v-codex"></a>

## Wskazówka · Codex CLI

Aby wysłać prośbę bezpośrednio, użyj kopii dla Codex i zainstaluj Codex CLI. Sprawdź zasady przed utworzeniem kopii.

1. **Narzędzia → Zasady maskowania → Pozwól na zatwierdzone prośby Codex i sieć dla gościa → Zastosuj zasadę** · Codex CLI działa na tym Macu i wysyła dostawcy zadanie oraz kontekst obszaru roboczego. Przed uruchomieniem sprawdzany jest dostęp poleceń do oryginału. To nie jest maszyna wirtualna.

   ![1 · Narzędzia → Zasady maskowania → Pozwól na zatwierdzone prośby Codex i sieć dla gościa → Zastosuj zasadę](../media/veil-terms-pl.png)

2. **Wskazówka → Komunikat zadania lub kompilatora → Podgląd dokładnego żądania** · Zastąp nazwy klientów rolami. Usuń ścieżki z komunikatów kompilatora i przeczytaj każdą linię wysyłanego tekstu.

   ![2 · Wskazówka → Komunikat zadania lub kompilatora → Podgląd dokładnego żądania](../media/veil-draft-pl.png)

3. **Sprawdzono żądanie i kopię → Wyślij do Codex** · Zatwierdź tylko wtedy, gdy zarówno kopia, jak i wiadomość mogą opuścić tego Maca.

   ![3 · Sprawdzono żądanie i kopię → Wyślij do Codex](../media/veil-consent-pl.png)

**Zapisz ponownie na Macie · Sugeruj nazwy** · Zalecania lokalne wymagają modelu Apple w urządzeniu. Wklejanie ręczne i rozmowy bezpośrednie są poza Veil.

**Zapytania sieciowe zostały wyłączone przez zasady sesji.** Zapisz słownik i sprawdź zasady przed przygotowaniem kolejnej sesji. Nie omijaj ograniczeń administratora.

**Zatrzymanie żądania** · Prośba zatrzymana. Sprawdź, czy zostały już wprowadzone zmiany.

<a id="v-guard"></a>

## Chroń tę sesję w Guard

Otwórz Guard na tym samym Macu i utwórz folder w Veil. Samo połączenie nie potwierdza istnienia migawki projektu.

1. **Sprawdź połączenie → Chroń tę sesję w Guard** · Pulse otrzymuje liczniki. Guard wykonuje snapshot przed zapisaniem do projektu.

2. **Statystyki sesji** · Porównaj identyfikator sesji w Pulse. Sprawdź ścieżkę i wolne miejsce przed zatwierdzeniem zapisu.

   ![1–2 · Sprawdź połączenie → Chroń tę sesję w Guard](../media/veil-guard-pl.png)

3. **Przekazywanie do Guard** · Przeniesiona zostanie tylko aktywna kopia. Słowniki innych agentów zostaną zamknięte. Najpierw zapisz te słowniki lub ich kody odzyskiwania.

4. **Przenieś sesję** · Słownik, ścieżki obszaru roboczego i reguły odzyskiwania trafią do drugiej aplikacji na tym Macu. Kopia pozostanie na miejscu. Po potwierdzeniu okno zwolni sesję. Przed zastosowaniem ponownie sprawdź zmiany.

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-pl.png)

**Brak potwierdzenia ochrony sesji przez Guard** · Ochrona nie potwierdzona. Prośby o Codex i pisanie projektów zostały wstrzymane.

Brak potwierdzenia. Sprawdź oba okna przed zapisaniem.

<a id="v-guest"></a>

## Gościnny macOS · Guard

System gościa uruchomisz w widoku Veil w aplikacji Guard. Użyj obsługiwanego odbiorcy i wyeksportowanego folderu.

1. **Guard · Veil → Narzędzia → Gościnny macOS** · Wybierz przygotowaną czystą wersję macOS z systemem APFS bez danych osobowych. Veil stworzy kopię. Brak aktywowanego filtra systemowego. NAT może się docierać do lokalnych adresów.

2. **Agent → Pozwól na sieciowanie gościa przez NAT** · W zadaniu lokalnym pozostaw sieć wyłączoną. Nigdy nie montuj oryginalnego repozytorium w systemie gościa.

3. **Wybierz podstawę i uruchom klonowanie** · W systemie gościa skopiuj pliki z `Input` do `Export/Project`. Otwórz Terminal w `Export/Project` i uruchom agenta. Po edycji wyłącz system gościa.

   ![1–3 · Gościnny macOS · Guard](../media/veil-guest-pl.png)

4. **Wynik importu** · Przejrzyj zwrócone pliki i odrzuć nieoczekiwane dodatki.

   ![4 · Wynik importu](../media/veil-review-pl.png)

<a id="v-return"></a>

## Odzyskaj zmiany · Reguły odzyskiwania

Jeśli nowy identyfikator lub zmiana nazwy pliku blokuje przegląd, zachowaj edytowany folder. Najpierw sprawdź odbiorcę i kod odzyskiwania.

1. **Sprawdź edycje** · Zachowaj oryginalny zestaw plików. Sprawdź nazwy, rozmiary, linki i pliki dodatkowe.

   ![1 · Sprawdź edycje](../media/veil-review-pl.png)

2. **Narzędzia → Reguły odzyskiwania** · Ustawiaj własne ścieżki dla nowych plików i zmian nazw, aliasy do usunięcia oraz lokalne nazwy dla nowych symboli. Nigdy nie wklejaj zasad dostarczonych przez agenta.

3. **Zapisz zasady → Sprawdź edycje** · Przykładowo przypisz nowemu identyfikatorowi `extra` nazwę `amount` tylko wtedy, gdy jest wolna. Ponownie przejrzyj różnice.

   ![2–3 · Narzędzia → Reguły odzyskiwania](../media/veil-rules-pl.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

Nieznany lub uszkodzony placeholder. Prośba o zachowanie aliasów i znaków łańcuchowych przez agenta.

Nazwa niejasna lub nowa. Ustaw alias lub dodaj nazwę w zasadach zwrócenia.

**Odzyskiwanie wstrzymane** · Zachowaj swój kopię i prywatny kod odzysku. Sprawdź powód powyżej.

<a id="review-changes"></a>

## Pokaż białe znaki

**Sprawdź edycje → Tylko zmiany** · Po weryfikacji strzałki pod listą przełączają pliki, a strzałki nad kodem prowadzą do kolejnych zmian.

![Odzyskaj zmiany](../media/veil-review-pl.png)

**Pokaż białe znaki** · Sprawdź wcięcia i końce wierszy. Znaczniki pojawiają się automatycznie, jeśli zmieniły się tylko białe lub ukryte znaki.

![Pokaż białe znaki](../media/veil-whitespace-pl.png)

**Przegląd planu projektu…** · Możesz zachować nowy mnożnik i pominąć inną zmianę w osobnym fragmencie. Całe odtworzone pliki zapisz osobno. Przed zatwierdzeniem fragmentów, usuwania lub zmiany nazwy sprawdź plan. Zmiana nazwy zaznacza obie ścieżki.

![Przegląd planu projektu](../media/veil-plan-pl.png)

<a id="v-apply"></a>

## Przegląd planu projektu · Cofnij

Aby wypróbować część poprawki, zaznacz jej fragmenty i sprawdź plan. Dla oddzielnej propozycji wybierz całe pliki.

1. **Sprawdź edycje → Zapisz oddzielnie…** Zapis do osobnego folderu wymaga całych plików bez usunięć.

   ![1 · Sprawdź edycje → Zapisz oddzielnie…](../media/veil-review-pl.png)

2. **Przegląd planu projektu…** Sprawdź repozytorium, gałąź i commit. Przejrzyj każdy dodany, zastąpiony i usunięty element. Zatrzymaj się, jeśli ktoś zmienił te same linie. Rozwiąż zmiany Git w trybie zaznaczonych przed zapisaniem.

3. **Zgadzam się na podane zmiany → Zapisz w projekcie** · Przed zapisem Veil tworzy zaszyfrowaną kopię zapasową. Cofnięcie wymaga dostępu do pęku kluczy. Commit nie zostanie utworzony. Sprawdź zmiany w Git i uruchom testy.

   ![2–3 · Przegląd planu projektu](../media/veil-plan-pl.png)

4. **Narzędzia → Zaszyfrowany sejf → Kopie zapasowe → Sprawdź anulowanie** · Zależności. Otwórz odpowiedni repozytorium, aby cofnąć.

   ![4 · Narzędzia → Zaszyfrowany sejf → Kopie zapasowe → Sprawdź anulowanie](../media/veil-undo-pl.png)

**Zapis przez Guard** · Przekazaj tę sesję do Guard, aby zapisać do projektu

**Połącz nieprzekraczające edycje przed przeglądaniem** · Zmieniono zawartość. Odśwież podgląd lub przeanalizuj połączenie trzymane.

<a id="v-recovery"></a>

## Wznów sesję · Zaszyfrowany sejf

Użyj zapisanej sesji lub prywatnego kodu. Nowa kopia tej samej gałęzi otrzyma inne aliasy.

1. **Narzędzia → Zaszyfrowany sejf → Ustawienia → Automatyczne zapisywanie słowników** · Działa dla nowych folderów przestrzeni roboczej. Veil szyfrowa dictionary na tym Macie i oferuje odzyskiwanie po przerywaniu. W przypadku eksportów w formacie ZIP, zapisz kod zwrócony osobno.

   ![1 · Narzędzia → Zaszyfrowany sejf → Ustawienia → Automatyczne zapisywanie słowników](../media/veil-retention-pl.png)

2. **Sesje → Otwórz** · Otwórz skrzynię i wybierz zapisany przykład. Nie zostanie automatycznie uruchomiony agent.

3. **Wybierz nowe ścieżki…** Jeśli ścieżki zostały zmienione, wybierz repozytorium i skopiuj folder ponownie w wózku.

   ![2–3 · Sesje → Otwórz](../media/veil-library-pl.png)

4. **Przywróć… → Wybierz kopię** · Wybierz te same pliki i zatwierdź. Wprowadź prywatny kod i wybierz folder z edycjami.

   ![4 · Przywróć… → Wybierz kopię](../media/veil-scope-pl.png)

**Sesja odrzucona. Sprawdź gałąź, kopiowanie i zasady.** Sprawdź kod powrotu, gałąź, komitet, zasady i wybrane pliki.

**Usuń wpis** · Przestrzeń, kody zakończenia i kopie zapasowe są dostępne.

<a id="v-vault"></a>

## Zarządzaj danymi · Sejf Veil

Zapisane słowniki, kopie zapasowe i lokalny dziennik. Wersje samodzielne Veil i Guard używają oddzielnych skrzyni.

1. **Narzędzia → Zarządzaj danymi… → Eksportuj…** Archiwum zawiera rekordy nieupłynięte. Przenieś oryginalne projekty, folderzy agentów i edycje osobno. Daty wygaśnięcia pozostają niezmienione. Pokaż lub skopiuj klucz, a następnie zapisz go w bezpiecznym miejscu.

   ![1 · Zarządzaj danymi · Sejf Veil](../media/veil-vault-pl.png)

2. **Klucz został zapisany → Wybierz folder i eksportuj…** Każde archiwum otrzymuje nowy klucz. Trzeba go użyć, aby otworzyć archiwum. Zapisz klucz oddzielnie od arkusza.

   ![2 · Klucz został zapisany → Wybierz folder i eksportuj…](../media/veil-export-pl.png)

3. **Importuj… → Wybierz archiwum… → Klucz archiwu → Weryfikacja arkusza** · Przed importem sprawdź klucz i planowane dodatki. Zachowaj oryginalny sejf do czasu weryfikacji eksportu.

4. **Importuj** · Otwórz tylko swoje arkusze. Import nie zmienia projektów i pominie identyczne rekordy.

   ![3–4 · Importuj… → Wybierz archiwum… → Klucz archiwu → Weryfikacja arkusza](../media/veil-import-pl.png)

**Wyczyścić wszystko…** To usunie wszystkie słowniki, kopie zapasowe i zdarzenia w tym skrzyni Veil. Nie będzie można wznowić tych sesji ani cofnąć zapisu za pomocą tych kopii zapasowych. Foldery udostępnione i osobne pliki ZIP pozostaną na miejscu. Wpisz wyświetlone słowo tylko wówczas, gdy chcesz wyczyścić cały sejf.

![Wyczyścić wszystko…](../media/veil-clear-pl.png)

**Nieprawidłowy klucz, uszkodzony plik lub niesprawny format arkusza.** Sprawdź dostęp do klucza i archiwum. Zrób kopię zapasową przed odbudową.

<a id="v-diagnostics"></a>

## Diagnostyka · Raporty

Sprawdź stan systemu przed dłuższą pracą. Jeśli brakuje szacunków, skontroluj licznik tokenów przed zmianą zasad maskowania.

1. **Diagnostyka** · Ten przegląd skrzyni obejmuje maksymalnie jedno dane. Eksportuj archiwalny plik, aby zweryfikować wszystkie rekordy.

   ![1 · Diagnostyka](../media/veil-components-pl.png)

2. **Diagnostyka w JSON…** Sprawdź tylko wyniki i liczby. Brak ścieżek, treści plików lub kluczy.

   ![2 · Diagnostyka w JSON…](../media/veil-details-pl.png)

3. **Raport → Zgłoś treści** · Po przygotowaniu kopii otwórz raport. Zaznacz tylko liczby, które chcesz udostępnić. Do krótkiej notatki wybierz TXT.

4. **Formatuj · PDF / TXT** · Scieżki, kod i klucze zostały wykluczone. Plik eksportowany nie jest zaszyfrowany.

   ![3–4 · Diagnostyka · Raporty](../media/veil-report-pl.png)

**Veil → Wysłać opinie…** Opisz problem bez poleceń, kodu lub formatowania. Twoje uwagi są przekazywane do developera. Brak plików ani logów.

![Veil → Wysłać opinie…](../media/veil-feedback-pl.png)

<a id="v-updates"></a>

## Całkowita autentyczność aplikacji · Aktualizacje Veil

Jeśli starsza wersja Veil nie może się zaktualizować, zainstaluj aktualną wersję ręcznie jeden raz. Zapisz słowniki, zamknij Veil i zastąp aplikację w folderze Aplikacje. Otwórz ją ponownie i sprawdź wersję.

Przed aktualizacją zapisz słowniki i zamknij projekt. Sprawdź dane dla zainstalowanej wersji.

1. **Veil → Bezpieczeństwo i prywatność → Weryfikacja lokalnie** · Raporty są dostępne tylko w przypadku ich publikowania dla tej wersji. Podpis prawidłowy nie gwarantuje prywatności.

2. **Porównaj z GitHub** · GitHub otrzymuje żądanie wersji etykiety. Hashy są porównywane na tym Macie.

   ![1–2 · Całkowita autentyczność aplikacji](../media/veil-privacy-pl.png)

3. **Sprawdź aktualizacje…** Veil uruchamia ponownie tylko wtedy, gdy nie jest otwarty żaden projekt. Sprawdzanie aktualizacji nie przesyła plików ani słowników do GitHub.

   ![3 · Veil → Sprawdź aktualizacje…](../media/veil-updates-pl.png)

Sumy kontrolne różnią się. Zatrzymaj dzielenie projektów i zainstaluj ponownie zaszyfrowany build.

**Tryb offline** · Sprawdzanie sieci i dostarczanie informacji są przywrócone. Możesz nadal lokalnie sprawdzić podpis. Tylko ten program jest offline. Agenty, przeglądarki, usługi systemu i inne aplikacje mogą nadal działać.

<a id="connected"></a>

## Ochrona sesji za pomocą Guard

1. Otwórz zgodne wersje obu aplikacji w tym samym użytkowniku macOS. Przygotuj kopię zaszyfrowaną poza repozytorium źródłowym.

   ![1 · Ultra · Nowe aliasy · Szacowana liczba tokenów](../media/veil-ultra-pl.png)

2. Wybierz **Zabezpiecz tę sesję przy użyciu Guard**. Oczekuj na potwierdzenie i porównaj ID sesji w Agent Pulse. Sprawdź stan snaptu przed zależnościem od odbudowy.

   ![2 · Chroń tę sesję w Guard](../media/veil-guard-pl.png)

3. Aby przekazać [handoff](../media/veil-guard-pl.png), zapisz najpierw inne aktywne słowniki. Wybierz **Przekaz do Guard**. Odbierający program wykorzystuje kopię i aliasy. Sprawdź ponownie swój wybór. Uprawnienie do zapisu nie przenosi się.

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-pl.png)

4. Przeglądaj zaproponowane zmiany w Guard. Sprawdź ścieżki i zrób kopię zapasową przed zatwierdzeniem zapisu, lub zapisz osobno. Jeśli miejsce jest ograniczone lub oryginalny plik został zmieniony, zatrzymaj się i przeprowadź ponowną ocenę.

   ![4 · Przegląd planu projektu](../media/veil-plan-pl.png)

<a id="recovery"></a>

## Contynuuj po przerwie

Użyj **Health Check**, aby sprawdzić Git, lokalne zasady, tokenizator i możliwość odzyskania przed długim zadaniem. W **Tools → Masking policy → Advanced privacy** wybierz, jak są przypisywane imiona. Nowa przygotowanie generuje nowe aliasy. Otwórz ponownie istniejącą sesję, aby zachować jej słownik.

![Diagnostyka](../media/veil-components-pl.png) ![Wznów sesję · Zaszyfrowany sejf](../media/veil-library-pl.png)

W **Narzędzia → Zarządzaj danymi…**, eksportuj skrzynię i zachowaj klucz osobno. Sprawdź archiwum przed usunięciem danych. Jeśli sesja została przerwana, ponownie otwórz potwierdzenie sesji i sprawdź kommit i workspace przed zaimportowaniem edytów.

![Zarządzaj danymi · Sejf Veil](../media/veil-vault-pl.png)

<a id="shortcuts"></a>

## Skróty i ustawienia

Te skróty działają w aplikacji. Najpierw zamknij okna dialogowe. Wyszukiwanie obejmuje bieżącą listę.

- `⌘O` · Wybierz repozytorium
- `⌘K` · Znajdź polecenie
- `⌘F` · Szukaj

![Veil](../media/veil-home-pl.png)

### Temat

Systemowy · Jasny · Ciemny · MIL

![Dostępność](../media/veil-accessibility-pl.png)

### Veil → Sprawdź aktualizacje…

Przed aktualizacją zakończ zadania i zapisz pracę. Otwórz ponownie program z folderu Aplikacje i sprawdź wersję.

![Veil → Sprawdź aktualizacje…](../media/veil-updates-pl.png)

### Veil → Wysłać opinie…

Podaj wersję, kroki i oczekiwany wynik. Przed wysłaniem usuń prywatne ścieżki, klucze i tekst projektu.

![Veil → Wysłać opinie…](../media/veil-feedback-pl.png)

<a id="accessibility"></a>

## Dostępność

**Temat → Dostępność** · Wybierz profil widzenia barw lub tryb monochromatyczny. Włącz kształty i zwiększ kontrast. Każda aplikacja ma własne ustawienia.

![Dostępność](../media/veil-accessibility-pl.png)

**Paleta kolorów**

- Protanopia · czerwony

- Deuteranopia · zielony

- Tritanopia · niebieski

- Monochromatyczny

- Używaj kształtów i wzorów

- Zwiększ kontrast

<a id="terminal"></a>

## Terminal i MCP

Z folderu Moonpost, po utworzeniu gałęzi demo, uruchom te lokalne sprawdzenia.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

Przykład w CLI wykorzystuje wbudowane reguły i flagi trzech plików. Czwarty trafienie w szkicu pochodzi z dodania nazwy `Moonpost`.

Użyj `"$veil" --help` do wyboru zakresu, zarządzania pakietami z szyfrowaniem, przeglądania propozycji, zgłaszania problemów i odbudowy. Interfejs wiersza polecenia (CLI) przechowuje oddzielne rekordy sesji od aplikacji. Konfiguracja podstawowego MCP nie udziela dostępu do dowolnych folderów.

W Guard otwórz **Ustawienia → Diagnostyka → Skonfiguruj MCP** i skonfiguruj Guard oraz Veil oddzielnie dla tego samego klienta. Uruchom go ponownie i sprawdź `guard_status` oraz `veil_status`. Aby przekazać sesję z ochroną, włącz **Zabezpieczone zadania z zatwierdzeniem** na obu serwerach, ponownie uruchom klienta i sprawdź `guard_preflight` oraz `veil_connected`.

![Veil · MCP](../media/veil-mcp-pl.png)

W przypadku Antigravity, Claude Code, Gemini CLI lub Kiro polecenie `veil run` przygotowuje jednorazowe przekazanie. Przed zatwierdzeniem sprawdź kod, odbiorcę, zamaskowane zadanie i pliki. Żądanie wygasa po 120 sekundach bez odpowiedzi. Anuluj każde nieoczekiwane żądanie.

![Wskazówka → Komunikat zadania lub kompilatora → Podgląd dokładnego żądania](../media/veil-draft-pl.png)

<a id="cli-reference"></a>

## Poradnik CLI

Uruchamiaj przykłady w Terminalu. Zastąp symbole zapisane wielkimi literami swoimi wartościami. Ścieżki ze spacjami ujmuj w cudzysłów.

Pracuj w repozytorium Moonpost. Użyj lokalnej gałęzi i ścieżek względnych. Nie udostępniaj potwierdzeń, identyfikatorów ani różnic.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| Polecenie | Wynik |
| --- | --- |
| `--version` · `--help` | Sprawdź zainstalowaną wersję i dozwolone argumenty. |
| `scan` | Przeskanuj do 12 000 bajtów UTF-8 ze standardowego wejścia. |
| `audit FOLDER [LOCAL_BRANCH]` | Sprawdź folder lub commit gałęzi. Przejrzyj pominięte elementy nawet po sukcesie. |
| `branches REPO` · `files REPO BRANCH` | Wyświetl gałęzie z commitami lub dostępność plików. |
| `scope REPO BRANCH ROOT FILE...` | Oszacuj zależności wśród wybranych plików. |
| `preview REPO BRANCH FILE...` | Sprawdź zamaskowaną treść i porównaj liczbę tokenów. |
| `privacy REPO BRANCH FILE...` | Przejrzyj podsumowanie ryzyka. Sprawdź pliki ręcznie. |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | Zapisz podsumowanie w nowym pliku. |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | Utwórz folder roboczy lub niezaszyfrowane archiwum ZIP. Zachowaj potwierdzenie osobno. |
| `connected` · `run REPO BRANCH [FILE...]` | Sprawdź Guard i przekaż zadanie przez standardowe wejście. Po zatwierdzeniu Codex uruchamia się bezpośrednio. Pozostali obsługiwani klienci korzystają z kodu jednorazowego. |
| `check REPO BRANCH RECEIPT KIND FILE...` | Kontrole lokalne wymagają zgody i mogą wykonywać kod projektu. |
| `undo REPO BACKUP_ID` | Najpierw sprawdź podgląd cofnięcia. Zatwierdzenie zapisuje zmiany. |
| `sample PARENT WIDTH HEIGHT` | Wygeneruj pliki testowe. |
| `--consent diagnostics` | Wyświetl zbiorcze dane diagnostyczne za zgodą użytkownika. |
| `mcp-config` | Wyświetl konfigurację klienta. Po zmianie uruchom go ponownie. |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | Lokalny serwer korzysta ze standardowego wejścia i wyjścia. Control-D kończy test ręczny. |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

Pomyślny audyt tworzy raport. Sprawdź `flagged`, `skipped`, `truncated`, `detailsOmitted`. Porównaj folder z gałęzią, by wykryć zmiany lokalne.

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

Wpisz opcje przed poleceniem. Po eksporcie używaj tego samego commita, plików, ustawień i prywatnego potwierdzenia. Jeśli plan się zmieni, przejrzyj go ponownie. Nigdy nie automatyzuj zatwierdzania.

| Polecenie | Wynik |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | Przejrzyj zmiany lub zapisz odtworzone pliki osobno. |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | Przeczytaj plan. Zatwierdzaj wyłącznie zweryfikowaną sumę kontrolną. Zastosowanie planu zmienia oryginał. |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | Odczytaj zadanie ze standardowego wejścia. Sprawdź podgląd przed wysłaniem do Codex. |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | Przywróć nazwy w odpowiedzi ze standardowego wejścia. |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | Zapisz, wyświetl, wznów lub przekaż sesję do przeglądu. Unieważnienie uniemożliwia odzyskanie sesji. |

![Gałąź i pliki](../media/veil-scope-pl.png)

### Opcje

`veil [OPTIONS] COMMAND [ARGS...]`

| Opcje | Wynik |
| --- | --- |
| `policy JSON` · `--policy JSON` | Stosuj te same zasady przez całą sesję. |
| `--ultra` · `--agent NAME` | Krótkie aliasy lub kopia dla każdego odbiorcy. |
| `--compiler` · `--stub PATH` | Wymagaj kontroli kompilatora lub stałego zamiennika zależności. |
| `--decisions JSON` | Lokalne decyzje o plikach i nazwach. |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | Wybierz ścieżki lub fragmenty numerowane od zera. Scalaj tylko rozłączne zmiany. |
| `--approve DIGEST` | Powiąż zatwierdzenie z wyświetloną sumą kontrolną. |
| `--codex PATH` | Zaufany lokalny plik wykonywalny Codex. |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![Zasady maskowania](../media/veil-policy-pl.png)

### Przykład · --policy

Przechowuj plik JSON poza projektem i podaj ścieżkę do niego. Zasady systemowe mogą nakładać surowsze ograniczenia.

```json
{
  "version": 1,
  "level": "strict",
  "forbidden": ["Moonpost"],
  "retentionDays": 7,
  "permitModel": false,
  "requireCompiler": false,
  "maxFiles": 40
}
```

<a id="mcp-tools"></a>

## Narzędzia MCP

Klient może przekazać wyniki dalej. Nie umieszczaj sekretów w argumentach.

Wyświetl konfigurację klienta. Po zmianie uruchom go ponownie.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-pl.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| Dostęp | Wynik |
| --- | --- |
| `veil_status` | Poziom dostępu i wersja. |
| `veil_scan {"text":"demo@example.invalid"}` | Przeskanuj przekazany tekst do 12 000 bajtów UTF-8. Klient już widzi ten tekst. |

### veil_privacy

Wybór ustalony przy uruchomieniu. Aby zmienić pliki, uruchom serwer ponownie.

![Kontrola prywatności · Powody pominięcia](../media/veil-audit-pl.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | Wynik |
| --- | --- |
| `veil_privacy` | Przejrzyj podsumowanie ryzyka. Sprawdź pliki ręcznie. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Tekst lub PDF w formacie base64. |

### --share-masked

Zezwalaj na odczyt zamaskowanej treści tylko po weryfikacji i przy ustawieniu `"permitModel": true`.

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![Przegląd i utwórz… → Porównaj → Pokaż oryginał](../media/veil-compare-pl.png)

| MCP | Wynik |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | Wyświetl aliasy i czytaj według ID. Aby kontynuować, przekaż `nextOffset` jako `offset`. |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![Chroń tę sesję w Guard](../media/veil-guard-pl.png)

| MCP | Wynik |
| --- | --- |
| `veil_connected` | Sprawdź połączenie z Guard. |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | Odbierz przekazanie w ciągu trzech minut lub zacznij od zadania bez sekretów. Zatwierdź lokalnie. |
| `veil_files` · `veil_read {"id":"1"}` | Wyświetl aliasy i czytaj według ID. Aby kontynuować, przekaż `nextOffset` jako `offset`. |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | Prześlij cały zamaskowany plik do pamięci. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Tekst lub PDF w formacie base64. |
| `veil_review` · `veil_end` | Prześlij do oceny bez wprowadzania zmian lub odrzuć oczekujące zmiany. |

Zacznij od `veil_start` lub `veil_accept`. Pozostaw ten sam serwer otwarty do przeglądu. Po 15 minutach bezczynności ponownie zatwierdź dostęp. Awaria usuwa zmiany przechowywane w pamięci. Po ponownym uruchomieniu Guard sprawdź migawkę i otwórz nową sesję.

Te ustawienia dotyczą wyłącznie tego serwera. Osobno sprawdź pozostałe uprawnienia klienta do plików i powłoki.

### Jeśli brakuje narzędzia

Zastąp argumenty w obecnym wpisie bez dodawania drugiego serwera. Uruchom ponownie klienta i sprawdź listę narzędzi. Po aktualizacji sprawdź ścieżkę pliku wykonywalnego. Aby rozłączyć, usuń wpis i uruchom ponownie klienta.

<a id="offline"></a>

## Tryb offline

Otwórz **Veil → Bezpieczeństwo i prywatność**, aby zobaczyć, co pozostaje na Twoim Macu, kiedy aplikacja się połączy, oraz jak sprawdzić wersję zainstalowaną. Włącz tryb **offline**, aby zatrzymać sprawdzanie aktualizacji, pobieranie plików, analizę integralności odległej i zwrot informacji. Możesz nadal sprawdzić podpis lokalny. Agent z dostępem do oryginalnego projektu może nadal go odczytać.

![Tryb offline](../media/veil-privacy-pl.png)

Włącz to osobno w każdej aplikacji. Nie izoluje innych agentów, przeglądarków ani usług systemowych. Wyłącz to, aby ponownie otrzymywać aktualizacje.

<a id="cancel"></a>

## Kontrolowanie działającego zadania

- Odczytywanie repozytorium, skanowanie szczegółów prywatnych i przygotowywanie kopii pokazuje bieżącą fazę, spinner oraz upływ czasu. Aby przerwać, naciśnij Cancel lub klawisz Esc, aby opuścić przegląd. Wynik pozwolony pozwala na ponowne otwarcie zamkniętego panelu lub zastąpienie nowszego wyboru.
- Okno CLI i MCP pokazuje czas pozostałego. Veil odrzuca żądanie z ukrytym kontekstem po 120 sekundach bez zatwierdzenia lub gdy klient MCP rozłączy się.
- Po zakończeniu agenta, poczekaj na zakończenie jego procesu przed ponownym użyciem folderu. Przed rozpoczęciem kolejnego chronionego uruchomienia sprawdź połączenie z Guard.

![Kontrolowanie działającego zadania](../media/veil-progress-pl.png)

<a id="release"></a>

## Informacje o wersji

[Informacje o wersji · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[Pokaż białe znaki](#review-changes) · Po weryfikacji strzałki pod listą przełączają pliki, a strzałki nad kodem prowadzą do kolejnych zmian.

![Pokaż białe znaki](../media/veil-whitespace-pl.png)

[Dostępność](#accessibility) · Wybierz profil widzenia barw lub tryb monochromatyczny. Włącz kształty i zwiększ kontrast. Każda aplikacja ma własne ustawienia.

![Dostępność](../media/veil-accessibility-pl.png)

### Zainstaluj


Użyj podpisanego DMG dla Apple Silicon z macOS 14 lub nowszego. Aplikacja również wykorzystuje DMG do automatycznych aktualizacji. ZIP zawiera tę samą aplikację do ręcznego zainstalowania. Aby zweryfikować dyskowy obraz, pobierz `SHA256SUMS` do tej samej folderu i uruchom poniższy komendę tam.

![Veil → Sprawdź aktualizacje…](../media/veil-updates-pl.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Żadne skanowanie nie gwarantuje prywatności w 100%. Przed udostępnieniem samodzielnie sprawdź zamaskowany kod i treść zadania.
