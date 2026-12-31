# Moonpost

[Українська](#українська) · [Download the seven sample files](moonpost.zip)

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
