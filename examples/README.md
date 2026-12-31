# Moonpost

[Українська](#українська) · [Español](#español) · [Deutsch](#deutsch) · [Download the seven sample files](moonpost.zip)

A lunar delivery team wants to raise its landing fuel reserve from 5% to 8%. The archive contains fictional Swift and TypeScript files, configuration and contact details. All addresses use reserved domains. It contains no credentials or Git history.

## Create a local branch

Extract the ZIP into a fresh directory outside any existing repository. In Terminal, open the extracted `Moonpost` folder and run these commands there. Git must be installed. The placeholder identity applies to this commit only.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

## Check the round trip

1. In Veil, open **Privacy Check**. Choose the local Git branch `flight/reserve` and enter `Moonpost` as a custom term. The scan should check seven files and mark four, including the dispatch address.
2. Start a session on that branch. Select only `Reserve.swift`, choose **Per Agent**, select **Antigravity** and turn on **Ultra**. Inspect the original and masked versions before exporting the copy.
3. Open the single Swift file in the exported folder. Replace `0.05` with `0.08` and save. A text editor is enough for this demonstration.
4. Choose **Check edits**. Verify the original function and variable names, select `Reserve.swift` and save the result separately. The file in the repository should still contain `0.05`.

Automated screening cannot guarantee privacy. Read the copy yourself. A local agent may still reach the original if it has filesystem access.

## Українська

[Завантажити сім тестових файлів](moonpost.zip)

Команда місячної доставки хоче збільшити запас пального на посадку з 5% до 8%. В архіві є вигадані дані, код Swift і TypeScript та конфігурація. Адреси належать до зарезервованих доменів. Історії Git і облікових даних немає.

Розпакуй архів у нову папку поза іншими репозиторіями. У Терміналі перейди в розпаковану папку `Moonpost` і виконай [команди вище](#create-a-local-branch). Потрібен Git. Тестове ім’я та адреса стосуються лише цього коміту.

1. У Veil відкрий **Перевірку приватності**. Обери локальну гілку `flight/reserve` і додай `Moonpost` до назв для пошуку. Із семи файлів перевірка позначить чотири, зокрема файл з адресою диспетчера.
2. Почни сеанс із цією гілкою. Вибери лише `Reserve.swift`, увімкни окремі назви для кожного агента, обери **Antigravity** та **Ultra**. Перед експортом порівняй оригінал і копію.
3. У папці копії відкрий єдиний файл Swift. Заміни `0.05` на `0.08` та збережи файл. Для цього вистачить текстового редактора.
4. Перевір правки у Veil. Переконайся, що імена функцій та змінних відновлено, вибери `Reserve.swift` і збережи результат окремо. В оригінальному репозиторії має залишитися `0.05`.

Автоматична перевірка не дає 100% гарантії приватності. Переглянь копію вручну. Локальний агент із правами на читання файлів може мати доступ і до оригіналу.

## Español

[Descarga los siete archivos](moonpost.zip). Una empresa ficticia de reparto quiere subir del 5 % al 8 % la reserva de combustible para el aterrizaje. El ZIP contiene archivos Swift y TypeScript, datos de configuración y contactos con dominios reservados. No contiene credenciales ni historial de Git.

### Prepara la rama

Extrae el ZIP en un directorio nuevo fuera de otros repositorios. Con Git instalado, abre la carpeta `Moonpost` en Terminal y ejecuta los siguientes comandos. La identidad de prueba solo se aplica a este commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

### Comprueba el resultado

1. En **Comprobación de privacidad**, elige la rama local `flight/reserve` y añade `Moonpost` como término. De los siete archivos, cuatro deberían quedar marcados, incluido el que contiene la dirección del equipo de reparto.
2. Inicia una sesión en esa rama, selecciona solo `Reserve.swift`, elige **Por agente → Antigravity** y activa **Ultra**. Compara el original y la copia antes de exportarla.
3. Abre el único archivo Swift exportado en un editor de texto, cambia `0.05` por `0.08` y guarda el archivo.
4. Pulsa **Comprobar cambios**. Comprueba los nombres originales de las funciones y variables. Selecciona `Reserve.swift` y guarda el resultado por separado. En el repositorio debe seguir figurando `0.05`.

Ningún análisis garantiza el 100 % de privacidad. Lee la copia tú mismo. Un agente local con permisos suficientes aún puede acceder al original.

## Deutsch

[Lade die sieben Dateien](moonpost.zip). Ein fiktiver Lieferdienst will die Treibstoffreserve für die Landung von 5 % auf 8 % erhöhen. Das ZIP enthält Swift- und TypeScript-Dateien, Konfiguration und Kontaktdaten mit reservierten Domains. Es enthält weder Zugangsdaten noch einen Git-Verlauf.

### Richte den Branch ein

Entpacke das ZIP in einem neuen Ordner außerhalb bestehender Repositorys. Du brauchst Git. Öffne den Ordner `Moonpost` im Terminal und führe dort die folgenden Befehle aus. Die Testidentität gilt nur für diesen Commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

### Prüfe das Ergebnis

1. Wähle in der **Datenschutzprüfung** den lokalen Branch `flight/reserve` und füge `Moonpost` als Suchbegriff hinzu. Vier der sieben Dateien sollten markiert werden, darunter die mit der Adresse der Einsatzleitung.
2. Starte eine Sitzung auf diesem Branch. Wähle nur `Reserve.swift`, dann **Pro Agent → Antigravity** und **Ultra**. Vergleiche das Original vor dem Export mit der maskierten Kopie.
3. Öffne die einzige exportierte Swift-Datei in einem Texteditor. Ersetze `0.05` durch `0.08` und sichere die Datei.
4. Wähle **Bearbeitungen prüfen**. Prüfe die ursprünglichen Funktions- und Variablennamen. Wähle `Reserve.swift` und sichere das Ergebnis separat. Im Repository sollte weiterhin `0.05` stehen.

Keine automatische Prüfung garantiert vollständigen Datenschutz. Lies die Kopie selbst durch. Ein lokaler Agent mit ausreichenden Rechten kann weiterhin auf das Original zugreifen.
