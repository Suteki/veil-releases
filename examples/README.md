# Moonpost

**English** · [Українська](#українська) · [Deutsch](#deutsch) · [Español](#español) · [Français](#français) · [日本語](#日本語) · [Português do Brasil](#português-do-brasil) · [简体中文](#简体中文) · [한국어](#한국어) · [Italiano](#italiano) · [Polski](#polski) · [繁體中文](#繁體中文) · [Türkçe](#türkçe) · [العربية](#العربية) · [Nederlands](#nederlands)

[Download the seven sample files](moonpost.zip)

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

## Français

[Télécharger les sept fichiers d’exemple](moonpost.zip)

Une équipe de livraison lunaire veut faire passer la réserve de carburant à l’atterrissage de 5 % à 8 %. Le ZIP contient du code Swift et TypeScript, des paramètres et des coordonnées fictives sur des domaines réservés. Aucune donnée d’authentification ni aucun historique Git n’y figurent.

Décompressez l’archive dans un nouveau dossier en dehors de tout dépôt. Installez Git si nécessaire. Dans Terminal, ouvrez le dossier `Moonpost` obtenu et exécutez ces commandes. L’identité fictive ne vaut que pour ce commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. Dans Veil, ouvrez la vérification de confidentialité et choisissez la branche locale `flight/reserve`. Ajoutez le terme `Moonpost`. Sur sept fichiers analysés, quatre doivent être signalés, dont celui qui contient l’adresse du service de livraison.
2. Créez une session pour cette branche et sélectionnez uniquement `Reserve.swift`. Utilisez des noms distincts pour chaque agent, choisissez **Antigravity** et activez **Ultra**. Comparez l’original et la version masquée avant l’exportation.
3. Dans la copie exportée, ouvrez l’unique fichier Swift avec un éditeur de texte. Remplacez `0.05` par `0.08` et enregistrez.
4. Vérifiez les modifications dans Veil. Assurez-vous que les fonctions et les variables ont retrouvé leur nom d’origine. Sélectionnez `Reserve.swift` et enregistrez le résultat séparément. Le dépôt doit toujours contenir `0.05`.

Une analyse automatique ne garantit pas la confidentialité. Relisez la copie. Un agent local disposant des droits nécessaires peut encore lire l’original.

## 日本語

[サンプルファイル 7 個をダウンロード](moonpost.zip)

月面配送チームは着陸時の予備燃料を 5% から 8% に増やす予定です。ZIP には Swift と TypeScript のサンプルコード、設定、予約済みドメインを使った架空の連絡先が入っています。認証情報や Git 履歴は含まれません。

既存のリポジトリの外に新しいフォルダを作り、ZIP を展開します。Git をインストールした環境でターミナルを開き、展開した `Moonpost` フォルダに移動して次のコマンドを実行します。テスト用の名前とメールアドレスはこのコミットだけに適用されます。

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. Veil でプライバシーチェックを開き、ローカルブランチ `flight/reserve` を選択します。検索語として `Moonpost` を追加します。検査対象の 7 ファイルのうち、配送担当者の連絡先を含む 4 ファイルに印が付くことを確認します。
2. このブランチでセッションを始め、`Reserve.swift` だけを選択します。エージェントごとに別の名前を使う設定を選び、**Antigravity** を指定して **Ultra** をオンにします。書き出す前に元のファイルとマスク後のコピーを比較します。
3. 書き出したフォルダにある唯一の Swift ファイルをテキストエディタで開き、`0.05` を `0.08` に変更して保存します。
4. Veil で変更を確認します。関数名と変数名が元に戻っていることを確かめ、`Reserve.swift` を選んで別の場所に保存します。リポジトリ内の値は `0.05` のままです。

自動チェックだけではプライバシーを保証できません。コピーの内容を自分で確認してください。権限のあるローカルエージェントは元のファイルを読める場合があります。

## Português do Brasil

[Baixe os sete arquivos de exemplo](moonpost.zip)

Uma equipe de entregas na Lua quer aumentar a reserva de combustível para o pouso de 5% para 8%. O ZIP contém código Swift e TypeScript, configurações e contatos fictícios com domínios reservados. Não inclui credenciais nem histórico do Git.

Extraia o ZIP em uma nova pasta fora de qualquer repositório. Com o Git instalado, abra a pasta `Moonpost` no Terminal e execute os comandos abaixo. O nome e o e-mail de teste só valem para esse commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. No Veil, abra a verificação de privacidade, selecione a branch local `flight/reserve` e adicione `Moonpost` como termo personalizado. Dos sete arquivos verificados, quatro devem ser sinalizados, incluindo o que contém o endereço da equipe de entregas.
2. Inicie uma sessão nessa branch e escolha apenas `Reserve.swift`. Use nomes diferentes para cada agente, selecione **Antigravity** e ative **Ultra**. Compare o original com a cópia mascarada antes de exportá-la.
3. Abra o único arquivo Swift exportado em um editor de texto. Troque `0.05` por `0.08` e salve.
4. Verifique as alterações no Veil. Confira os nomes originais das funções e variáveis, selecione `Reserve.swift` e salve o resultado em outro local. O arquivo no repositório deve manter `0.05`.

A análise automática não garante a privacidade. Revise a cópia. Um agente local com permissão para ler arquivos ainda pode acessar o original.

## 简体中文

[下载七个示例文件](moonpost.zip)

月球配送团队希望将着陆燃料储备从 5% 提高到 8%。ZIP 包含 Swift 和 TypeScript 示例代码、配置及使用保留域名的虚构联系方式，不含凭据或 Git 历史记录。

在现有仓库之外新建文件夹并解压 ZIP。确保已安装 Git，在终端中进入解压后的 `Moonpost` 文件夹并运行以下命令。示例姓名和邮箱仅用于本次提交。

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. 在 Veil 中打开隐私检查，选择本地分支 `flight/reserve` 并添加自定义词条 `Moonpost`。七个文件中应有四个被标记，其中一个包含调度地址。
2. 在该分支上启动会话，只选择 `Reserve.swift`。为每个智能体使用不同的名称，选择 **Antigravity** 并开启 **Ultra**。导出前对比原始文件和脱敏后的副本。
3. 用文本编辑器打开导出目录中唯一的 Swift 文件，将 `0.05` 改为 `0.08` 并保存。
4. 在 Veil 中检查更改，确认函数名和变量名已恢复。选择 `Reserve.swift`，将结果另存到其他位置。仓库中的值应仍为 `0.05`。

自动检查无法保证隐私安全。请亲自检查副本。拥有文件读取权限的本地智能体仍有可能访问原始文件。

## 한국어

[예제 파일 7개 다운로드](moonpost.zip)

달 배송팀은 착륙용 예비 연료를 5%에서 8%로 늘리려고 합니다. ZIP에는 Swift와 TypeScript 예제 코드, 설정, 예약된 도메인을 사용한 가상 연락처가 들어 있습니다. 인증 정보와 Git 기록은 포함되지 않습니다.

기존 저장소 밖에 새 폴더를 만들고 ZIP의 압축을 풉니다. Git이 설치된 상태에서 터미널을 열고 `Moonpost` 폴더로 이동한 후 아래 명령을 실행합니다. 테스트 이름과 이메일은 이 커밋에만 사용됩니다.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. Veil에서 개인정보 보호 검사를 열고 로컬 브랜치 `flight/reserve`를 선택합니다. 사용자 지정 검색어로 `Moonpost`를 추가합니다. 검사한 파일 7개 중 배송팀 주소가 담긴 파일을 포함해 4개가 표시되어야 합니다.
2. 해당 브랜치에서 세션을 시작하고 `Reserve.swift`만 선택합니다. 에이전트마다 다른 이름을 사용하도록 설정하고 **Antigravity**를 선택한 다음 **Ultra**를 켭니다. 내보내기 전에 원본과 마스킹한 복사본을 비교합니다.
3. 내보낸 폴더에 있는 유일한 Swift 파일을 텍스트 편집기로 엽니다. `0.05`를 `0.08`로 바꾸고 저장합니다.
4. Veil에서 변경 내용을 확인합니다. 함수와 변수 이름이 복원됐는지 살펴보고 `Reserve.swift`를 선택한 다음 결과를 따로 저장합니다. 저장소의 값은 `0.05`로 유지되어야 합니다.

자동 검사만으로는 개인정보 보호를 보장할 수 없습니다. 복사본을 직접 검토하세요. 파일 읽기 권한이 있는 로컬 에이전트는 원본에 접근할 수 있습니다.

## Italiano

[Scarica i sette file di esempio](moonpost.zip)

Una squadra di consegne lunari vuole aumentare la riserva di carburante per l’atterraggio dal 5% all’8%. Lo ZIP contiene codice Swift e TypeScript, configurazioni e contatti fittizi con domini riservati. Non contiene credenziali né cronologia Git.

Estrai lo ZIP in una nuova cartella esterna a tutti i repository. Con Git installato, apri la cartella `Moonpost` nel Terminale ed esegui i comandi seguenti. L’identità di prova vale solo per questo commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. Apri il controllo della privacy in Veil. Seleziona il ramo locale `flight/reserve` e aggiungi il termine `Moonpost`. Su sette file analizzati dovrebbero esserne segnalati quattro, incluso quello con l’indirizzo del servizio di consegna.
2. Avvia una sessione sul ramo e seleziona solo `Reserve.swift`. Usa nomi distinti per ogni agente, scegli **Antigravity** e attiva **Ultra**. Confronta la copia mascherata con l’originale prima dell’esportazione.
3. Apri l’unico file Swift esportato in un editor di testo, sostituisci `0.05` con `0.08` e salva il file.
4. Verifica le modifiche in Veil. Controlla che funzioni e variabili abbiano di nuovo i nomi originali. Seleziona `Reserve.swift` e salva il risultato separatamente. Nel repository deve rimanere `0.05`.

La verifica automatica non garantisce la privacy. Controlla di persona la copia. Un agente locale con accesso ai file potrebbe ancora leggere l’originale.

## Polski

[Pobierz siedem przykładowych plików](moonpost.zip)

Zespół dostaw na Księżycu chce zwiększyć rezerwę paliwa na lądowanie z 5% do 8%. Archiwum ZIP zawiera przykładowy kod Swift i TypeScript, konfigurację oraz fikcyjne dane kontaktowe z zarezerwowanymi domenami. Nie ma w nim danych logowania ani historii Git.

Rozpakuj archiwum w nowym folderze poza istniejącymi repozytoriami. Upewnij się, że Git jest zainstalowany. W Terminalu przejdź do folderu `Moonpost` i wykonaj poniższe polecenia. Dane testowego autora dotyczą tylko tego commita.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. W Veil otwórz kontrolę prywatności. Wybierz lokalną gałąź `flight/reserve` i dodaj własny termin `Moonpost`. Spośród siedmiu sprawdzonych plików cztery powinny zostać oznaczone, w tym plik z adresem dyspozytorni.
2. Rozpocznij sesję w tej gałęzi. Wybierz tylko `Reserve.swift`. Ustaw osobne nazwy dla każdego agenta, wybierz **Antigravity** i włącz **Ultra**. Przed eksportem porównaj oryginał i zamaskowaną kopię.
3. W edytorze tekstu otwórz jedyny wyeksportowany plik Swift, zastąp `0.05` wartością `0.08` i zapisz plik.
4. Sprawdź zmiany w Veil. Upewnij się, że przywrócono pierwotne nazwy funkcji i zmiennych. Zaznacz `Reserve.swift` i zapisz wynik oddzielnie. W repozytorium powinna pozostać wartość `0.05`.

Automatyczna kontrola nie gwarantuje prywatności. Przeczytaj kopię samodzielnie. Lokalny agent z prawami odczytu plików może nadal mieć dostęp do oryginału.

## 繁體中文

[下載七個範例檔案](moonpost.zip)

月球配送團隊想把降落時的備用燃料從 5% 提高到 8%。ZIP 包含 Swift 和 TypeScript 範例程式碼、設定及使用保留網域的虛構聯絡資料，不含登入憑證或 Git 歷史紀錄。

在現有儲存庫外建立新的檔案夾，將 ZIP 解壓縮到該處。確認已安裝 Git，開啟「終端機」並切換至解壓縮後的 `Moonpost` 檔案夾，執行下列指令。測試用的姓名和電子郵件地址僅套用於這次提交。

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. 在 Veil 中開啟隱私權檢查，選取本機分支 `flight/reserve`，並新增自訂詞彙 `Moonpost`。七個檔案中應有四個被標示，其中一個包含調度地址。
2. 在該分支開始工作階段，僅選取 `Reserve.swift`。為每個代理程式使用不同的名稱，選擇 **Antigravity** 並開啟 **Ultra**。輸出前請比較原始檔案和遮罩後的副本。
3. 用文字編輯器開啟輸出檔案夾中唯一的 Swift 檔案，將 `0.05` 改為 `0.08` 並儲存。
4. 在 Veil 中檢查變更，確認函式和變數已恢復原名。選取 `Reserve.swift`，將結果另存到其他位置。儲存庫中的值應仍為 `0.05`。

自動檢查無法保證隱私安全。請親自檢查副本。具備檔案讀取權限的本機代理程式仍可能存取原始檔案。

## Türkçe

[Yedi örnek dosyayı indirin](moonpost.zip)

Ay’da teslimat yapan bir ekip iniş için yakıt rezervini %5’ten %8’e çıkarmak istiyor. ZIP dosyası örnek Swift ve TypeScript kodu, ayarlar ve ayrılmış alan adlarını kullanan kurgusal iletişim bilgileri içerir. Kimlik bilgileri veya Git geçmişi içermez.

ZIP dosyasını mevcut depoların dışında yeni bir klasöre çıkarın. Git’in kurulu olduğundan emin olun. Terminal’de `Moonpost` klasörüne geçin ve aşağıdaki komutları çalıştırın. Örnek ad ve e-posta yalnızca bu commit için geçerlidir.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. Veil’de gizlilik denetimini açın. Yerel `flight/reserve` dalını seçin ve özel terim olarak `Moonpost` ekleyin. Taranan yedi dosyadan dördü işaretlenmelidir. Bunlardan biri sevkiyat adresini içerir.
2. Bu dalda oturum başlatın ve yalnızca `Reserve.swift` dosyasını seçin. Her aracıya ayrı adlar verin, **Antigravity** seçeneğini belirleyin ve **Ultra** modunu açın. Dışa aktarmadan önce asıl dosyayı maskelenmiş kopyayla karşılaştırın.
3. Dışa aktarılan tek Swift dosyasını bir metin düzenleyicisinde açın. `0.05` değerini `0.08` ile değiştirip kaydedin.
4. Veil’de değişiklikleri kontrol edin. İşlev ve değişken adlarının geri geldiğini doğrulayın. `Reserve.swift` dosyasını seçip sonucu ayrı bir yere kaydedin. Depodaki değer `0.05` olarak kalmalıdır.

Otomatik denetim gizliliği garanti etmez. Kopyayı kendiniz gözden geçirin. Dosya okuma izni olan yerel bir aracı asıl dosyaya yine de erişebilir.

## العربية

[تنزيل ملفات المثال السبعة](moonpost.zip)

يريد فريق لتوصيل الطرود على سطح القمر رفع احتياطي الوقود للهبوط من 5٪ إلى 8٪. يحتوي أرشيف ZIP على أمثلة بلُغتَي Swift وTypeScript وإعدادات وبيانات اتصال وهمية تستخدم نطاقات محجوزة. ولا يتضمن بيانات اعتماد أو سجل Git.

فك ضغط الأرشيف في مجلد جديد خارج أي مستودع. تأكد من تثبيت Git ثم افتح مجلد `Moonpost` في تطبيق «الطرفية» ونفّذ الأوامر التالية. يقتصر استخدام الاسم والبريد التجريبيين على هذا التسجيل في Git.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. افتح فحص الخصوصية في Veil واختر الفرع المحلي `flight/reserve`. أضف `Moonpost` مصطلحًا مخصصًا. يُفترض أن يشير الفحص إلى أربعة ملفات من السبعة، منها ملف يحتوي على عنوان فريق التوصيل.
2. ابدأ جلسة على هذا الفرع واختر `Reserve.swift` وحده. استخدم أسماء مختلفة لكل وكيل، واختر **Antigravity** وفعّل وضع **Ultra**. قارن الأصل بالنسخة المموّهة قبل تصديرها.
3. افتح ملف Swift الوحيد في المجلد المُصدّر بمحرر نصوص. غيّر القيمة من `0.05` إلى `0.08` واحفظ الملف.
4. راجع التعديلات في Veil وتحقق من استعادة الأسماء الأصلية للدوال والمتغيرات. اختر `Reserve.swift` واحفظ النتيجة في مكان منفصل. يجب أن تبقى القيمة `0.05` في المستودع.

لا يضمن الفحص التلقائي الخصوصية. راجع النسخة بنفسك. قد يتمكن وكيل محلي لديه إذن بقراءة الملفات من الوصول إلى الأصل.

## Nederlands

[Download de zeven voorbeeldbestanden](moonpost.zip)

Een bezorgteam op de maan wil de brandstofreserve voor de landing verhogen van 5% naar 8%. De ZIP bevat voorbeeldcode in Swift en TypeScript, instellingen en fictieve contactgegevens met gereserveerde domeinen. Er staan geen inloggegevens of Git-geschiedenis in.

Pak de ZIP uit in een nieuwe map buiten bestaande repository’s. Controleer of Git is geïnstalleerd, open de map `Moonpost` in Terminal en voer de volgende opdrachten uit. De voorbeeldnaam en het e-mailadres gelden alleen voor deze commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

1. Open de privacycontrole in Veil. Selecteer de lokale branch `flight/reserve` en voeg `Moonpost` toe als zoekterm. Vier van de zeven bestanden moeten gemarkeerd worden, waaronder het bestand met het adres van de bezorgdienst.
2. Start een sessie op deze branch en kies alleen `Reserve.swift`. Gebruik afzonderlijke namen per agent, kies **Antigravity** en schakel **Ultra** in. Vergelijk het origineel en de gemaskeerde kopie voordat je die exporteert.
3. Open het enige geëxporteerde Swift-bestand in een teksteditor. Vervang `0.05` door `0.08` en sla het bestand op.
4. Controleer de wijzigingen in Veil. Kijk of de oorspronkelijke functie- en variabelenamen zijn hersteld. Selecteer `Reserve.swift` en sla het resultaat apart op. De waarde in de repository moet `0.05` blijven.

Een automatische controle garandeert geen privacy. Lees de kopie zelf na. Een lokale agent met leesrechten kan mogelijk nog bij het origineel.
