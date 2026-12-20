window.PSS_DOCS_RU = {
  ui: {
    skipLink: 'Перейти к содержимому',
    navHome: 'Главная',
    navDocs: 'Документация',
    searchBtn: 'Поиск',
    searchBtnAria: 'Поиск по документации',
    searchTitle: 'Поиск по документации PSS',
    searchPlaceholder: 'Поиск по разделам, твикам, программам, командам, функциям...',
    searchEmpty: 'Ничего не найдено по запросу',
    searchNavHint: 'навигация',
    searchOpenHint: 'открыть',
    searchCloseHint: 'закрыть',
    tocHeading: 'На этой странице',
    tocOverview: 'Обзор',
    tocDetails: 'Подробности и разбор',
    tocPreview: 'Интерфейс',
    tocContacts: 'Контакты и ссылки',
    tocCatalog: 'Полный каталог',
    tocCodeDefault: 'Примеры кода',
    prev: 'Назад',
    next: 'Далее',
    copy: 'Копировать',
    copied: 'Скопировано',
    copyFailed: 'Ошибка копирования',
    entriesOf: '{shown} из {total} записей',
    docTitleSuffix: 'Документация PSS',
    menuToggleAria: 'Открыть меню документации',
    langToggleAria: 'Переключить язык документации'
  },
  sections: [
    {
      id: 'user-guide',
      title: 'РУКОВОДСТВО',
      pages: [
        'overview',
        'getting-started',
        'applications',
        'system-manager',
        'driver-tool',
        'system-cleanup',
        'wintool',
        'unattend',
        'zapret',
        'system-info',
        'activations',
        'cli-commands'
      ]
    },
    {
      id: 'code-reference',
      title: 'СПРАВОЧНИК КОДА',
      pages: [
        'architecture',
        'tweaks-reference',
        'functions-reference'
      ]
    },
    {
      id: 'feedback-contacts',
      title: 'ОБРАТНАЯ СВЯЗЬ',
      pages: [
        'contacts'
      ]
    }
  ],
  pages: {
    overview: {
      id: 'overview',
      group: 'РУКОВОДСТВО',
      navLabel: 'Обзор',
      title: 'Perdanga Software Solutions',
      lead: 'Универсальный PowerShell-инструментарий для развертывания софта, настройки Windows, загрузки драйверов, очистки системы, создания ISO и диагностики.',
      intro: [
        'Perdanga Software Solutions (PSS v2.1) объединяет быстрое консольное меню и семь нативных WPF-утилит в одном PowerShell-скрипте.',
        'PSS запускается одной командой irm | iex из PowerShell или локально через RunPSS.bat. Все действия записываются в журнал install_log_*.txt с отметкой времени и запрашивают подтверждение перед изменением системы.'
      ],
      screenshot: {
        src: '../assets/PSS.png',
        width: 1493,
        height: 797,
        alt: 'Главное консольное меню Perdanga Software Solutions v2.1',
        caption: 'Главное консольное меню: 24 отобранные программы, индикаторы установленных приложений и быстрые клавиши модулей.'
      },
      tabs: [
        {
          id: 'overview-modules',
          label: 'Основные модули',
          paragraphs: [
            'PSS сочетает терминальный лаунчер с управлением с клавиатуры и нативные тёмные WPF-окна в едином стиле с переключением языка EN / RU.'
          ],
          table: {
            caption: 'Встроенные модули PSS v2.1 и горячие клавиши',
            headers: ['Клавиша', 'Модуль', 'Функция входа', 'Назначение'],
            rows: [
              ['1-24', 'Установщик программ', 'Install-Programs', 'Пакетная установка, обновление, удаление и JSON-экспорт/импорт через Winget или Chocolatey.'],
              ['Влево/Вправо', 'Режим Essential Tweaks', 'Invoke-PssTweaks', 'Переключает главное меню на 10 обратимых твиков (включая Brave Debloat) и 3 быстрых действия.'],
              ['P', 'System Manager', 'Invoke-PerdangaSystemManager', 'WPF-центр: 236 программ, 69 твиков WinUtil, Windows Update, схемы питания, обслуживание и утилиты.'],
              ['D', 'DriverTool', 'Invoke-PerdangaDriverTool', 'Загрузка официальных драйверов мат. плат (ASUS, MSI, ASRock, Gigabyte, Colorful, Biostar) и видеокарт.'],
              ['S', 'System Cleanup', 'Invoke-PerdangaSystemCleanup', 'Многопоточная очистка кэшей Windows, 7 браузеров, инструментов разработки и приложений.'],
              ['M', 'WinTool', 'Invoke-PerdangaWinTool', 'Загрузка образов Windows 10/11 ISO и запись загрузочной USB-флешки с ускоренным копированием.'],
              ['F', 'Unattend.xml Generator', 'Create-UnattendXml', '5-вкладочный конструктор файлов autounattend.xml для автоматической установки Windows.'],
              ['Z', 'Zapret Manager', 'Invoke-PerdangaZapretManager', 'Управление службой обхода DPI, бенчмарк стратегий, режимы IPSet и диагностика конфликтов.'],
              ['I', 'System Information', 'Show-SystemInfo', 'Инспектор железа и ОС с экспортом отчётов в TXT, JSON и CSV.'],
              ['W / X / N / R', 'Активации и восстановление', 'Invoke-WindowsActivation / Invoke-SystemRepair', 'Активация Windows (MAS), патчер Spotify (SpotX), Windows Update и восстановление DISM + SFC.']
            ]
          }
        },
        {
          id: 'overview-integrations',
          label: 'Интеграции и экосистема',
          paragraphs: [
            'PSS интегрирует проверенные open-source проекты и фирменные утилиты Perdanga, доступные по команде soft.'
          ],
          bullets: [
            'Microsoft Activation Scripts ([massgravel/Microsoft-Activation-Scripts](https://github.com/massgravel/Microsoft-Activation-Scripts)) — вызывается клавишей [W].',
            'SpotX ([SpotX-Official/SpotX](https://github.com/SpotX-Official/SpotX)) — автоматический патчер клиента Spotify с флагом -new_theme по клавише [X].',
            'Каталог твиков и программ WinUtil ([christitustech/winutil](https://github.com/christitustech/winutil)) — встроенный GZip-сжатый JSON внутри System Manager.',
            'Zapret DPI Bypass ([flowseal/zapret-discord-youtube](https://github.com/flowseal/zapret-discord-youtube)) — управляется через Zapret Manager [Z].',
            'Perdanga Software Suite (команда soft) — прямые установщики релизов GitHub для [Perdanga-VSP](https://github.com/PerdangaSoftware/Perdanga-VSP), [Perdanga11](https://github.com/PerdangaSoftware/Perdanga11) и [Nova-Perdanga](https://github.com/PerdangaSoftware/Nova-Perdanga).'
          ]
        },
        {
          id: 'overview-requirements',
          label: 'Системные требования',
          bullets: [
            'ОС: Windows 10 (1903+) или Windows 11 (x64).',
            'PowerShell: встроенный Windows PowerShell 5.1 или PowerShell 7+.',
            'Права: права администратора (автоматический запрос UAC при запуске).',
            'Сеть: поддержка TLS 1.2 для удалённого запуска, пакетных менеджеров и проверки драйверов.',
            'Графическая сессия: .NET PresentationFramework (WPF) для GUI-модулей; на headless-системах автоматически используется консольный режим.'
          ]
        }
      ],
      codeHeading: 'Быстрый запуск',
      codeBlocks: [
        {
          title: 'Запуск одной строкой',
          lang: 'powershell',
          source: 'PowerShell',
          code: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/raw/main/PSS.ps1 | iex'
        }
      ]
    },

    'getting-started': {
      id: 'getting-started',
      group: 'РУКОВОДСТВО',
      navLabel: 'Начало работы',
      title: 'Начало работы',
      lead: 'Запустите PSS удалённо одной командой или локально из клонированного репозитория через RunPSS.bat.',
      intro: [
        'PSS автоматически определяет способ запуска. При выполнении через irm | iex загрузчик скачивает байты скрипта в %TEMP%\\PSS.ps1, добавляет UTF-8 BOM для корректного отображения рамок и кириллицы в Windows PowerShell 5.1 и открывает новое окно от имени администратора.',
        'При локальном запуске с диска скрипт проверяет права администратора и при необходимости перезапускает себя с -Verb RunAs.'
      ],
      tabs: [
        {
          id: 'gs-remote',
          label: 'Удалённый запуск (irm | iex)',
          bullets: [
            'Нажмите Win + X и откройте Терминал или Windows PowerShell.',
            'Вставьте команду запуска ниже и нажмите Enter.',
            'Подтвердите запрос UAC при повышении прав до администратора.',
            'Дождитесь инициализации меню, проверки Winget / Chocolatey и сканирования установленных программ.'
          ],
          codeBlocks: [
            {
              title: 'Прямой запуск PSS с GitLab',
              lang: 'powershell',
              source: 'PowerShell 5.1 / 7+',
              code: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/raw/main/PSS.ps1 | iex'
            }
          ],
          callout: {
            type: 'tip',
            title: 'Почему PSS.ps1 хранится в Git без UTF-8 BOM',
            text: 'В Windows PowerShell 5.1 командлет Invoke-Expression воспринимает ведущий UTF-8 BOM как часть первого токена, из-за чего ломается блок <# . Поэтому PSS.ps1 хранится в GitLab без BOM, а BOM добавляется только во временную копию %TEMP%\\PSS.ps1 перед запуском через -File.'
          }
        },
        {
          id: 'gs-local',
          label: 'Локальный запуск (RunPSS.bat)',
          paragraphs: [
            'При локальном клонировании репозитория запускайте RunPSS.bat от имени администратора. Файл проверяет права через net session, наличие PowerShell 5+ в PATH, добавляет UTF-8 BOM во временную копию %TEMP%\\PSS.ps1 и стартует скрипт с флагами -NoProfile -ExecutionPolicy Bypass.'
          ],
          codeBlocks: [
            {
              title: 'Клонирование и локальный запуск',
              lang: 'powershell',
              source: 'Command Prompt / PowerShell',
              code: 'git clone https://gitlab.com/perdanga/perdanga-software-solutions.git\ncd perdanga-software-solutions\n.\\RunPSS.bat'
            },
            {
              title: 'Повышение прав и BOM в RunPSS.bat',
              lang: 'powershell',
              source: 'RunPSS.bat:L46',
              code: 'powershell -NoProfile -ExecutionPolicy Bypass -Command "\n  $src = \'%~dp0PSS.ps1\'\n  $dst = Join-Path $env:TEMP \'PSS.ps1\'\n  $b = [IO.File]::ReadAllBytes($src)\n  if ($b.Length -ge 3 -and $b[0] -eq 0xEF -and $b[1] -eq 0xBB -and $b[2] -eq 0xBF) {\n    $target = $src\n  } else {\n    $bom = [byte[]]@(0xEF,0xBB,0xBF)\n    $all = New-Object byte[] ($b.Length + 3)\n    [Array]::Copy($bom,0,$all,0,3)\n    [Array]::Copy($b,0,$all,3,$b.Length)\n    [IO.File]::WriteAllBytes($dst,$all)\n    $target = $dst\n  }\n  Start-Process powershell -ArgumentList @(\'-NoProfile\',\'-ExecutionPolicy\',\'Bypass\',\'-File\',\"`\"$target`\"\") -Verb RunAs\n"'
            }
          ]
        },
        {
          id: 'gs-navigation',
          label: 'Навигация и режимы меню',
          bullets: [
            'Вводите номера через пробел или запятую (например, 1 3 5 или 1-4) для пакетной установки программ.',
            'Нажимайте стрелки Влево / Вправо при пустой строке ввода для переключения между режимом программ ([PSS]:) и режимом Essential Tweaks ([PSS/Tweaks]:).',
            'Введите букву опции (P, D, S, M, F, Z, I, W, X, N, R, V, G, E), чтобы открыть нужный модуль или действие.',
            'Введите help или ? в любой момент для открытия двухстраничной справки по командам.',
            'Введите log, чтобы открыть текущий файл журнала install_log_YYYYMMDD_HHMMSS.txt в Блокноте.'
          ]
        }
      ]
    },

    applications: {
      id: 'applications',
      group: 'РУКОВОДСТВО',
      navLabel: 'Программы',
      title: 'Программы',
      lead: 'Установка, обновление, удаление, поиск, экспорт и импорт приложений из единого консольного интерфейса на базе Winget и Chocolatey.',
      intro: [
        'Главное консольное меню содержит 24 популярные программы Windows в алфавитном порядке с автоматической проверкой установки через Update-InstalledProgramMap и живым предпросмотром выбранных пунктов при наборе.',
        'Нажмите V для переключения пакетного менеджера между Winget (по умолчанию) и Chocolatey (устанавливается автоматически через Install-Chocolatey). Для расширенного каталога из 236 программ откройте Perdanga System Manager [P].'
      ],
      screenshot: {
        src: '../assets/PSS.png',
        width: 1493,
        height: 797,
        alt: 'Каталог приложений в консоли PSS',
        caption: 'Встроенный каталог из 24 программ с зелёными индикаторами установленного софта, переключателем менеджера [V] и превью ввода.'
      },
      tabs: [
        {
          id: 'apps-install',
          label: 'Установка и обновление',
          bullets: [
            'Вводите отдельные номера (1 5 12), диапазоны (1-6) или all для массовой установки.',
            'Живое превью сразу под строкой ввода показывает названия совпавших программ ещё до нажатия Enter.',
            'Команда up <номера> или up all сверяет установленные и актуальные версии через Get-ProgramVersionDetails и обновляет устаревшие пакеты.',
            'Спецобработчики автоматически настраивают нестандартные пакеты: Install-NvidiaApp, Register-ImageGlassAssociations и Register-OCCTShortcut.',
            'Команда find <запрос> ищет пакеты напрямую в Winget или Chocolatey и позволяет поставить любой ID вне базового списка.'
          ],
          codeBlocks: [
            {
              title: 'Основные команды управления программами',
              lang: 'powershell',
              source: 'Строка PSS [PSS]:',
              code: '1 3 5 12\n1-5 18\nup all\nup 3 7\nfind notepad++'
            }
          ]
        },
        {
          id: 'apps-uninstall',
          label: 'Удаление',
          bullets: [
            'Используйте del <номера>, rm <номера> или uninstall <номера> для удаления выбранных программ.',
            'Поддерживаются отдельные номера (del 3), диапазоны (del 1-4) и массовое удаление (del all) с окном подтверждения.',
            'Для спецприложений автоматически запускаются очищающие обработчики: Uninstall-NvidiaApp, Unregister-ImageGlassAssociations и Unregister-OCCTShortcut.'
          ],
          codeBlocks: [
            {
              title: 'Команды удаления',
              lang: 'powershell',
              source: 'Строка PSS [PSS]:',
              code: 'del 4 8\nrm 1-3\nuninstall 12'
            }
          ]
        },
        {
          id: 'apps-export',
          label: 'Экспорт и импорт JSON',
          paragraphs: [
            'Сохраните переносимый JSON-профиль установленных или выбранных программ, чтобы быстро развернуть тот же набор на чистой Windows.'
          ],
          bullets: [
            'exp — находит установленные программы из каталога PSS и предлагает сохранить их в JSON (либо укажите номера вручную: exp 1 3 5).',
            'imp <путь-или-url> — загружает локальный JSON или удалённую HTTPS-ссылку через Import-ProgramSelection, показывает совпадения и ставит всё одним пакетом.',
            'Поддерживаются как нативный JSON-формат PSS, так и списки приложений WinUtil.'
          ],
          codeBlocks: [
            {
              title: 'Экспорт и импорт профилей',
              lang: 'powershell',
              source: 'Строка PSS [PSS]:',
              code: 'exp\nexp 1 3 7 18\nimp C:\\Users\\Admin\\Desktop\\pss_apps.json\nimp https://example.com/my-setup.json'
            }
          ]
        },
        {
          id: 'apps-soft',
          label: 'Софт Perdanga (soft)',
          paragraphs: [
            'Команда soft открывает Invoke-PerdangaSoftMenu — подменю с проверкой последних релизов GitHub для фирменных утилит PerdangaSoftware.'
          ],
          bullets: [
            '[1] Perdanga VSP (Install-PerdangaVSP / Uninstall-PerdangaVSP) — [PerdangaSoftware/Perdanga-VSP](https://github.com/PerdangaSoftware/Perdanga-VSP).',
            '[2] Perdanga11 (Install-Perdanga11 / Uninstall-Perdanga11) — [PerdangaSoftware/Perdanga11](https://github.com/PerdangaSoftware/Perdanga11).',
            '[3] Nova-Perdanga (Install-NovaPerdanga / Uninstall-NovaPerdanga) — [PerdangaSoftware/Nova-Perdanga](https://github.com/PerdangaSoftware/Nova-Perdanga).',
            'Быстрые вызовы: soft 1, soft all или soft del 2.'
          ]
        },
        {
          id: 'apps-catalog',
          label: 'Встроенный каталог (24)',
          table: {
            caption: '24 встроенные программы в PSS.ps1 ($programs)',
            headers: ['#', 'Программа', 'Winget ID', 'Chocolatey ID'],
            rows: [
              ['1', '7-Zip', '7zip.7zip', '7zip.install'],
              ['2', 'Antigravity', 'Google.Antigravity', 'antigravity'],
              ['3', 'Brave', 'Brave.Brave', 'brave'],
              ['4', 'Cloudflare WARP', 'Cloudflare.Warp', 'warp'],
              ['5', 'Discord', 'Discord.Discord', 'discord'],
              ['6', 'File Converter', 'AdrienAllard.FileConverter', 'file-converter'],
              ['7', 'Git', 'Git.Git', 'git'],
              ['8', 'Google Chrome', 'Google.Chrome', 'googlechrome'],
              ['9', 'ImageGlass', 'DuongDieuPhap.ImageGlass', 'imageglass'],
              ['10', 'NanaZip', 'M2Team.NanaZip', 'nanazip'],
              ['11', 'Nilesoft Shell', 'Nilesoft.Shell', 'nilesoft-shell'],
              ['12', 'Nvidia App', 'nvidia-app (direct)', 'nvidia-app'],
              ['13', 'OBS Studio', 'OBSProject.OBSStudio', 'obs-studio'],
              ['14', 'OCCT', 'OCBase.OCCT.Personal', 'occt'],
              ['15', 'qBittorrent', 'qBittorrent.qBittorrent', 'qbittorrent'],
              ['16', 'Revo Uninstaller', 'RevoUninstaller.RevoUninstaller', 'revo-uninstaller'],
              ['17', 'Spotify', 'Spotify.Spotify', 'spotify'],
              ['18', 'Steam', 'Valve.Steam', 'steam-client'],
              ['19', 'Telegram', 'Telegram.TelegramDesktop', 'telegram'],
              ['20', 'Visual C++ Redists', 'Microsoft.VCRedist.2015+.x64', 'vcredist-all'],
              ['21', 'VLC', 'VideoLAN.VLC', 'vlc'],
              ['22', 'VSCodium', 'VSCodium.VSCodium', 'vscodium'],
              ['23', 'WinRAR', 'RARLab.WinRAR', 'winrar'],
              ['24', 'WizTree', 'AntibodySoftware.WizTree', 'wiztree']
            ]
          }
        }
      ],
      codeBlocks: [
        {
          title: 'Определение установленных программ',
          lang: 'powershell',
          source: 'PSS.ps1:L16868-L16913 (Update-InstalledProgramMap)',
          code: 'function Update-InstalledProgramMap {\n    $script:installedProgramMap = @{}\n    $regPaths = @(\n        "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*",\n        "HKLM:\\SOFTWARE\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*",\n        "HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*"\n    )\n    $allNames = (Get-ItemProperty $regPaths -ErrorAction SilentlyContinue).DisplayName\n    foreach ($k in $rules.Keys) {\n        $script:installedProgramMap[$k] = [bool](& $rules[$k])\n    }\n}'
        }
      ]
    },

    'system-manager': {
      id: 'system-manager',
      group: 'РУКОВОДСТВО',
      navLabel: 'System Manager',
      title: 'Perdanga System Manager',
      lead: 'Полноценный WPF-центр управления: 236 приложений, 69 твиков WinUtil с подсветкой активных параметров, политики Windows Update, обслуживание, быстрые утилиты, схемы питания и сведения о системе.',
      intro: [
        'Запускается клавишей P из главного меню (Invoke-PerdangaSystemManager). Все тяжёлые операции выполняются асинхронно в фоновом runspace через Start-BackgroundTask, поэтому интерфейс не зависает и в реальном времени выводит лог в нижнюю панель.',
        'Внутри System Manager вшиты сжатые GZip JSON-каталоги на 236 программ в 10 категориях и 69 твиков, синхронизированных с WinUtil, а также переключение языка интерфейса EN / RU.'
      ],
      screenshot: {
        src: '../assets/SystemManager.png',
        width: 1440,
        height: 868,
        alt: 'Окно Perdanga System Manager',
        caption: 'Perdanga System Manager: 7 вкладок навигации, живой поиск, фоновые задачи и встроенный консольный лог.'
      },
      tabs: [
        {
          id: 'sm-installs',
          label: 'Установка (236 программ)',
          paragraphs: [
            'Каталог из 236 приложений в 10 категориях с индикаторами установленного софта, фильтрацией и установкой через Winget / Chocolatey.'
          ],
          table: {
            caption: 'Категории приложений внутри System Manager (всего 236)',
            headers: ['Категория', 'Кол-во', 'Примеры программ'],
            rows: [
              ['Browsers', '15', 'Brave, Chrome, Chromium, Edge, Firefox, LibreWolf, Floorp, Vivaldi, Zen'],
              ['Communications', '18', 'Discord, Element, Proton Mail, Signal, Telegram, Thunderbird, Vesktop'],
              ['Development', '41', 'Git, VS Code, VSCodium, Docker, Python, Node.js, CMake, Claude Code, Bruno'],
              ['Document', '17', 'LibreOffice, Obsidian, Joplin, Foxit PDF Reader, Adobe Reader, NAPS2'],
              ['Games', '17', 'Steam, Epic Games, Battle.net, EA App, Playnite, Cemu, GeForce NOW'],
              ['Microsoft Tools', '18', 'Autoruns, Sysinternals, DISMTools, NTLite, .NET Desktop Runtimes 6/8/9'],
              ['Multimedia Tools', '22', 'OBS Studio, VLC, Audacity, Blender, AIMP, EarTrumpet, File Converter'],
              ['Pro Tools', '19', 'CPU-Z, GPU-Z, DDU, Cinebench R23, HWiNFO, Advanced IP Scanner, Wireshark'],
              ['Selfhosted Tools', '12', 'Jellyfin, Kodi, LocalSend, Moonlight, NetBird, Tailscale, Syncthing'],
              ['Utilities', '57', '7-Zip, 1Password, Bitwarden, PowerToys, WizTree, AutoHotkey, Everything']
            ]
          }
        },
        {
          id: 'sm-tweaks',
          label: 'Твики системы (69)',
          bullets: [
            'Разделены на Essential Tweaks, Advanced Tweaks - CAUTION и Customize Preferences.',
            'Функция Scan-AppliedTweaks проверяет ключи реестра, службы, ACL и системные флаги при открытии, подсвечивая уже активные твики бейджем Active.',
            'Отдельная кнопка Create Restore Point вынесена на панель инструментов, чтобы создание точки восстановления не смешивалось с очередью твиков.',
            'Поддерживаются Apply Selected и Undo Selected с возвратом исходных значений реестра, типов запуска служб и ACL Microsoft Store.',
            'Полная таблица всех 69 твиков находится в разделе Справочник кода → Справочник твиков.'
          ]
        },
        {
          id: 'sm-wu',
          label: 'Windows Update',
          bullets: [
            'Recommended Security Profile — откладывает крупные обновления функций на 365 дней, сохраняя критические патчи безопасности и Defender (задержка 4 дня), блокирует перезапись драйверов, принудительные перезагрузки и P2P-раздачу.',
            'Windows Default — возвращает заводские политики Windows Update, автоматический запуск служб и стандартные задания планировщика.',
            'Pause / Disable Updates — включает политику NoAutoUpdate, останавливает службы обновлений и отключает фоновые триггеры для тестовых и оффлайн-систем.',
            'При переходе на вкладку WU_CheckStatus автоматически считывает текущие политики обновлений.'
          ],
          screenshot: {
            src: '../assets/SystemManagerWU.png',
            width: 1438,
            height: 687,
            alt: 'Вкладка Windows Update в Perdanga System Manager',
            caption: 'Вкладка Windows Update с профилями Recommended Security Profile, Windows Default и Pause / Disable Updates.'
          }
        },
        {
          id: 'sm-maint',
          label: 'Обслуживание (16)',
          table: {
            caption: 'Карточки обслуживания системы в один клик',
            headers: ['Действие', 'Тег задачи', 'Что делает'],
            rows: [
              ['Enable CompactOS', 'Maint_CompactOS', 'Сжимает системные бинарники через compact /CompactOS:always (экономия 2–4 ГБ).'],
              ['Reset Windows Store', 'Maint_ResetStore', 'Запускает wsreset и сбрасывает повреждённый кэш Microsoft Store.'],
              ['Force Time Sync', 'Maint_TimeSync', 'Принудительно синхронизирует системное время с NTP-сервером через w32tm /resync.'],
              ['DNS: Google / Cloudflare / DHCP', 'SetDNS:*', 'Назначает IPv4 + IPv6 DNS-серверы (8.8.8.8, 1.1.1.1 или авто DHCP).'],
              ['Update Repair', 'Maint_ResetUpdates', 'Останавливает службы обновлений, очищает SoftwareDistribution/catroot2 и перезапускает их.'],
              ['Deep Cleanup', 'Maint_Cleanup', 'Запускает DISM StartComponentCleanup для очистки хранилища компонентов WinSxS.'],
              ['Network Reset', 'Maint_Network', 'Очищает DNS-кэш, сбрасывает стек TCP/IP и каталог Winsock.'],
              ['Rebuild Icon / Font Cache', 'Maint_IconCache / Maint_RebuildFontCache', 'Пересоздаёт повреждённый кэш иконок или шрифтов и перезапускает Проводник.'],
              ['Reinstall Package Mgr', 'Maint_ReinstallPackageManager', 'Восстанавливает или переустанавливает Winget / Chocolatey.'],
              ['Remove OneDrive', 'Maint_RemoveOneDrive', 'Безопасно удаляет OneDrive, защищая пользовательские файлы через ACL.'],
              ['Export Drivers', 'Maint_ExportDrivers', 'Создаёт резервную копию сторонних драйверов в C:\\DriversBackup через Export-WindowsDriver.'],
              ['Clear Event Logs', 'Maint_ClearEventLogs', 'Очищает все журналы событий Windows через wevtutil.'],
              ['Enable SSH Server', 'Maint_EnableSSH', 'Устанавливает и запускает встроенный Windows OpenSSH Server.']
            ]
          }
        },
        {
          id: 'sm-tools-power',
          label: 'Утилиты и схемы питания',
          bullets: [
            'Быстрые утилиты (11 ярлыков): Панель управления, Сетевые подключения (ncpa.cpl), Электропитание (powercfg.cpl), Звук (mmsys.cpl), Свойства системы (sysdm.cpl), Учётные записи (netplwiz), Редактор реестра, Службы (services.msc), Режим Бога, Диспетчер задач и Перезапуск Проводника.',
            'Схемы питания (Update-PowerCards): отображает все планы powercfg с отметкой активного, позволяет переключать их в один клик, добавить скрытую схему Ultimate Performance (e9a42b02-d5df-448d-aa00-03f14749eb61) или сбросить схемы по умолчанию.'
          ]
        }
      ],
      codeBlocks: [
        {
          title: 'Определение активных твиков в системе',
          lang: 'powershell',
          source: 'PSS.ps1:L2359-L2405 (Scan-AppliedTweaks)',
          code: 'function Scan-AppliedTweaks {\n    $applied = [System.Collections.Generic.HashSet[string]]::new()\n    foreach ($prop in $sync.TweaksConfig.PSObject.Properties) {\n        $tKey = $prop.Name\n        $entry = $prop.Value\n        if ($entry.Type -eq "Button" -or $entry.Type -eq "Combobox" -or $tKey -eq "WPFTweaksRestorePoint") { continue }\n        $allMatched = $true\n        if ($entry.registry) {\n            foreach ($r in $entry.registry) {\n                $val = (Get-ItemProperty -Path $r.Path -Name $r.Name -ErrorAction SilentlyContinue).($r.Name)\n                if ("$val" -ne "$($r.Value)") { $allMatched = $false; break }\n            }\n        }\n        if ($allMatched) { [void]$applied.Add($tKey) }\n    }\n    return $applied\n}'
        }
      ]
    },

    'driver-tool': {
      id: 'driver-tool',
      group: 'РУКОВОДСТВО',
      navLabel: 'DriverTool',
      title: 'Perdanga DriverTool',
      lead: 'Автоматическое определение материнской платы, CPU, BIOS и GPU, сравнение установленных и свежих версий, прямая загрузка с официальных CDN производителей и авто-распаковка по папкам.',
      intro: [
        'Клавиша D в главном меню запускает Invoke-PerdangaDriverTool. Модуль сканирует WMI/CIM и PnP-устройства через Detect-Hardware и Scan-InstalledDrivers, получает официальные ссылки через Get-PssMotherboardDrivers и Get-PssGpuDriver и показывает рядом колонки INSTALLED и LATEST с цветовой подсветкой статусов (Latest) и (Update).',
        'Файлы сохраняются в Desktop\\Drivers(<Модель>)\\<Компонент>\\ (Chipset, LAN, Audio, Wi-Fi, Bluetooth, GPU, BIOS), а ZIP-архивы автоматически распаковываются в подпапки своих компонентов для немедленного запуска Install Selected.'
      ],
      screenshot: {
        src: '../assets/DriverTool.png',
        width: 956,
        height: 796,
        alt: 'Окно Perdanga DriverTool',
        caption: 'DriverTool: определение платы, BIOS и видеокарты, сравнение версий и прямые ссылки с официальных CDN.'
      },
      tabs: [
        {
          id: 'dt-motherboards',
          label: 'Производители плат',
          paragraphs: [
            'DriverTool строго соблюдает официальные домены производителей — для каждой платы архивы скачиваются только с её родного CDN или портала поддержки.'
          ],
          table: {
            caption: 'Поддерживаемые вендоры материнских плат и стратегия поиска',
            headers: ['Вендор', 'Логика получения ссылок', 'Официальный домен'],
            rows: [
              ['ASRock', 'Парсит официальную страницу index.asp#Download и BIOS; при WAF-защите HTML переходит на бережные пакетные HEAD-проверки официального CDN ASRock (Chipset, Realtek/Intel LAN, Audio, BIOS).', 'download.asrock.com'],
              ['ASUS', 'Запрашивает официальный API поддержки ASUS (pdapi) и подбирает архивы Windows 11/10 для Chipset, LAN, Audio, Wi-Fi, Bluetooth и BIOS.', 'dlcdnets.asus.com'],
              ['MSI', 'Использует официальный API MSI, XML-каталог Live Update (по коду MS-xxxx) и проверенные архивы CDN MSI.', 'download.msi.com'],
              ['Gigabyte', 'Разбирает официальные страницы поддержки Gigabyte для BIOS (формат Fxx) и Windows-драйверов.', 'download.gigabyte.com'],
              ['Colorful и Biostar', 'Нормализует название модели платы и формирует прямую ссылку на официальную страницу поддержки.', '[en.colorful.cn](https://en.colorful.cn) / [biostar.com.tw](https://www.biostar.com.tw)']
            ]
          }
        },
        {
          id: 'dt-gpu',
          label: 'Драйверы видеокарт',
          bullets: [
            'NVIDIA (Get-PssGpuDriver): считывает PCI Device ID и тип системы (Desktop/Laptop через Win32_SystemEnclosure), находит официальный WHQL Game Ready драйвер на us.download.nvidia.com и конвертирует WDDM-строку Windows (например, 32.0.15.6147 → 561.47) через Convert-NvidiaWddmVersion.',
            'AMD Radeon: получает свежий установщик Adrenalin Edition напрямую с drivers.amd.com.',
            'Intel Arc / UHD: находит официальный установщик графики Windows на downloadmirror.intel.com.'
          ]
        },
        {
          id: 'dt-versions',
          label: 'Сравнение версий',
          paragraphs: [
            'Функция Compare-PssVersions корректно сравнивает нестандартные форматы версий разных производителей:'
          ],
          bullets: [
            'Буквенно-цифровой BIOS MSI: разбирает E7E51AMS.1A0 / v1.A2 в ветку и base-36 рейтинг через Convert-MsiBiosKey.',
            'BIOS Gigabyte серии F: корректно сравнивает F10 и F10a — финальный релиз F10 всегда новее бета-версии F10a.',
            'Нормализация Realtek LAN: сопоставляет INF-версию Windows (10.80.50.407) с архивной датой Realtek (10.080.0525.2026) по серии релиза (10.80 == 10.080).',
            'Многосегментные версии: пошагово численно сравнивает Chipset (8.09.10.2141), GPU (621.47) и BIOS ASRock (4.43 vs 4.70).'
          ]
        },
        {
          id: 'dt-extract',
          label: 'Загрузка, распаковка и установка',
          bullets: [
            'Загрузки сохраняются по структуре Desktop\\Drivers(<Модель>)\\<Компонент>\\ (Chipset\\, LAN\\, Audio\\, Wi-Fi\\, Bluetooth\\, GPU\\, BIOS\\).',
            'Каждый скачанный .zip автоматически распаковывается в папку своего компонента через .NET ZipFile (с резервным Expand-Archive).',
            'Кнопка Install Selected ищет главный установщик через Find-PackageInstaller (приоритет: AsrSetup.exe, Setup.exe, установщики Chipset/Adrenalin/GeForce, либо .inf через pnputil /add-driver).',
            'Прошивка BIOS скачивается и распаковывается без автозапуска — готовый файл можно сразу скопировать на FAT32-флешку для Instant Flash / BIOS Flashback.'
          ]
        }
      ],
      codeBlocks: [
        {
          title: 'Сравнение версий с учётом форматов вендоров',
          lang: 'powershell',
          source: 'PSS.ps1:L8890-L8961 (Compare-PssVersions)',
          code: 'if ($s1 -match \'(?i)^F(\\d+)([a-z])?$\' -and $s2 -match \'(?i)^F(\\d+)([a-z])?$\') {\n    $g1 = [regex]::Match($s1, \'(?i)^F(\\d+)([a-z])?$\')\n    $g2 = [regex]::Match($s2, \'(?i)^F(\\d+)([a-z])?$\')\n    $n1 = [int]$g1.Groups[1].Value; $n2 = [int]$g2.Groups[1].Value\n    if ($n1 -ne $n2) { return [Math]::Sign($n1 - $n2) }\n    $b1 = if ($g1.Groups[2].Success) { [int][char]$g1.Groups[2].Value.ToLower() } else { 999 }\n    $b2 = if ($g2.Groups[2].Success) { [int][char]$g2.Groups[2].Value.ToLower() } else { 999 }\n    return [Math]::Sign($b1 - $b2)\n}\n\nif ($c1 -match \'^10\\.(\\d{1,3})\\.\\d+\\.\\d+$\' -and $c1 -notmatch \'\\.20\\d{2}$\' -and $c2 -match \'^10\\.0?(\\d{1,3})\\.\\d{4}\\.20\\d{2}$\') {\n    $rm1 = [int]([regex]::Match($c1, \'^10\\.(\\d{1,3})\\.\').Groups[1].Value)\n    $rm2 = [int]([regex]::Match($c2, \'^10\\.0?(\\d{1,3})\\.\').Groups[1].Value)\n    return [Math]::Sign($rm1 - $rm2)\n}'
        },
        {
          title: 'Приоритетный поиск установщика в архиве',
          lang: 'powershell',
          source: 'PSS.ps1:L11290-L11311 (Find-PackageInstaller)',
          code: 'function Find-PackageInstaller($extractPath) {\n    $files = Get-ChildItem -Path $extractPath -Recurse -File -ErrorAction SilentlyContinue\n    $executables = $files | Where-Object {\n        $_.Extension -match "\\.(exe|bat|cmd)$" -and $_.Name -notmatch "(unins|remove|uninstall)"\n    }\n    if ($executables.Count -eq 0) { return $null }\n    return $executables | Sort-Object {\n        if ($_.Name -match "^AsrSetup\\.exe$") { 0 }\n        elseif ($_.Name -match "^Setup\\.exe$") { 1 }\n        elseif ($_.Name -match ".*(Chipset|Adrenalin|GeForce).*Software.*\\.exe$|.*(desktop|notebook)-win.*\\.exe$") { 2 }\n        elseif ($_.Name -match "^Install.*\\.exe$") { 4 }\n        elseif ($_.Name -match ".*Setup.*\\.exe$") { 5 }\n        else { 10 }\n    } | Select-Object -First 1\n}'
        }
      ]
    },

    'system-cleanup': {
      id: 'system-cleanup',
      group: 'РУКОВОДСТВО',
      navLabel: 'System Cleanup',
      title: 'Perdanga System Cleanup',
      lead: 'Глубокий сканер мусорных файлов и кэшей с разбивкой по категориям, асинхронным подсчётом размеров и безопасным удалением.',
      intro: [
        'Клавиша S открывает Invoke-PerdangaSystemCleanup. Утилита сканирует системные каталоги, 7 браузеров, кэши разработчика и кэши приложений (включая шейдеры GPU, LocalLow и ProgramData) в фоновом runspace без подвисаний интерфейса.',
        'Вы можете отмечать как целые категории, так и отдельные пункты, видеть точный объём освобождаемого места до удаления и в любой момент остановить скан через Stop-CleanupRunspace.'
      ],
      screenshot: {
        src: '../assets/SystemCleanup.png',
        width: 819,
        height: 658,
        alt: 'Окно Perdanga System Cleanup',
        caption: 'Дерево категорий с подсчётом объёма по каждому пункту и общим размером очищаемых файлов.'
      },
      tabs: [
        {
          id: 'sc-system',
          label: 'Системные файлы',
          bullets: [
            'Временные файлы Windows (%TEMP%, Windows\\Temp, ProgramData\\Temp, LocalLow\\Temp, SquirrelTemp, ServiceProfiles Temp).',
            'Кэш Windows Update (SoftwareDistribution\\Download, DataStore\\Logs, логи WindowsUpdate).',
            'Кэш оптимизации доставки (P2P-кэш и журналы Delivery Optimization).',
            'Логи Windows, диагностики и ETL-журналы (WDI, SleepStudy, USOShared, ElevatedDiagnostics).',
            'Дампы памяти и сбоев (Minidump, CrashDumps, LiveKernelReports, MEMORY.DMP).',
            'Prefetch, кэш эскизов (thumbcache_*.db), кэш иконок (iconcache_*.db), кэш шрифтов.',
            'Кэш Microsoft Store и пакетных менеджеров (WinGet, Chocolatey, Scoop).',
            'Отчёты об ошибках WER, временные файлы Windows Search, история Windows Defender, DNS-кэш и Корзина.'
          ]
        },
        {
          id: 'sc-browsers',
          label: 'Браузеры (7)',
          bullets: [
            'Google Chrome (Cache, Code Cache, GPUCache, DawnCache, GrShaderCache по всем профилям).',
            'Microsoft Edge.',
            'Mozilla Firefox и форки (cache2, startupCache, shader-cache).',
            'Brave Browser.',
            'Opera и Opera GX.',
            'Vivaldi.',
            'Яндекс Браузер и Arc.'
          ]
        },
        {
          id: 'sc-dev',
          label: 'Кэши разработчика',
          bullets: [
            'npm (%APPDATA%\\npm-cache, .npm\\_cacache, _logs).',
            'Pip, uv, Poetry, Ruff, Pre-commit и Python-кэши.',
            'NuGet (v3-cache, http-cache, plugins-cache, NuGetScratch).',
            'Yarn, pnpm и Bun.',
            'Gradle, Cargo, Go build и Composer.',
            'Electron, electron-builder, node-gyp и TypeScript.',
            'Кэши JetBrains IDE, Visual Studio ComponentModel/Shadow и %USERPROFILE%\\.cache.'
          ]
        },
        {
          id: 'sc-apps',
          label: 'Приложения и шейдеры GPU',
          bullets: [
            'NVIDIA DXCache, GLCache, ComputeCache и кэш шейдеров DirectX.',
            'AMD DxCache, GLcache и DxcCache.',
            'Discord, Telegram, Steam, Epic Games, Spotify, OBS, Adobe и автоматически находимые Electron/Chromium-кэши в AppData через Add-AppCandidate.',
            'Заблокированные активными процессами файлы аккуратно пропускаются, не прерывая очистку остальных.'
          ]
        }
      ],
      codeBlocks: [
        {
          title: 'Разрешение путей с масками',
          lang: 'powershell',
          source: 'PSS.ps1:L7744-L7764 (Resolve-TargetPaths)',
          code: 'function Resolve-TargetPaths([string[]]$Patterns) {\n    $resolved = [System.Collections.Generic.List[string]]::new()\n    foreach ($p in $Patterns) {\n        if ([string]::IsNullOrWhiteSpace($p)) { continue }\n        if ($p.Contains(\'*\') -or $p.Contains(\'?\')) {\n            $items = Get-Item -Path $p -Force -ErrorAction SilentlyContinue\n            foreach ($it in $items) { [void]$resolved.Add($it.FullName) }\n        } elseif (Test-Path -LiteralPath $p) {\n            [void]$resolved.Add($p)\n        }\n    }\n    return $resolved\n}'
        }
      ]
    },

    wintool: {
      id: 'wintool',
      group: 'РУКОВОДСТВО',
      navLabel: 'WinTool',
      title: 'Perdanga WinTool',
      lead: 'Загрузка официальных ISO-образов Windows 10 и Windows 11 и создание загрузочных USB-накопителей с быстрым C#-копировщиком.',
      intro: [
        'Клавиша M в главном меню открывает Invoke-PerdangaWinTool. В одном окне объединены прямая загрузка ISO с отображением прогресса и отменой, а также разметка и запись загрузочной USB-флешки.',
        'Прямо из WinTool можно открыть генератор Unattend.xml, чтобы положить готовый autounattend.xml в корень записанной флешки.'
      ],
      screenshot: {
        src: '../assets/WinTool.png',
        width: 798,
        height: 532,
        alt: 'Окно Perdanga WinTool',
        caption: 'Интерфейс WinTool для скачивания образов Windows 10/11 (EN / RU) и записи на съёмные USB-носители.'
      },
      tabs: [
        {
          id: 'wt-download',
          label: 'Загрузка ISO',
          bullets: [
            'Поддерживаются Windows 11 (26H2 / 24H2) и Windows 10 (22H2) на английском (en-us) и русском (ru-ru) языках.',
            'Асинхронная загрузка через WebClient.DownloadFileAsync с прогресс-баром в реальном времени и мгновенной отменой кнопкой Stop.',
            'При отмене загрузки недокачанный .iso файл автоматически удаляется.'
          ]
        },
        {
          id: 'wt-usb',
          label: 'Загрузочная USB-флешка',
          bullets: [
            'Автоматически определяет съёмные USB-диски через Get-Disk (BusType -match USB или IsRemovable) с кнопкой Refresh.',
            'Монтирует выбранный .iso через Mount-DiskImage, размечает и форматирует флешку, затем копирует файлы встроенным C# классом [FastCopier].',
            'После завершения или остановки корректно размонтирует образ через Dismount-DiskImage.'
          ],
          callout: {
            type: 'warning',
            title: 'Предупреждение об удалении данных',
            text: 'Создание загрузочной USB-флешки полностью очищает все разделы и файлы на выбранном накопителе. Перед нажатием Burn проверьте номер диска и его объём.'
          }
        }
      ],
      codeBlocks: [
        {
          title: 'Определение USB и монтирование ISO',
          lang: 'powershell',
          source: 'PSS.ps1:L7242-L7360 (Invoke-PerdangaWinTool)',
          code: '$drives = Get-Disk | Where-Object { $_.BusType -match \'USB\' -or $_.IsRemovable -eq $true }\n$isoImg = Get-DiskImage -ImagePath $txtIsoBurn.Text -ErrorAction SilentlyContinue\nif (-not $isoImg.Attached) {\n    $isoImg = Mount-DiskImage -ImagePath $txtIsoBurn.Text -PassThru\n}\n$isoDriveLetter = ($isoImg | Get-Volume).DriveLetter\n[FastCopier]::StartCopy("$($isoDriveLetter):", $driveLetter)\nDismount-DiskImage -ImagePath $txtIsoBurn.Text -ErrorAction SilentlyContinue | Out-Null'
        }
      ]
    },

    unattend: {
      id: 'unattend',
      group: 'РУКОВОДСТВО',
      navLabel: 'Unattend.xml',
      title: 'Генератор Unattend.xml',
      lead: 'Визуальный 5-вкладочный конструктор готовых файлов autounattend.xml для полностью автоматической установки Windows 10/11.',
      intro: [
        'Клавиша F в главном меню запускает Create-UnattendXml. Поместите экспортированный autounattend.xml в корень установочной флешки Windows — система автоматически применит региональные настройки, обход ограничений Windows 11, оффлайн-аккаунты, твики и удаление встроенного хлама ещё на этапе установки.',
        'Все вкладки поддерживают переключение языка EN / RU и генерируют валидный XML со встроенными сценариями Specialize и FirstLogonCommands.'
      ],
      screenshot: {
        src: '../assets/UnattendGenerator.png',
        width: 1115,
        height: 845,
        alt: 'Окно генератора Unattend.xml',
        caption: '5-вкладочный конструктор Unattend.xml: регион, WinPE, аккаунты, твики и удаление встроенных приложений.'
      },
      tabs: [
        {
          id: 'un-region',
          label: '1. Регион и язык',
          bullets: [
            'Настройка языка интерфейса, раскладок клавиатуры, системной и пользовательской локали, а также часового пояса.',
            'Пропускает все начальные экраны выбора региона при установке Windows.'
          ]
        },
        {
          id: 'un-winpe',
          label: '2. Установка и WinPE',
          bullets: [
            'Обход аппаратных требований Windows 11 (TPM 2.0, Secure Boot, RAM, CPU) на этапе Windows PE.',
            'BypassNRO — позволяет пройти OOBE Windows 11 полностью без интернета и учётной записи Microsoft.',
            'Пропуск экрана настройки Wi-Fi в OOBE и опциональное скрытие окон PowerShell (-WindowStyle Hidden).',
            'Генерация .cmd сценария автоматической разметки диска в WinPE для виртуальных машин и чистых дисков.'
          ]
        },
        {
          id: 'un-accounts',
          label: '3. Учётные записи',
          bullets: [
            'Создание оффлайн-аккаунта главного администратора с опциональным паролем и автовходом.',
            'Опциональное создание второго стандартного пользователя на этапе OOBE.'
          ]
        },
        {
          id: 'un-tweaks',
          label: '4. Системные твики',
          bullets: [
            'Разрешение запуска скриптов PowerShell (Set-ExecutionPolicy RemoteSigned) сразу после установки.',
            'Опциональные параметры UAC, восстановления системы, Проводника, телеметрии и удобства рабочего стола при первом входе.'
          ]
        },
        {
          id: 'un-bloat',
          label: '5. Удаление Bloatware',
          bullets: [
            'Чеклист встроенных UWP / Appx-пакетов (Clipchamp, Cortana, Bing News/Weather, Solitaire, Xbox, Feedback Hub, Teams и др.).',
            'Кнопка Apply Recommended Bloat (Apply-RecommendedBloat) отмечает безопасный набор, сохраняя Microsoft Store и системные утилиты.',
            'Кнопка Export XML сохраняет готовый autounattend.xml на флешку или рабочий стол.'
          ]
        }
      ],
      codeHeading: 'Расположение на USB-флешке',
      codeBlocks: [
        {
          title: 'Как установщик Windows подхватывает autounattend.xml',
          lang: 'powershell',
          source: 'Структура флешки',
          code: 'E:\\                       # Корень загрузочной флешки Windows 10/11\n├── boot\\\n├── efi\\\n├── sources\\\n├── setup.exe\n└── autounattend.xml      # Файл из PSS Unattend Generator'
        }
      ]
    },

    zapret: {
      id: 'zapret',
      group: 'РУКОВОДСТВО',
      navLabel: 'Zapret Manager',
      title: 'Perdanga Zapret Manager',
      lead: 'Графический и консольный менеджер службы обхода DPI zapret-discord-youtube с бенчмарком стратегий, режимами IPSet и диагностикой.',
      intro: [
        'Клавиша Z открывает Invoke-PerdangaZapretManager (или передайте флаг -Console для консольного режима). Интерфейс выполнен в едином 3-вкладочном стиле Perdanga (Control, Benchmark, Settings & Fixes) с живым статусом службы и переключением EN / RU.',
        'Модуль умеет устанавливать и переустанавливать пакет Zapret, разбирать аргументы стратегий из .bat через Parse-StrategyArgs, управлять Windows-службой WinDivert, параллельно тестировать стратегии и исправлять конфликты драйверов и TCP.'
      ],
      tabs: [
        {
          id: 'zap-control',
          label: '1. Управление',
          bullets: [
            'Живые индикаторы состояния службы Windows zapret, процесса winws.exe, активной стратегии и драйвера WinDivert.',
            'Выпадающий список стратегий из каталога (Get-ZapretStrategiesList) с кнопкой обновления Refresh.',
            'Действия: Install Service (Install-ZapretServiceAction), Remove Service, Restart Service, Start/Stop Standalone и Reset All.'
          ]
        },
        {
          id: 'zap-bench',
          label: '2. Бенчмарк',
          bullets: [
            'Параллельно тестирует доступность целевых узлов для стратегий через Invoke-ZapretParallelCheck и Test-PingEndpoint.',
            'Выводит ход проверки в реальном времени с кнопками Stop, Clear и Save Report.',
            'Кнопка Install as Service позволяет в один клик установить лучшую стратегию как службу.'
          ]
        },
        {
          id: 'zap-settings',
          label: '3. Настройки и фиксы',
          bullets: [
            'Фильтрация IPSet: переключение между Loaded (только списки), Any (все адреса) и None (отключить IPSet) через Set-ZapretIpsetModeInfo.',
            'Game Filter: настройка пользовательских диапазонов TCP/UDP портов игр (Get-ZapretGameFilterInfo / Set-ZapretGameFilterInfo).',
            'Диагностика и ремонт: Run Diagnostics (Invoke-ZapretDiagnosticsAndFix), Clean Drivers & Conflicts (Fix-ZapretConflictsAction), Enable TCP Timestamps и Clear Discord Cache.',
            'Обновления в один клик: Update IPSet List, Update Discord Hosts и Reinstall Zapret Package.'
          ]
        }
      ],
      codeBlocks: [
        {
          title: 'Установка службы и разбор стратегии',
          lang: 'powershell',
          source: 'PSS.ps1:L15158-L15184 (Install-ZapretServiceAction)',
          code: '$argsStr = Parse-StrategyArgs -StrategyName $StrategyName\n$binPath = "`"$winwsExe`" $argsStr"\nsc.exe create zapret binPath= $binPath DisplayName= "zapret" start= auto | Out-Null\nsc.exe description zapret "zapret DPI bypass software" | Out-Null\nsc.exe start zapret | Out-Null'
        }
      ]
    },

    'system-info': {
      id: 'system-info',
      group: 'РУКОВОДСТВО',
      navLabel: 'Сведения о системе',
      title: 'Сведения о системе',
      lead: 'Диагностический инспектор железа и ОС с копированием в буфер обмена и экспортом отчётов в TXT, JSON и CSV.',
      intro: [
        'Клавиша I в главном меню открывает Show-SystemInfo. Модуль асинхронно опрашивает CIM/WMI через Update-SystemInfo, раскладывает характеристики по шести карточкам и выводит имя ПК и пользователя в шапке.',
        'Кнопка Export to File (Format-SystemInfoReport) сохраняет структурированный отчёт в .txt, .json или .csv для диагностики или баг-репортов.'
      ],
      screenshot: {
        src: '../assets/SystemInformation.png',
        width: 1098,
        height: 858,
        alt: 'Окно System Information',
        caption: 'Карточки ОС, процессора, материнской платы/BIOS, планок ОЗУ, видеокарты, дисков и сетевых адаптеров.'
      },
      tabs: [
        {
          id: 'si-cards',
          label: 'Собираемые данные',
          bullets: [
            'Операционная система: редакция, версия, номер сборки, архитектура, время работы, дата установки.',
            'Процессор и мат. плата: модель CPU, ядра/потоки, частота, производитель/модель платы, версия и дата BIOS.',
            'Память (ОЗУ): общий и доступный объём, характеристики каждого модуля DIMM (объём, МГц, производитель).',
            'Видеокарты: модель GPU, объём видеопамяти (VRAM) и текущая версия драйвера.',
            'Диски: физические накопители, интерфейс, модель, объём и состояние.',
            'Сетевые адаптеры: имена NIC, MAC-адреса, IPv4/IPv6 и скорость линка.'
          ]
        },
        {
          id: 'si-export',
          label: 'Форматы экспорта',
          bullets: [
            'Copy to Clipboard — копирует аккуратную текстовую сводку в буфер обмена.',
            'Text (.txt) — структурированный отчёт по секциям из Format-SystemInfoReport.',
            'JSON (.json) — машиночитаемый снимок железа для скриптов и инвентаризации.',
            'CSV (.csv) — табличный формат ключ-значение для Excel.'
          ]
        }
      ]
    },

    activations: {
      id: 'activations',
      group: 'РУКОВОДСТВО',
      navLabel: 'Активации и ремонт',
      title: 'Активации, обновления и ремонт ОС',
      lead: 'Встроенные сценарии активации Windows и Spotify, автоматического обновления через PSWindowsUpdate и восстановления системных файлов DISM + SFC.',
      intro: [
        'Четыре быстрые клавиши в главном меню выполняют базовое обслуживание Windows после установки, сохраняя вывод в журнал сессии и запрашивая подтверждение.'
      ],
      screenshot: {
        src: '../assets/WindowsActivation.png',
        width: 602,
        height: 539,
        alt: 'Меню активации Windows (HWID, Ohook, TSforge, Online KMS)',
        caption: 'Интерактивное консольное меню Microsoft Activation Scripts, вызываемое клавишей [W].'
      },
      tabs: [
        {
          id: 'act-windows',
          label: 'Активация Windows [W]',
          paragraphs: [
            'Invoke-WindowsActivation загружает и запускает Microsoft Activation Scripts (MAS) по TLS 1.2 с одновременным логированием вывода.'
          ],
          codeBlocks: [
            {
              title: 'Сценарий активации Windows',
              lang: 'powershell',
              source: 'PSS.ps1:L147-L165 (Invoke-WindowsActivation)',
              code: '[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12\n$activationScriptContent = Invoke-RestMethod -Uri $actTarget -UseBasicParsing\n$sb = [ScriptBlock]::Create($activationScriptContent)\n& $sb 2>&1 | Tee-Object -FilePath $script:logFile -Append'
            }
          ]
        },
        {
          id: 'act-spotify',
          label: 'Активация Spotify [X]',
          paragraphs: [
            'Invoke-SpotXActivation запрашивает подтверждение, скачивает официальный run.ps1 проекта SpotX (с резервным зеркалом GitHub Pages), запускает его с параметром -new_theme и перехватывает блокировку антивирусом с пояснением.'
          ],
          bullets: [
            'Основной URL: [raw.githubusercontent.com/SpotX-Official/SpotX/refs/heads/main/run.ps1](https://raw.githubusercontent.com/SpotX-Official/SpotX/refs/heads/main/run.ps1)',
            'Резервный URL: [spotx-official.github.io/SpotX/run.ps1](https://spotx-official.github.io/SpotX/run.ps1)',
            'При блокировке Защитником Windows (PUA/HackTool) выводит понятную инструкцию по временному отключению защиты.'
          ]
        },
        {
          id: 'act-update',
          label: 'Обновление Windows [N]',
          paragraphs: [
            'Invoke-WindowsUpdate устанавливает или импортирует модуль PSWindowsUpdate для текущего пользователя и устанавливает доступные обновления Windows. При недоступности модуля автоматически переключается на встроенный COM-интерфейс Microsoft.Update.Session.'
          ]
        },
        {
          id: 'act-repair',
          label: 'Ремонт системы [R / sfc]',
          paragraphs: [
            'Invoke-SystemRepair запускает пошаговую проверку и восстановление образа Windows и системных файлов:'
          ],
          bullets: [
            'Шаг 1/2 — DISM /Online /Cleanup-Image /RestoreHealth для восстановления хранилища компонентов.',
            'Шаг 2/2 — sfc /scannow для проверки и замены повреждённых защищённых файлов Windows.',
            'Доступен также по командам r, sfc или repair в строке ввода PSS.'
          ]
        }
      ]
    },

    'cli-commands': {
      id: 'cli-commands',
      group: 'РУКОВОДСТВО',
      navLabel: 'Команды консоли',
      title: 'Команды и горячие клавиши',
      lead: 'Полный справочник всех клавиш, текстовых команд и режимов меню в строках [PSS]: и [PSS/Tweaks]:.',
      intro: [
        'PSS использует посимвольный ввод Read-MenuInput, который в реальном времени отображает превью выбранных программ через Get-MenuInputPreview и переключает режим программ / Essential Tweaks стрелками Влево и Вправо.'
      ],
      tabs: [
        {
          id: 'cli-letters',
          label: 'Клавиши главного меню',
          table: {
            caption: 'Однобуквенные горячие клавиши ($script:mainMenuLetters)',
            headers: ['Клавиша', 'Действие', 'Целевая функция'],
            rows: [
              ['P', 'Perdanga System Manager', 'Invoke-PerdangaSystemManager'],
              ['Z', 'Zapret Manager', 'Invoke-PerdangaZapretManager'],
              ['D', 'Perdanga DriverTool', 'Invoke-PerdangaDriverTool'],
              ['M', 'Perdanga WinTool', 'Invoke-PerdangaWinTool'],
              ['F', 'Создать Unattend.xml', 'Create-UnattendXml'],
              ['V', 'Переключить менеджер пакетов (winget / choco)', 'Переключатель + Install-Chocolatey'],
              ['W', 'Активировать Windows (MAS)', 'Invoke-WindowsActivation'],
              ['X', 'Активировать Spotify (SpotX)', 'Invoke-SpotXActivation'],
              ['N', 'Обновить Windows', 'Invoke-WindowsUpdate'],
              ['S', 'Очистка системы (System Cleanup)', 'Invoke-PerdangaSystemCleanup'],
              ['I', 'Сведения о системе (System Info)', 'Show-SystemInfo'],
              ['G', 'Открыть репозиторий GitLab в браузере', 'Start-Process'],
              ['R', 'Ремонт системы (DISM + SFC)', 'Invoke-SystemRepair'],
              ['E', 'Выход из PSS', 'Завершение работы']
            ]
          }
        },
        {
          id: 'cli-commands-list',
          label: 'Текстовые команды',
          table: {
            caption: 'Интерактивные команды главного цикла консоли',
            headers: ['Команда', 'Алиасы', 'Описание'],
            rows: [
              ['1 3 5 / 1-6 / all', 'Номера и диапазоны', 'Выбор программ (режим Programs) или твиков (режим Tweaks) для установки/применения.'],
              ['up [nums|all]', 'upgrade, update', 'Проверка версий и обновление выбранных или всех установленных программ каталога.'],
              ['del <nums|all>', 'rm, remove, uninstall', 'Удаление программ каталога либо откат выбранных твиков в режиме Tweaks.'],
              ['find <query>', '—', 'Поиск в Winget или Chocolatey и установка любого пакета по ID.'],
              ['exp [nums]', 'export', 'Экспорт установленных или выбранных программ в переносимый JSON-файл.'],
              ['imp [path|url]', 'import', 'Импорт и пакетная установка программ из локального JSON или по URL.'],
              ['soft [1|2|3|all|del]', 'p-soft, psoft', 'Меню фирменного софта Perdanga (Perdanga VSP, Perdanga11, Nova-Perdanga).'],
              ['sfc / repair', 'r', 'Двухэтапное восстановление DISM RestoreHealth + SFC /scannow.'],
              ['log', '—', 'Открытие активного журнала install_log_*.txt в Блокноте.'],
              ['page <n>', 'Стрелки Влево / Вправо', 'Перелистывание страниц и переключение между Programs и Essential Tweaks.'],
              ['help', '?, man, -h, --help', 'Двухстраничная встроенная справка по командам и твикам.'],
              ['art [args]', 'holyart', 'Запуск опционального ASCII-модуля HolyPerdangaArt.']
            ]
          }
        },
        {
          id: 'cli-tweaks-mode',
          label: 'Режим Essential Tweaks',
          paragraphs: [
            'Нажмите стрелку Вправо в меню программ, чтобы переключиться в режим Essential Tweaks ([PSS/Tweaks]:). Уже применённые в системе твики подсвечиваются зелёным через Update-AppliedTweakMap.'
          ],
          screenshot: {
            src: '../assets/EssentialTweaks.png',
            width: 991,
            height: 178,
            alt: 'Консольная панель Essential Tweaks с зелёными индикаторами и блоком Actions',
            caption: 'Режим Essential Tweaks в консоли: зелёные индикаторы активных твиков [1–10] и встроенные действия [11–13].'
          },
          table: {
            caption: 'Консольные Essential Tweaks и быстрые действия (Get-PssTweaksCatalog)',
            headers: ['#', 'Твик / Действие', 'ID', 'Откат'],
            rows: [
              ['1', 'Activity History - Disable', 'WPFTweaksActivity', 'Да'],
              ['2', 'Brave Browser - Debloat', 'WPFTweaksBraveDebloat', 'Да'],
              ['3', 'ConsumerFeatures - Disable', 'WPFTweaksConsumerFeatures', 'Да'],
              ['4', 'Delivery Optimization - Disable', 'WPFTweaksDeliveryOptimization', 'Да'],
              ['5', 'End Task With Right Click - Enable', 'WPFTweaksEndTaskOnTaskbar', 'Да'],
              ['6', 'File Explorer Auto Folder Discovery - Disable', 'WPFTweaksDisableExplorerAutoDiscovery', 'Да'],
              ['7', 'Location Tracking - Disable', 'WPFTweaksLocation', 'Да'],
              ['8', 'Services - Set to Manual', 'WPFTweaksServices', 'Да'],
              ['9', 'Telemetry - Disable', 'WPFTweaksTelemetry', 'Да'],
              ['10', 'Windows Platform Binary Table (WPBT) - Disable', 'WPFTweaksWPBT', 'Да'],
              ['11', 'Disk Cleanup - Run', 'WPFTweaksDiskCleanup', 'Действие'],
              ['12', 'Restore Point - Create', 'WPFTweaksRestorePoint', 'Действие'],
              ['13', 'Temporary Files - Remove', 'WPFTweaksDeleteTempFiles', 'Действие']
            ]
          }
        }
      ]
    },

    architecture: {
      id: 'architecture',
      group: 'СПРАВОЧНИК КОДА',
      navLabel: 'Архитектура и запуск',
      title: 'Архитектура и цикл выполнения',
      lead: 'Как PSS.ps1 стартует через irm | iex, работает с кодировкой UTF-8 и UAC, ведёт логи и запускает неблокирующие фоновые задачи WPF.',
      intro: [
        'PSS.ps1 спроектирован как один автономный PowerShell-скрипт, чтобы его можно было легко проверить, зеркалировать и запустить без этапа сборки и установки отдельных модулей.'
      ],
      tabs: [
        {
          id: 'arch-bootstrap',
          label: 'Загрузчик и права UAC',
          paragraphs: [
            'Строки 28–72 анализируют $PSCommandPath и роль WindowsPrincipal, одинаково надёжно обрабатывая удалённый запуск (irm | iex) и локальный старт:'
          ],
          bullets: [
            'Определение удалённого запуска: если $PSCommandPath пуст, скрипт скачивает сырые байты по TLS 1.2 в %TEMP%\\PSS.ps1.',
            'Авто-инъекция BOM: в Git PSS.ps1 хранится в UTF-8 без BOM (для корректной работы Invoke-Expression с <#); загрузчик дописывает 0xEF 0xBB 0xBF и запускает powershell.exe -NoProfile -ExecutionPolicy Bypass -File -Verb RunAs.',
            'Локальное повышение прав: при старте с диска без прав администратора скрипт перезапускает себя через -Verb RunAs и закрывает старый процесс.',
            'Ротация логов: создаётся install_log_yyyyMMdd_HHmmss.txt, а логи старше 7 дней автоматически удаляются.'
          ],
          codeBlocks: [
            {
              title: 'Удалённый загрузчик и добавление BOM',
              lang: 'powershell',
              source: 'PSS.ps1:L28-L54',
              code: 'if (-not $PSCommandPath -and -not $global:PSS_NEW_WINDOW_LAUNCHED) {\n    $targetScript = Join-Path $env:TEMP "PSS.ps1"\n    $scriptUrl = "https://gitlab.com/perdanga/perdanga-software-solutions/raw/main/PSS.ps1"\n    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12\n    $webClient = New-Object System.Net.WebClient\n    $rawBytes = $webClient.DownloadData($scriptUrl)\n    $bom = [byte[]]@(0xEF, 0xBB, 0xBF)\n    if ($rawBytes.Length -ge 3 -and $rawBytes[0] -eq 0xEF -and $rawBytes[1] -eq 0xBB -and $rawBytes[2] -eq 0xBF) {\n        [System.IO.File]::WriteAllBytes($targetScript, $rawBytes)\n    } else {\n        $allBytes = New-Object byte[] ($rawBytes.Length + 3)\n        [Array]::Copy($bom, 0, $allBytes, 0, 3)\n        [Array]::Copy($rawBytes, 0, $allBytes, 3, $rawBytes.Length)\n        [System.IO.File]::WriteAllBytes($targetScript, $allBytes)\n    }\n    Start-Process powershell.exe -ArgumentList @("-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "`"$targetScript`"") -Verb RunAs\n    [Environment]::Exit(0)\n}'
            }
          ]
        },
        {
          id: 'arch-threading',
          label: 'Асинхронность WPF',
          paragraphs: [
            'Окна WPF в PowerShell работают в одном STA-потоке, поэтому долгие операции (установка пакетов, скачивание драйверов, сканирование дисков, бенчмарк Zapret) вынесены из UI-потока.'
          ],
          bullets: [
            'Синхронизированное состояние: GUI-модули обмениваются данными с фоновыми потоками через [hashtable]::Synchronized(@{}).',
            'Фоновые runspace: System Manager (Start-BackgroundTask) и System Cleanup (Start-Scan) создают изолированные PowerShell runspaces и обновляют интерфейс через $window.Dispatcher.Invoke.',
            'Прокачка сообщений: хелпер Do-WPFEvents обрабатывает тики DispatcherFrame во время коротких синхронных переходов.',
            'Защита для headless-сессий: при старте проверяется загрузка PresentationFramework ($script:guiAvailable) — в SSH/Server Core скрипт продолжает работать в консоли.'
          ]
        },
        {
          id: 'arch-embedded',
          label: 'Встроенные GZip-каталоги',
          paragraphs: [
            'System Manager хранит каталог из 236 приложений, 69 твиков WinUtil и русские переводы прямо внутри PSS.ps1 в виде GZip-сжатых Base64-строк, распаковывая их в память за миллисекунды без зависимости от лимитов GitHub API.'
          ],
          codeBlocks: [
            {
              title: 'Распаковка GZip JSON в памяти',
              lang: 'powershell',
              source: 'PSS.ps1:L2044-L2056',
              code: '$appGzBytes = [Convert]::FromBase64String($compressedPayload)\n$appMStream = New-Object System.IO.MemoryStream(@(,$appGzBytes))\n$appGzStream = New-Object System.IO.Compression.GZipStream($appMStream, [System.IO.Compression.CompressionMode]::Decompress)\n$appSReader = New-Object System.IO.StreamReader($appGzStream, [System.Text.Encoding]::UTF8)\n$appsJson = $appSReader.ReadToEnd()\n$sync.AppsObject = $appsJson | ConvertFrom-Json'
            }
          ]
        },
        {
          id: 'arch-tweaks-engine',
          label: 'Движок применения твиков',
          paragraphs: [
            'Консольные твики (Invoke-PssTweaks) и твики System Manager (Tweaks_Apply / Tweaks_Undo) используют единую декларативную схему с ключами реестра, службами и скрипт-блоками Apply/Undo.'
          ],
          codeBlocks: [
            {
              title: 'Цикл применения и отката твиков',
              lang: 'powershell',
              source: 'PSS.ps1:L17379-L17435 (Invoke-PssTweaks)',
              code: 'if ($Undo) {\n    if ($null -ne $tw.Undo) { & $tw.Undo }\n    foreach ($svc in $tw.Services) {\n        Set-PssServiceStartup -Name $svc.Name -StartupType $svc.OriginalType\n    }\n    foreach ($reg in $tw.Registry) {\n        Set-PssRegistryEntry -Path $reg.Path -Name $reg.Name -Value $reg.OriginalValue -Type $reg.Type\n    }\n} else {\n    foreach ($reg in $tw.Registry) {\n        Set-PssRegistryEntry -Path $reg.Path -Name $reg.Name -Value $reg.Value -Type $reg.Type\n    }\n    foreach ($svc in $tw.Services) {\n        Set-PssServiceStartup -Name $svc.Name -StartupType $svc.StartupType\n    }\n    if ($null -ne $tw.Invoke) { & $tw.Invoke }\n}\nUpdate-AppliedTweakMap'
            }
          ]
        }
      ]
    },

    'tweaks-reference': {
      id: 'tweaks-reference',
      group: 'СПРАВОЧНИК КОДА',
      navLabel: 'Справочник твиков',
      title: 'Справочник твиков',
      lead: 'Полный каталог из 69 твиков и предпочтений WinUtil внутри Perdanga System Manager с точными ID, категориями и описанием.',
      intro: [
        'Используйте строку поиска ниже для фильтрации по ID твика, категории или описанию. Все обратимые твики поддерживают откат (Undo) в System Manager и автоматически проверяются функцией Scan-AppliedTweaks.'
      ],
      filterableTable: {
        id: 'tweaks-table',
        placeholder: 'Фильтр по ID, категории или описанию (например: Brave, Telemetry, Dark, IPv6)...',
        caption: 'Все 69 твиков и предпочтений System Manager',
        headers: ['ID твика', 'Категория', 'Название', 'Описание'],
        rows: [
          ['WPFTweaksActivity', 'Essential', 'Отключить журнал действий', 'Запрещает Windows публиковать и отправлять историю активности, сохраняя журнал буфера обмена.'],
          ['WPFTweaksHiber', 'Essential', 'Отключить гибернацию', 'Отключает режим гибернации и удаляет файл hiberfil.sys на настольных ПК.'],
          ['WPFTweaksWidget', 'Essential', 'Удалить виджеты', 'Убирает панель виджетов с панели задач и фоновые ленты новостей.'],
          ['WPFTweaksRevertStartMenu', 'Essential', 'Вернуть старое меню Пуск', 'Возвращает прежний макет меню Пуск до изменений 25H2, где это поддерживается Windows.'],
          ['WPFTweaksDisableStoreSearch', 'Essential', 'Отключить рекомендации поиска Store', 'Блокирует каталоги поиска Microsoft Store через ACL в LocalState; Undo восстанавливает права.'],
          ['WPFTweaksLocation', 'Essential', 'Отключить отслеживание геолокации', 'Отключает службу lfsvc, доступ датчиков местоположения и автообновление карт.'],
          ['WPFTweaksServices', 'Essential', 'Перевести службы в ручной режим', 'Переводит выбранные второстепенные фоновые службы Windows на запуск Вручную.'],
          ['WPFTweaksConsumerFeatures', 'Essential', 'Отключить ConsumerFeatures', 'Прекращает автоустановку рекламных приложений и предложений из Microsoft Store.'],
          ['WPFTweaksTelemetry', 'Essential', 'Отключить телеметрию', 'Отключает службы телеметрии Microsoft, ключи реестра, отправку образцов Defender и телеметрию PS7.'],
          ['WPFTweaksDeliveryOptimization', 'Essential', 'Отключить оптимизацию доставки', 'Запрещает Windows раздавать обновления другим ПК по P2P в интернете и локальной сети.'],
          ['WPFTweaksDisableBitLocker', 'Essential', 'Отключить BitLocker', 'Отключает автоматическое шифрование дисков BitLocker.'],
          ['WPFTweaksRestorePoint', 'Essential', 'Создать точку восстановления', 'Вынесено в отдельную кнопку на панели System Manager для создания точки восстановления.'],
          ['WPFTweaksEndTaskOnTaskbar', 'Essential', 'Завершить задачу из панели задач', 'Добавляет пункт «Завершить задачу» в контекстное меню приложений на панели задач.'],
          ['WPFTweaksWPBT', 'Essential', 'Отключить WPBT', 'Запрещает производителям железа запускать встроенные исполняемые файлы на старте через ACPI WPBT.'],
          ['WPFTweaksPreventDeviceMetadataFromNetwork', 'Essential', 'Запретить сопутствующий софт устройств', 'Блокирует автоустановку фирменных программ вендоров при подключении устройств.'],
          ['WPFTweaksDiskCleanup', 'Essential', 'Запустить очистку диска', 'Выполняет очистку диска C: и удаляет устаревшие файлы Windows Update.'],
          ['WPFTweaksDeleteTempFiles', 'Essential', 'Удалить временные файлы', 'Очищает папки %TEMP% пользователя и Windows\\Temp.'],
          ['WPFTweaksDisableExplorerAutoDiscovery', 'Essential', 'Отключить автоопределение типа папок', 'Отключает автоматический подбор шаблона папок в Проводнике (отключает группировку).'],
          ['WPFTweaksBraveDebloat', 'Advanced', 'Деблоат браузера Brave', 'Отключает Brave Rewards, Leo AI, криптокошелёк, VPN, News, Talk, Tor и телеметрию через политики (также есть в главном меню).'],
          ['WPFTweaksEdgeDebloat', 'Advanced', 'Деблоат Microsoft Edge', 'Отключает телеметрию Edge, всплывающие подсказки, боковую панель и рекламные функции.'],
          ['WPFTweaksRemoveEdge', 'Advanced', 'Удалить Microsoft Edge', 'Разблокирует и запускает официальный системный деинсталлятор Microsoft Edge.'],
          ['WPFTweaksRemoveOneDrive', 'Advanced', 'Удалить Microsoft OneDrive', 'Защищает файлы пользователя через ACL, удаляет OneDrive штатным деинсталлятором и возвращает права.'],
          ['WPFTweaksWindowsAI', 'Advanced', 'Отключить и удалить Windows AI', 'Удаляет и отключает функции Copilot, Recall и встроенные пакеты ИИ Windows.'],
          ['WPFTweaksSvcHostSplitting', 'Advanced', 'Отключить разделение svchost.exe', 'Уменьшает число процессов svchost.exe на ПК с ≤ 12 ГБ ОЗУ; требуется перезагрузка.'],
          ['WPFTweaksDisableWarningForUnsignedRdp', 'Advanced', 'Убрать предупреждения неподписанных RDP', 'Отключает предупреждения безопасности при запуске неподписанных файлов .rdp.'],
          ['WPFTweaksUTC', 'Advanced', 'Установить системное время в UTC', 'Переводит аппаратные часы в UTC для корректной синхронизации при dual-boot с Linux.'],
          ['WPFTweaksRemoveHomeAndGallery', 'Advanced', 'Убрать «Главная» и «Галерея» в Проводнике', 'Удаляет разделы Главная и Галерея из Проводника и открывает «Этот компьютер» по умолчанию.'],
          ['WPFTweaksDisplay', 'Advanced', 'Визуальные эффекты — быстродействие', 'Настраивает параметры быстродействия Windows на максимальную отзывчивость.'],
          ['WPFTweaksReservedStorage', 'Advanced', 'Отключить зарезервированное хранилище', 'Освобождает 7–10 ГБ резерва Windows (перед крупным обновлением лучше включить обратно).'],
          ['WPFTweaksStorage', 'Advanced', 'Отключить Контроль памяти', 'Отключает автоматическую фоновую очистку Storage Sense.'],
          ['WPFTweaksRazerBlock', 'Advanced', 'Запретить автоустановку ПО Razer', 'Блокирует автоматический запуск установщика Razer Synapse через Windows Update.'],
          ['WPFTweaksLogiBlock', 'Advanced', 'Запретить Logitech Download Assistant', 'Блокирует повторную установку Logi Download Assistant вместе с драйверами Logitech.'],
          ['WPFTweaksDisableNotifications', 'Advanced', 'Отключить уведомления и Календарь', 'Полностью отключает системные уведомления в трее и панель календаря.'],
          ['WPFTweaksBlockAdobeNet', 'Advanced', 'Блокировать серверы Adobe', 'Добавляет правила hosts для блокировки серверов телеметрии и активации Adobe.'],
          ['WPFTweaksRightClickMenu', 'Advanced', 'Классическое контекстное меню', 'Возвращает классическое контекстное меню Проводника в Windows 11.'],
          ['WPFTweaksIPv46', 'Advanced', 'Приоритет IPv4 над IPv6', 'Отдаёт приоритет IPv4 в сетях без настроенной маршрутизации IPv6.'],
          ['WPFTweaksTeredo', 'Advanced', 'Отключить Teredo', 'Отключает туннелирование IPv6 Teredo (может влиять на часть игр Xbox/P2P).'],
          ['WPFTweaksDisableSearchIndexing', 'Advanced', 'Отключить индексацию поиска', 'Останавливает и отключает службу WSearch для снижения нагрузки на HDD.'],
          ['WPFTweaksDisableIPv6', 'Advanced', 'Отключить IPv6', 'Отключает привязку протокола IPv6 на сетевых адаптерах.'],
          ['WPFTweaksDisableBGapps', 'Advanced', 'Запретить фоновые приложения Store', 'Отключает фоновую работу всех UWP-приложений Microsoft Store.'],
          ['WPFOOSUbutton', 'Advanced', 'Запустить O&O ShutUp10++', 'Скачивает и запускает O&O ShutUp10++ в %LocalAppData%\\winutil без установки.'],
          ['WPFchangedns', 'Advanced', 'Сменить DNS-провайдера', 'Применяет выбранные DNS-серверы на активных сетевых адаптерах.'],
          ['WPFAddUltPerf', 'Performance', 'Включить схему Ultimate Performance', 'Разблокирует и активирует схему питания «Максимальная производительность» (для ПК).'],
          ['WPFRemoveUltPerf', 'Performance', 'Удалить схему Ultimate Performance', 'Удаляет схему питания «Максимальная производительность».'],
          ['WPFToggleDetailedBSoD', 'Preferences', 'Подробный режим BSoD', 'Показывает расширенные параметры ошибки на синем экране смерти.'],
          ['WPFToggleBatteryPercentage', 'Preferences', 'Процент заряда батареи в трее', 'Отображает числовой процент заряда рядом со значком аккумулятора.'],
          ['WPFToggleDarkMode', 'Preferences', 'Тёмная тема Windows', 'Переключает тёмный режим для системы и приложений.'],
          ['WPFToggleShowExt', 'Preferences', 'Показывать расширения файлов', 'Отображает расширения (.exe, .ps1, .zip) в Проводнике.'],
          ['WPFToggleHiddenFiles', 'Preferences', 'Показывать скрытые файлы', 'Отображает скрытые файлы и папки в Проводнике.'],
          ['WPFToggleVerboseLogon', 'Preferences', 'Подробные сообщения входа', 'Показывает детальные статусы служб при запуске, входе и завершении работы.'],
          ['WPFToggleNewOutlook', 'Preferences', 'Новая версия Microsoft Outlook', 'Управляет переходом на новый клиент Outlook.'],
          ['WPFToggleScrollbars', 'Preferences', 'Всегда показывать полосы прокрутки', 'Отключает автоматическое скрытие полос прокрутки в UWP и Параметрах.'],
          ['WPFMultiplaneOverlay', 'Preferences', 'Multiplane Overlay (MPO)', 'Переключает MPO в DWM для устранения мерцаний и статтеров видеокарты.'],
          ['WPFToggleMouseAcceleration', 'Preferences', 'Ускорение мыши', 'Управляет параметром «Повышенная точность указателя» для линейного ввода 1:1.'],
          ['WPFToggleNumLock', 'Preferences', 'Num Lock при запуске', 'Автоматически включает клавишу Num Lock при старте Windows.'],
          ['WPFToggleWindowSnapping', 'Preferences', 'Прилипание окон (Snap)', 'Переключает Aero Snap / Snap Layouts при перетаскивании окон.'],
          ['WPFToggleStandbyFix', 'Preferences', 'Сеть в режиме сна S0', 'Управляет сетевой активностью во время Modern Standby (S0).'],
          ['WPFToggleS3Sleep', 'Preferences', 'Классический сон S3', 'Переключает между Modern Standby (S0) и сном S3, если он поддерживается BIOS.'],
          ['WPFToggleHideSettingsHome', 'Preferences', 'Главная страница «Параметров»', 'Скрывает или показывает вкладку «Главная» в приложении Параметры Windows.'],
          ['WPFToggleBingSearch', 'Preferences', 'Поиск Bing в меню Пуск', 'Отключает или включает веб-подсказки Bing в поиске Windows.'],
          ['WPFToggleLoginBlur', 'Preferences', 'Размытие экрана входа', 'Переключает эффект акрилового размытия фона на экране входа.'],
          ['WPFToggleDisableLockscreen', 'Preferences', 'Отключить экран блокировки', 'Пропускает экран блокировки и сразу переходит к входу в систему.'],
          ['WPFToggleStartMenuRecommendations', 'Preferences', 'Рекомендации в меню Пуск', 'Скрывает блок «Рекомендуем» в меню Пуск (также отключает Windows Spotlight).'],
          ['WPFToggleStickyKeys', 'Preferences', 'Залипание клавиш', 'Отключает всплывающее окно Sticky Keys при 5-кратном нажатии Shift.'],
          ['WPFToggleTaskbarAlignment', 'Preferences', 'Значки панели задач по центру', 'Переключает выравнивание панели задач Windows 11 (по левому краю / по центру).'],
          ['WPFToggleTaskbarSearch', 'Preferences', 'Кнопка поиска на панели задач', 'Показывает или скрывает значок/строку поиска на панели задач.'],
          ['WPFToggleTaskView', 'Preferences', 'Кнопка «Представление задач»', 'Показывает или скрывает кнопку Task View на панели задач.'],
          ['WPFToggleGameMode', 'Preferences', 'Игровой режим (Game Mode)', 'Переключает приоритет системных ресурсов Windows для игр.'],
          ['WPFToggleLongPaths', 'Preferences', 'Длинные пути (> 260 символов)', 'Снимает устаревшее ограничение MAX_PATH в 260 символов в API Windows.']
        ]
      }
    },

    'functions-reference': {
      id: 'functions-reference',
      group: 'СПРАВОЧНИК КОДА',
      navLabel: 'Справочник функций',
      title: 'Справочник функций PowerShell',
      lead: 'Индекс основных функций внутри PSS.ps1 с точными строками, параметрами и описанием ответственности.',
      intro: [
        'Всего в PSS.ps1 содержится 128 функций (включая вложенные GUI-хелперы). В таблице ниже собраны основные функции с их диапазонами строк в PSS.ps1 v2.1.'
      ],
      filterableTable: {
        id: 'functions-table',
        placeholder: 'Фильтр функций по имени, модулю или строкам (например: Driver, Zapret, Tweak, Install)...',
        caption: 'Основные функции PowerShell в PSS.ps1',
        headers: ['Функция', 'Строки', 'Параметры', 'Назначение'],
        rows: [
          ['Write-LogAndHost', 'L92-L145', 'Message, LogPrefix, HostColor, NoLog, NoHost, NoNewline', 'Единый потокобезопасный вывод в консоль и файл журнала с временными метками.'],
          ['Invoke-WindowsActivation', 'L147-L172', '—', 'Загружает и выполняет Microsoft Activation Scripts (MAS) по TLS 1.2.'],
          ['Invoke-SpotXActivation', 'L174-L259', '—', 'Скачивает и запускает патчер Spotify SpotX с флагом -new_theme и резервным URL.'],
          ['Invoke-WindowsUpdate', 'L261-L356', '—', 'Устанавливает/запускает PSWindowsUpdate с откатом на нативный COM-интерфейс.'],
          ['Invoke-SystemRepair', 'L358-L672', '—', 'Двухшаговое восстановление DISM RestoreHealth + SFC /scannow с прогрессом.'],
          ['Do-WPFEvents', 'L674-L685', '—', 'Обрабатывает очередь событий WPF DispatcherFrame без зависания окна.'],
          ['Show-SystemInfo', 'L687-L1787', '—', 'WPF-инспектор железа и ОС (Update-SystemInfo, Render-SystemInfo, Format-SystemInfoReport).'],
          ['Import-ProgramSelection', 'L1789-L1988', 'Source', 'Импортирует локальный или удалённый JSON со списком программ и ставит их пакетом.'],
          ['Invoke-PerdangaSystemManager', 'L1990-L5190', '—', '7-вкладочный WPF-центр: 236 программ, 69 твиков, Scan-AppliedTweaks, WU, Maintenance, Tools, Power.'],
          ['Install-Chocolatey', 'L5192-L5224', '—', 'Устанавливает пакетный менеджер Chocolatey при выборе или отсутствии.'],
          ['Initialize-PackageManager', 'L5226-L5248', '—', 'Определяет доступность Winget и Chocolatey при запуске скрипта.'],
          ['Invoke-LiveProcess', 'L5489-L5540', 'FilePath, ArgumentList, ActionLabel, Padding', 'Транслирует stdout/stderr дочерних процессов в аккуратную рамку консоли.'],
          ['Install-NvidiaApp / Uninstall-NvidiaApp', 'L5542-L5670', 'Force', 'Выделенный прямой установщик и деинсталлятор NVIDIA App.'],
          ['Install-PerdangaVSP / Perdanga11 / Nova-Perdanga', 'L5672-L6018', 'Force, Padding', 'Установщики и деинсталляторы с GitHub Releases для утилит Perdanga.'],
          ['Install-Programs', 'L6020-L6210', 'ProgramsToInstall, Source', 'Пакетная установка выбранных программ через Winget, Chocolatey или кастом-хендлеры.'],
          ['Get-ProgramVersionDetails', 'L6212-L6351', 'ProgramName, PackageId, PackageManager', 'Сверяет установленную и доступную в репозитории версии перед обновлением.'],
          ['Update-Programs', 'L6353-L6537', 'ProgramsToUpdate', 'Обновляет выбранные или все установленные программы каталога.'],
          ['Uninstall-Programs', 'L6539-L6666', 'ProgramsToUninstall', 'Удаляет выбранные программы и запускает очистку ярлыков/ассоциаций.'],
          ['Invoke-PerdangaWinTool', 'L6668-L7384', '—', 'WPF-загрузчик образов Windows 10/11 ISO и запись загрузочных флешек ([FastCopier]).'],
          ['Invoke-PerdangaSystemCleanup', 'L7386-L8888', '—', 'Асинхронная очистка кэшей системы, 7 браузеров, инструментов разработки и приложений.'],
          ['Compare-PssVersions', 'L8890-L8961', 'Installed, Web', 'Вендоро-зависимое сравнение версий (MSI alphanumeric, Gigabyte Fxx, Realtek LAN, semver).'],
          ['Get-PssMotherboardDrivers', 'L8963-L9796', 'Vendor, Model, Platform, Socket, CurrentBiosVersion, ...', 'Получает официальные CDN-ссылки и последние версии для 6 вендоров мат. плат.'],
          ['Get-PssGpuDriver', 'L9798-L9904', 'GpuVendor, GpuName, PnpDeviceId, IsLaptop', 'Находит официальные установщики NVIDIA, AMD Adrenalin и Intel Arc.'],
          ['Invoke-PerdangaDriverTool', 'L9906-L11741', '—', 'WPF DriverTool: скан железа, сравнение версий, авто-распаковка и Find-PackageInstaller.'],
          ['Create-UnattendXml', 'L11743-L14942', '—', '5-вкладочный WPF-конструктор autounattend.xml с WinPE, BypassNRO и деблоатом.'],
          ['Invoke-PerdangaZapretManager', 'L14944-L16651', 'Console', '3-вкладочный WPF + Console менеджер Zapret: служба, бенчмарк, IPSet и диагностика.'],
          ['Update-InstalledProgramMap', 'L16868-L16913', '—', 'Сканирует ветки Uninstall реестра и бинарники для зелёных индикаторов в меню.'],
          ['Get-PssTweaksCatalog', 'L16964-L17363', '—', 'Возвращает определения 13 консольных Essential Tweaks и быстрых действий.'],
          ['Update-AppliedTweakMap', 'L17365-L17377', '—', 'Проверяет текущее состояние реестра/служб для подсветки активных твиков в консоли.'],
          ['Invoke-PssTweaks', 'L17379-L17442', 'TweaksToRun, Undo', 'Применяет или откатывает консольные Essential Tweaks и обновляет статусы.'],
          ['Show-Menu', 'L17444-L18232', '—', 'Отрисовывает анимированное ASCII-меню для режимов Programs и Essential Tweaks.'],
          ['Get-MenuInputPreview', 'L18234-L18437', 'rawInput', 'Формирует живое превью совпавших программ/команд по мере ввода.'],
          ['Read-MenuInput', 'L18523-L18656', '—', 'Неблокирующий посимвольный ввод с обработкой стрелок, Backspace и превью.'],
          ['Invoke-PerdangaSoftMenu', 'L18658-L18921', 'Argument', 'Интерактивное подменю для Perdanga VSP, Perdanga11 и Nova-Perdanga.'],
          ['Show-Help', 'L18923-L19178', '—', 'Двухстраничная интерактивная справка по командам и твикам внутри консоли.']
        ]
      }
    },

    contacts: {
      id: 'contacts',
      group: 'ОБРАТНАЯ СВЯЗЬ',
      navLabel: 'Баги и контакты',
      title: 'Сообщить об ошибке и контакты',
      lead: 'Если вы нашли какие-либо баги, неточности или недостатки в Perdanga Software Solutions — сообщите напрямую или через раздел Issues на GitLab.',
      intro: [
        'Любая обратная связь помогает делать скрипт надёжнее: сообщайте о сбоях, некорректном определении драйверов, сломанных ссылках или идеях по улучшению напрямую в Discord / Reddit либо создайте тикет в GitLab Issues.'
      ],
      contactCards: [
        {
          label: 'Баг-трекер',
          title: 'GitLab Issues',
          description: 'Создайте тикет, если нашли баг, ошибку загрузки драйверов или хотите предложить улучшение.',
          url: 'https://gitlab.com/perdanga/perdanga-software-solutions/-/issues',
          handle: 'gitlab.com/perdanga/perdanga-software-solutions/-/issues'
        },
        {
          label: 'Исходный код скрипта',
          title: 'Репозиторий GitLab (PSS.ps1)',
          description: 'Официальный репозиторий Perdanga Software Solutions, прямая ссылка на PSS.ps1 и история коммитов.',
          url: 'https://gitlab.com/perdanga/perdanga-software-solutions',
          handle: 'gitlab.com/perdanga/perdanga-software-solutions'
        },
        {
          label: 'Организация',
          title: 'GitHub — PerdangaSoftware',
          description: 'Сопутствующие десктоп-утилиты (Perdanga VSP, Perdanga11, Nova-Perdanga) и репозитории сайта.',
          url: 'https://github.com/PerdangaSoftware',
          handle: 'github.com/PerdangaSoftware'
        },
        {
          label: 'Личное сообщение',
          title: 'Discord',
          description: 'Напишите напрямую в Discord для быстрых баг-репортов, тестов драйверов или обратной связи.',
          url: 'https://discord.com/users/174125733994692608',
          handle: 'discord.com/users/174125733994692608'
        },
        {
          label: 'Личное сообщение',
          title: 'Reddit',
          description: 'Свяжитесь через профиль Reddit (u/RomanKojima) по вопросам, предложениям и отзывам.',
          url: 'https://www.reddit.com/user/RomanKojima',
          handle: 'reddit.com/user/RomanKojima'
        }
      ]
    }
  }
};
