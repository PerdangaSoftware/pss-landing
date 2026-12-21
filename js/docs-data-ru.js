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
      lead: 'Всё для быстрой настройки Windows в одном месте: установка программ, твики, официальные драйверы, очистка мусора, запись флешки с Windows и проверка железа.',
      intro: [
        'Perdanga Software Solutions (PSS v2.1) объединяет всё, что обычно приходится искать по разным сайтам после установки Windows: удобное консольное меню и семь графических окон.',
        'Ничего не нужно заранее устанавливать — достаточно вставить одну команду в PowerShell. Перед любым изменением PSS спрашивает подтверждение и ведёт журнал всех действий.'
      ],
      screenshot: {
        src: '../assets/PSS.png',
        width: 1493,
        height: 797,
        alt: 'Главное консольное меню Perdanga Software Solutions v2.1',
        caption: 'Главное меню PSS: 24 популярные программы с зелёными точками у уже установленных и быстрые клавиши ко всем инструментам.'
      },
      tabs: [
        {
          id: 'overview-modules',
          label: 'Встроенные инструменты',
          paragraphs: [
            'В главном меню вводите номера для установки программ или одну букву для запуска нужного графического окна. Во всех окнах есть переключение языка RU / ENG.'
          ],
          table: {
            caption: 'Встроенные инструменты PSS v2.1 и горячие клавиши',
            headers: ['Клавиша', 'Инструмент', 'Зачем нужен'],
            rows: [
              ['1-24', 'Установщик программ', 'Устанавливает, обновляет, удаляет и сохраняет в файл список ваших любимых программ.'],
              ['Влево / Вправо', 'Essential Tweaks', 'Переключает меню на 10 безопасных твиков Windows (включая деблоат Brave) и 3 быстрые очистки.'],
              ['P', 'System Manager', 'Большое окно управления: 236 программ, 69 твиков Windows, профили обновлений, обслуживание и схемы питания.'],
              ['D', 'DriverTool', 'Сам определяет материнскую плату, BIOS и видеокарту, проверяет обновления и качает драйверы с официальных сайтов.'],
              ['S', 'System Cleanup', 'Безопасно очищает временные файлы Windows, кэш 7 браузеров и кэш шейдеров видеокарты.'],
              ['M', 'WinTool', 'Скачивает образы Windows 11/10 и записывает загрузочную установочную USB-флешку.'],
              ['F', 'Генератор Unattend.xml', 'Создаёт файл autounattend.xml для автоматической установки Windows без учётной записи Microsoft и лишнего софта.'],
              ['Z', 'Zapret Manager', 'Удобное окно для настройки обхода DPI (Discord / YouTube) с автоматическим подбором лучшей стратегии.'],
              ['I', 'Сведения о системе', 'Показывает характеристики ПК (процессор, видеокарта, ОЗУ, плата, BIOS, диски) и сохраняет отчёт в файл.'],
              ['W / X / N / R', 'Активации и ремонт', 'Активация Windows/Office (MAS), патч Spotify (SpotX), обновления Windows и восстановление файлов (DISM + SFC).']
            ]
          }
        },
        {
          id: 'overview-integrations',
          label: 'Интеграции и экосистема',
          paragraphs: [
            'PSS объединяет проверенные open-source проекты и фирменные утилиты Perdanga, доступные по команде soft.'
          ],
          bullets: [
            'Microsoft Activation Scripts ([massgravel/Microsoft-Activation-Scripts](https://github.com/massgravel/Microsoft-Activation-Scripts)) — клавиша [W] для активации Windows и Office.',
            'SpotX ([SpotX-Official/SpotX](https://github.com/SpotX-Official/SpotX)) — клавиша [X] для патча десктопного Spotify.',
            'Каталог твиков и программ WinUtil ([christitustech/winutil](https://github.com/christitustech/winutil)) — основа каталога из 236 программ и 69 твиков в System Manager.',
            'Zapret DPI Bypass ([flowseal/zapret-discord-youtube](https://github.com/flowseal/zapret-discord-youtube)) — управление обходом DPI в Zapret Manager [Z].',
            'Фирменный софт Perdanga (команда soft) — быстрая установка [Perdanga-VSP](https://github.com/PerdangaSoftware/Perdanga-VSP), [Perdanga11](https://github.com/PerdangaSoftware/Perdanga11) и [Nova-Perdanga](https://github.com/PerdangaSoftware/Nova-Perdanga).'
          ]
        },
        {
          id: 'overview-requirements',
          label: 'Что нужно для запуска',
          bullets: [
            'Windows 10 (1903 и новее) или Windows 11 (64-bit).',
            'Встроенный Windows PowerShell 5.1 или PowerShell 7+.',
            'Права администратора (PSS сам запросит их при запуске).',
            'Интернет для загрузки программ, драйверов и образов Windows.'
          ]
        }
      ],
      codeHeading: 'Быстрый запуск',
      codeBlocks: [
        {
          title: 'Запуск одной строкой',
          lang: 'powershell',
          source: 'PowerShell',
          code: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/-/raw/main/PSS.ps1 | iex'
        }
      ]
    },

    'getting-started': {
      id: 'getting-started',
      group: 'РУКОВОДСТВО',
      navLabel: 'Начало работы',
      title: 'Начало работы',
      lead: 'Как запустить PSS за 10 секунд — напрямую через интернет или из скачанной папки на ПК.',
      intro: [
        'Предварительная установка не требуется. Откройте PowerShell, вставьте одну строку, нажмите Enter и подтвердите права администратора — откроется готовое меню PSS.'
      ],
      tabs: [
        {
          id: 'gs-remote',
          label: 'Запуск через интернет (рекомендуется)',
          bullets: [
            '1. Нажмите на клавиатуре Win + X и выберите «Терминал» или «Windows PowerShell».',
            '2. Скопируйте команду ниже, вставьте её в окно и нажмите Enter.',
            '3. Нажмите «Да», когда Windows запросит права администратора.',
            '4. Подождите пару секунд, пока PSS проверит, какие программы уже стоят на компьютере.'
          ],
          codeBlocks: [
            {
              title: 'Вставьте эту команду в PowerShell и нажмите Enter',
              lang: 'powershell',
              source: 'PowerShell',
              code: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/-/raw/main/PSS.ps1 | iex'
            }
          ],
          callout: {
            type: 'tip',
            title: 'Зачем открывается второе окно',
            text: 'PSS сам перезапускается в отдельном окне от имени администратора с правильной кодировкой UTF-8, чтобы все рамки меню и русский текст отображались без искажений.'
          }
        },
        {
          id: 'gs-local',
          label: 'Запуск из локальной папки',
          paragraphs: [
            'Если вы скачали файлы на компьютер, положите PSS.ps1 и RunPSS.bat в одну папку, нажмите правой кнопкой по RunPSS.bat и выберите «Запуск от имени администратора».'
          ],
          codeBlocks: [
            {
              title: 'Скачивание через Git и локальный запуск',
              lang: 'powershell',
              source: 'Терминал / PowerShell',
              code: 'git clone https://gitlab.com/perdanga/perdanga-software-solutions.git   # Скачать файлы проекта\ncd perdanga-software-solutions                                          # Перейти в папку\n.\\RunPSS.bat                                                            # Запустить PSS от администратора'
            }
          ]
        },
        {
          id: 'gs-navigation',
          label: 'Как пользоваться меню',
          bullets: [
            'Установка программ: введите их номера через пробел (например, 1 3 5) и нажмите Enter.',
            'Переключение между программами и твиками: при пустой строке ввода нажмите стрелку Влево или Вправо.',
            'Запуск нужного инструмента: введите его букву (например, P — System Manager, D — DriverTool, S — Очистка) и нажмите Enter.',
            'Встроенная подсказка: введите help или ? в любой момент.',
            'Журнал действий: введите log, чтобы открыть лог текущей сессии в Блокноте.'
          ]
        }
      ]
    },

    applications: {
      id: 'applications',
      group: 'РУКОВОДСТВО',
      navLabel: 'Программы',
      title: 'Программы',
      lead: 'Устанавливайте, обновляйте, удаляйте и переносите нужные программы для Windows без ручного скачивания установщиков с сайтов.',
      intro: [
        'На главном экране PSS показаны 24 самые нужные программы. Зелёная точка рядом с названием означает, что программа уже установлена. Пока вы набираете команду, прямо под строкой появляется подсказка, чтобы вы заранее видели, что именно будет сделано.',
        'По умолчанию программы ставятся через Winget. Нажмите V, если хотите переключиться на Chocolatey (если его нет, PSS предложит поставить его сам). Нужен больший выбор? Нажмите P, чтобы открыть System Manager с каталогом из 236 программ.'
      ],
      screenshot: {
        src: '../assets/PSS.png',
        width: 1493,
        height: 797,
        alt: 'Каталог приложений в консоли PSS',
        caption: 'Главное меню: зелёные точки отмечают установленные программы; команды вводятся внизу в строке [PSS]:.'
      },
      tabs: [
        {
          id: 'apps-install',
          label: 'Установка и обновление',
          bullets: [
            'Установка нескольких программ сразу: введите их номера через пробел (например, 1 3 5 12) или диапазоном (1-5), нажмите Enter и подтвердите клавишей Y.',
            'Установка всех программ из списка: введите all и нажмите Enter.',
            'Обновление программ: введите up all, чтобы обновить все установленные программы из списка, или up 3 7, чтобы обновить только конкретные.',
            'Установка любой другой программы вне списка: введите find и название (например, find notepad++) — PSS найдёт её в базе Winget / Chocolatey и предложит поставить.',
            'Для NVIDIA App, ImageGlass и OCCT автоматически настраиваются нужные ярлыки и ассоциации файлов.'
          ],
          codeBlocks: [
            {
              title: 'Примеры команд в строке [PSS]:',
              lang: 'powershell',
              source: 'Что вводить',
              code: '1 3 5 12         # Установить программы №1 (7-Zip), №3 (Brave), №5 (Discord) и №12 (Nvidia App)\n1-5 18           # Установить программы с №1 по №5 и ещё №18 (Steam)\nup all           # Проверить и обновить все установленные программы из списка\nup 3 7           # Обновить только программы №3 и №7\nfind notepad++   # Найти и установить любую программу, которой нет в базовом списке'
            }
          ]
        },
        {
          id: 'apps-uninstall',
          label: 'Удаление',
          bullets: [
            'Введите del (или rm / uninstall) и через пробел номера программ, которые хотите удалить.',
            'Перед удалением PSS покажет список выбранных программ и попросит подтверждение.',
            'Лишние ярлыки и ассоциации, созданные скриптом, удаляются автоматически.'
          ],
          codeBlocks: [
            {
              title: 'Примеры удаления в строке [PSS]:',
              lang: 'powershell',
              source: 'Что вводить',
              code: 'del 4 8          # Удалить программы №4 и №8\ndel 1-3          # Удалить программы №1, №2 и №3\nuninstall 12     # Удалить программу №12 (Nvidia App)'
            }
          ]
        },
        {
          id: 'apps-export',
          label: 'Сохранение и перенос списка (JSON)',
          paragraphs: [
            'Переустанавливаете Windows или настраиваете новый ПК? Сохраните список своих программ в один JSON-файл, а потом установите всё заново одной командой.'
          ],
          bullets: [
            'Введите exp — PSS сам найдёт установленные программы из списка и сохранит их в JSON-файл.',
            'Введите exp 1 3 7 18 — чтобы сохранить в файл только выбранные номера.',
            'Введите imp и путь к файлу (или ссылку из интернета) — PSS установит все программы из этого файла.'
          ],
          codeBlocks: [
            {
              title: 'Примеры экспорта и импорта в строке [PSS]:',
              lang: 'powershell',
              source: 'Что вводить',
              code: 'exp                                         # Сохранить все установленные программы в JSON\nexp 1 3 7 18                                # Сохранить только программы №1, №3, №7 и №18\nimp C:\\Users\\Admin\\Desktop\\pss_apps.json    # Установить программы из сохранённого файла\nimp https://example.com/my-setup.json       # Установить программы по ссылке из интернета'
            }
          ]
        },
        {
          id: 'apps-soft',
          label: 'Софт Perdanga (soft)',
          paragraphs: [
            'Введите soft в главном меню, чтобы открыть отдельный список фирменных утилит Perdanga. Скрипт сам проверяет последние версии на GitHub.'
          ],
          bullets: [
            '[1] Perdanga VSP — [PerdangaSoftware/Perdanga-VSP](https://github.com/PerdangaSoftware/Perdanga-VSP).',
            '[2] Perdanga11 — [PerdangaSoftware/Perdanga11](https://github.com/PerdangaSoftware/Perdanga11).',
            '[3] Nova-Perdanga — [PerdangaSoftware/Nova-Perdanga](https://github.com/PerdangaSoftware/Nova-Perdanga).'
          ],
          codeBlocks: [
            {
              title: 'Команды для софта Perdanga',
              lang: 'powershell',
              source: 'Что вводить',
              code: 'soft             # Открыть меню фирменного софта Perdanga\nsoft 1           # Сразу установить Perdanga VSP\nsoft all         # Установить все 3 утилиты Perdanga\nsoft del 2       # Удалить Perdanga11'
            }
          ]
        },
        {
          id: 'apps-catalog',
          label: 'Встроенный каталог (24)',
          table: {
            caption: '24 встроенные программы в PSS',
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
      ]
    },

    'system-manager': {
      id: 'system-manager',
      group: 'РУКОВОДСТВО',
      navLabel: 'System Manager',
      title: 'Perdanga System Manager',
      lead: 'Удобное окно управления Windows: каталог из 236 программ, 69 системных твиков с откатом, настройка Windows Update, быстрые ремонты и схемы питания.',
      intro: [
        'Нажмите P в главном меню, чтобы открыть System Manager. Все задачи выполняются в фоне, поэтому окно не зависает, а внизу виден ход выполнения. Кнопка RU / ENG в правом верхнем углу переключает язык интерфейса.'
      ],
      screenshot: {
        src: '../assets/SystemManager.png',
        width: 1440,
        height: 868,
        alt: 'Окно Perdanga System Manager',
        caption: 'Perdanga System Manager: 7 вкладок слева, быстрый поиск и строка лога внизу.'
      },
      tabs: [
        {
          id: 'sm-installs',
          label: 'Установка (236 программ)',
          paragraphs: [
            'Отметьте галочками нужные программы и нажмите Install Selected, Uninstall Selected или Upgrade All. Уже установленные программы подсвечиваются автоматически.'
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
            'Твики разбиты на 3 группы: Essential Tweaks (безопасные для большинства ПК), Advanced Tweaks - CAUTION (для опытных) и Customize Preferences (настройки внешнего вида и удобства).',
            'Подсветка активных: System Manager сам проверяет систему и отмечает бейджем Active те твики, которые уже включены на вашем ПК.',
            'Отдельная кнопка Create Restore Point позволяет заранее создать точку восстановления Windows перед настройкой.',
            'Любой обратимый твик можно откатить обратно кнопкой Undo Selected.',
            'Полный список всех 69 твиков с описанием есть в разделе Справочник кода → Справочник твиков.'
          ]
        },
        {
          id: 'sm-wu',
          label: 'Windows Update',
          bullets: [
            'Recommended Security Profile — откладывает крупные обновления функций на 365 дней для стабильности, оставляя важные патчи безопасности и Defender (с задержкой 4 дня), а также запрещает перезапись драйверов, внезапные перезагрузки и P2P-раздачу.',
            'Windows Default — возвращает стандартные заводские настройки обновлений Windows.',
            'Pause / Disable Updates — отключает автоматические обновления для тестовых или оффлайн-систем.'
          ],
          screenshot: {
            src: '../assets/SystemManagerWU.png',
            width: 1438,
            height: 687,
            alt: 'Вкладка Windows Update в Perdanga System Manager',
            caption: 'Вкладка Windows Update: выбор рекомендуемого профиля безопасности, сброс по умолчанию или пауза обновлений.'
          }
        },
        {
          id: 'sm-maint',
          label: 'Обслуживание (16)',
          table: {
            caption: 'Инструменты обслуживания Windows в один клик',
            headers: ['Действие', 'Что делает'],
            rows: [
              ['Enable CompactOS', 'Безопасно сжимает системные файлы Windows и освобождает 2–4 ГБ места.'],
              ['Reset Windows Store', 'Сбрасывает кэш Microsoft Store, если приложения не качаются или зависают.'],
              ['Force Time Sync', 'Сразу синхронизирует системное время с сервером точного времени.'],
              ['DNS: Google / Cloudflare / DHCP', 'Переключает DNS сети на Google (8.8.8.8), Cloudflare (1.1.1.1) или обратно на авто.'],
              ['Update Repair', 'Перезапускает и чинит застрявший Центр обновления Windows.'],
              ['Deep Cleanup', 'Очищает устаревшие резервные копии обновлений в папке WinSxS.'],
              ['Network Reset', 'Сбрасывает кэш DNS, TCP/IP и Winsock при проблемах с интернетом.'],
              ['Rebuild Icon / Font Cache', 'Чинит сломанные иконки на рабочем столе или системные шрифты.'],
              ['Reinstall Package Mgr', 'Чинит или переустанавливает Winget / Chocolatey при ошибках установки программ.'],
              ['Remove OneDrive', 'Полностью удаляет OneDrive, не трогая ваши личные файлы.'],
              ['Export Drivers', 'Сохраняет резервную копию всех установленных драйверов в C:\\DriversBackup.'],
              ['Clear Event Logs', 'Очищает старые журналы событий Windows.'],
              ['Enable SSH Server', 'Устанавливает и включает встроенный OpenSSH-сервер Windows.']
            ]
          }
        },
        {
          id: 'sm-tools-power',
          label: 'Утилиты и схемы питания',
          bullets: [
            'Быстрые утилиты (11 кнопок): Панель управления, Сетевые подключения, Электропитание, Звук, Свойства системы, Учётные записи, Редактор реестра, Службы, Режим Бога, Диспетчер задач и Перезапуск Проводника.',
            'Схемы питания: показывает все планы электропитания с отметкой текущего, позволяет переключаться в один клик, добавить скрытую схему Ultimate Performance (для настольных ПК) или вернуть заводские планы.'
          ]
        }
      ]
    },

    'driver-tool': {
      id: 'driver-tool',
      group: 'РУКОВОДСТВО',
      navLabel: 'DriverTool',
      title: 'Perdanga DriverTool',
      lead: 'Сам определяет материнскую плату, BIOS и видеокарту, проверяет наличие свежих версий, скачивает драйверы с официальных сайтов и раскладывает их по папкам.',
      intro: [
        'Нажмите D в главном меню, чтобы открыть DriverTool. Утилита проверяет установленное железо, сравнивает текущие версии с последними на сайте производителя и подсвечивает статус зелёным (Latest — свежая) или оранжевым (Update — есть обновление).',
        'Отметьте нужные пункты и нажмите Download Selected — файлы сохранятся и сами распакуются в папки Desktop\\Drivers(<Модель платы>)\\Chipset\\, LAN\\, Audio\\, GPU\\ и BIOS\\. После этого нажмите Install Selected для установки.'
      ],
      screenshot: {
        src: '../assets/DriverTool.png',
        width: 956,
        height: 796,
        alt: 'Окно Perdanga DriverTool',
        caption: 'DriverTool: определение платы, BIOS и видеокарты, сравнение установленной и последней версий, официальные ссылки.'
      },
      tabs: [
        {
          id: 'dt-motherboards',
          label: 'Поддерживаемые платы',
          paragraphs: [
            'Для каждой материнской платы драйверы берутся только с официального сайта её производителя — никаких сторонних сборок и драйверпаков.'
          ],
          table: {
            caption: 'Поддерживаемые производители материнских плат',
            headers: ['Производитель', 'Как ищутся драйверы', 'Официальный источник'],
            rows: [
              ['ASRock', 'Читает страницу поддержки ASRock и проверяет официальные архивы CDN ASRock (Chipset, LAN, Audio, BIOS).', 'download.asrock.com'],
              ['ASUS', 'Запрашивает официальную базу поддержки ASUS для Windows 11/10 (Chipset, LAN, Audio, Wi-Fi, Bluetooth, BIOS).', 'dlcdnets.asus.com'],
              ['MSI', 'Использует официальную базу MSI, каталог BIOS Live Update и проверенные архивы CDN MSI.', 'download.msi.com'],
              ['Gigabyte', 'Читает официальную страницу поддержки Gigabyte для BIOS (серия F) и драйверов Windows.', 'download.gigabyte.com'],
              ['Colorful и Biostar', 'Определяет точную модель платы и открывает её официальную страницу загрузки.', '[en.colorful.cn](https://en.colorful.cn) / [biostar.com.tw](https://www.biostar.com.tw)']
            ]
          }
        },
        {
          id: 'dt-gpu',
          label: 'Видеокарты (GPU)',
          bullets: [
            'NVIDIA GeForce: сам отличает десктопную карту от ноутбучной, показывает понятный номер версии (например, 621.47) и качает официальный WHQL-установщик NVIDIA.',
            'AMD Radeon: скачивает актуальный установщик Adrenalin Edition напрямую с серверов AMD.',
            'Intel Arc / UHD: скачивает официальный драйвер графики Intel.'
          ]
        },
        {
          id: 'dt-extract',
          label: 'Как скачать и установить',
          bullets: [
            '1. Откройте DriverTool (или нажмите Scan System) и дождитесь проверки версий.',
            '2. Оставьте галочки на нужных компонентах (зелёный — последняя версия, оранжевый — доступно обновление).',
            '3. Нажмите Download Selected — архивы скачаются на рабочий стол в папку Drivers(<Модель>) и сами распакуются по подпапкам.',
            '4. Нажмите Install Selected, чтобы запустить установщики выбранных драйверов.',
            '5. Прошивка BIOS ради безопасности не запускается автоматически — скопируйте распакованный файл BIOS на FAT32-флешку и обновите через меню BIOS материнской платы.'
          ]
        }
      ]
    },

    'system-cleanup': {
      id: 'system-cleanup',
      group: 'РУКОВОДСТВО',
      navLabel: 'System Cleanup',
      title: 'Perdanga System Cleanup',
      lead: 'Безопасно освобождает место на диске: удаляет временные файлы Windows, кэш браузеров, шейдеры видеокарты и кэш инструментов разработки — не трогая личные файлы и пароли.',
      intro: [
        'Нажмите S в главном меню, чтобы открыть System Cleanup. Утилита просканирует систему в фоне, покажет точный размер каждого пункта и даст отметить только то, что вы хотите очистить.'
      ],
      screenshot: {
        src: '../assets/SystemCleanup.png',
        width: 819,
        height: 658,
        alt: 'Окно Perdanga System Cleanup',
        caption: 'System Cleanup: список категорий с размером каждого пункта и галочками выбора.'
      },
      tabs: [
        {
          id: 'sc-system',
          label: 'Система и Windows',
          bullets: [
            'Временные файлы Windows (пользовательские и системные папки Temp).',
            'Кэш Центра обновления Windows и оптимизации доставки.',
            'Логи Windows, дампы сбоев (Minidump, MEMORY.DMP) и архивы отчётов об ошибках.',
            'Prefetch, кэш эскизов, кэш иконок и шрифтов.',
            'Кэш Microsoft Store, WinGet, Chocolatey и Scoop.',
            'Кэш DNS и Корзина.'
          ]
        },
        {
          id: 'sc-browsers',
          label: 'Браузеры (7)',
          bullets: [
            'Очищается только временный кэш и шейдеры — пароли, куки, закладки, авторизации и история полностью сохраняются.',
            'Поддерживаются Google Chrome, Microsoft Edge, Mozilla Firefox (и форки), Brave, Opera / Opera GX, Vivaldi, Яндекс Браузер и Arc.'
          ]
        },
        {
          id: 'sc-dev',
          label: 'Кэши разработчика',
          bullets: [
            'JavaScript и Node: npm, Yarn, pnpm, Bun, Electron, node-gyp, TypeScript.',
            'Python и .NET: pip, uv, Poetry, Ruff, NuGet.',
            'Прочие инструменты и IDE: Gradle, Cargo, Go, Composer, JetBrains IDE, кэш Visual Studio и пользовательский .cache.'
          ]
        },
        {
          id: 'sc-apps',
          label: 'Приложения и шейдеры GPU',
          bullets: [
            'Кэш шейдеров DirectX и OpenGL видеокарт NVIDIA и AMD.',
            'Временный кэш Discord, Telegram, Steam, Epic Games, Spotify, OBS, Adobe и других программ.',
            'Файлы, занятые открытыми программами, аккуратно пропускаются без ошибок.'
          ]
        }
      ]
    },

    wintool: {
      id: 'wintool',
      group: 'РУКОВОДСТВО',
      navLabel: 'WinTool',
      title: 'Perdanga WinTool',
      lead: 'Скачивайте оригинальные ISO-образы Windows 11/10 и записывайте загрузочную флешку для установки Windows в пару кликов.',
      intro: [
        'Нажмите M в главном меню, чтобы открыть WinTool. Здесь можно скачать оригинальный образ Windows 11 или Windows 10 и сразу записать его на USB-флешку для установки системы.'
      ],
      screenshot: {
        src: '../assets/WinTool.png',
        width: 797,
        height: 609,
        alt: 'Окно Perdanga WinTool',
        caption: 'Окно WinTool: прямая загрузка Windows 11, зеркала Massgrave и быстрые кнопки генератора Unattend и сайта Massgrave.'
      },
      tabs: [
        {
          id: 'wt-download',
          label: 'Скачивание ISO Windows',
          paragraphs: [
            'Вкладка «Download» разделена на два блока — выберите тот, в котором есть нужная версия Windows:'
          ],
          bullets: [
            'Прямая загрузка (DIRECT DOWNLOAD) — скачивает оригинальный образ Windows 11 (25H2) на русском или английском прямо внутри окна WinTool с официальных серверов Microsoft. Кнопка «Stop» в любой момент остановит загрузку и сама удалит недокачанный файл.',
            'Зеркала Massgrave (MASSGRAVE MIRRORS) — для Windows 11 (26H2), Windows 11 (26H1) и Windows 10 (22H2). Выберите версию и язык, затем нажмите «Open Link» — в браузере откроется готовая страница скачивания выбранного образа.',
            'Кнопка «Unattend Generator» — открывает в браузере онлайн-генератор [schneegans.de/windows/unattend-generator](https://schneegans.de/windows/unattend-generator/). На нём можно собрать файл autounattend.xml для флешки, чтобы Windows установилась автоматически: без входа в аккаунт Microsoft, проверки TPM и лишних встроенных программ (в самом PSS также есть встроенный офлайн-генератор по клавише F в главном меню).',
            'Кнопка «Massgrave Links» — открывает в браузере страницу [massgrave.dev/windows_11_links](https://massgrave.dev/windows_11_links) (или [windows_10_links](https://massgrave.dev/windows_10_links), если выбрана Windows 10) — популярный открытый каталог ссылок на оригинальные нетронутые образы Windows. Пригодится, если нужна редакция LTSC, более старая сборка или другой язык.'
          ]
        },
        {
          id: 'wt-usb',
          label: 'Запись загрузочной флешки',
          bullets: [
            '1. Подключите USB-флешку (от 8 ГБ и выше) и перейдите на вкладку USB.',
            '2. Если флешка не появилась сразу, нажмите «Обновить».',
            '3. Нажмите «Обзор» и выберите скачанный .iso файл Windows.',
            '4. Нажмите «Записать на USB» и подтвердите — WinTool отформатирует флешку, подключит ISO, быстро скопирует файлы установки и отключит образ.'
          ],
          callout: {
            type: 'warning',
            title: 'Сохраните важные файлы с флешки заранее',
            text: 'Запись установочной флешки полностью удаляет все файлы на выбранном USB-накопителе. Перед нажатием «Записать на USB» проверьте имя и объём диска.'
          }
        }
      ]
    },

    unattend: {
      id: 'unattend',
      group: 'РУКОВОДСТВО',
      navLabel: 'Unattend.xml',
      title: 'Генератор Unattend.xml',
      lead: 'Создайте файл автоответов autounattend.xml, чтобы Windows ставилась сама — без обязательной учётной записи Microsoft, проверки TPM и лишних встроенных приложений.',
      intro: [
        'Нажмите F в главном меню, чтобы открыть генератор. Выберите нужные параметры на 5 вкладках, нажмите «Экспорт XML» и положите файл autounattend.xml в корень вашей загрузочной флешки Windows. При следующей установке Windows сама применит все настройки.'
      ],
      screenshot: {
        src: '../assets/UnattendGenerator.png',
        width: 1115,
        height: 845,
        alt: 'Окно генератора Unattend.xml',
        caption: '5 вкладок генератора Unattend.xml: регион, WinPE и обход ограничений, учётные записи, твики и удаление лишних приложений.'
      },
      tabs: [
        {
          id: 'un-region',
          label: '1. Регион и язык',
          bullets: [
            'Задайте язык Windows, раскладки клавиатуры, регион и часовой пояс.',
            'Убирает все начальные экраны выбора языка и клавиатуры при установке.'
          ]
        },
        {
          id: 'un-winpe',
          label: '2. Установка и WinPE',
          bullets: [
            'Обход аппаратных ограничений Windows 11 (TPM 2.0, Secure Boot, ОЗУ, CPU) для старых ПК.',
            'BypassNRO — позволяет установить Windows 11 полностью без интернета и учётной записи Microsoft.',
            'Пропуск экрана настройки Wi-Fi при первом запуске.',
            'Опциональный сценарий автоматической разметки диска для чистой установки или виртуальных машин.'
          ]
        },
        {
          id: 'un-accounts',
          label: '3. Учётные записи',
          bullets: [
            'Автоматическое создание локальной учётной записи администратора (с паролем или без и с автовходом).',
            'При желании можно сразу создать второго обычного пользователя.'
          ]
        },
        {
          id: 'un-tweaks',
          label: '4. Системные твики',
          bullets: [
            'Сразу разрешает запуск скриптов PowerShell (RemoteSigned) после установки.',
            'Опциональные настройки UAC, восстановления системы, Проводника и приватности при первом входе.'
          ]
        },
        {
          id: 'un-bloat',
          label: '5. Удаление Bloatware',
          bullets: [
            'Выберите встроенные приложения Windows (Clipchamp, Cortana, Новости, Погода, Пасьянс, Teams и др.), которые нужно сразу удалить.',
            'Кнопка рекомендованного пресета отмечает безопасный набор, сохраняя Microsoft Store и нужные утилиты.',
            'Нажмите «Экспорт XML», чтобы сохранить autounattend.xml.'
          ]
        }
      ],
      codeHeading: 'Куда положить autounattend.xml',
      codeBlocks: [
        {
          title: 'Скопируйте autounattend.xml в корень установочной флешки Windows',
          lang: 'powershell',
          source: 'Структура флешки',
          code: 'E:\\                       # Корневая папка загрузочной флешки Windows\n├── boot\\\n├── efi\\\n├── sources\\\n├── setup.exe\n└── autounattend.xml      # Сохраните файл прямо сюда'
        }
      ]
    },

    zapret: {
      id: 'zapret',
      group: 'РУКОВОДСТВО',
      navLabel: 'Zapret Manager',
      title: 'Perdanga Zapret Manager',
      lead: 'Удобное окно для управления обходом DPI (Discord / YouTube): установка службы, автоматический тест стратегий под вашего провайдера и быстрое исправление конфликтов.',
      intro: [
        'Нажмите Z в главном меню, чтобы открыть Zapret Manager. Вам не придётся вручную править .bat-файлы: выберите стратегию из списка, запустите автотест (Бенчмарк), чтобы найти самую стабильную для вашего провайдера, и установите её службой в один клик.'
      ],
      tabs: [
        {
          id: 'zap-control',
          label: '1. Управление',
          bullets: [
            'Показывает статус службы Windows zapret, процесса winws.exe, активной стратегии и драйвера WinDivert.',
            'Выберите стратегию из списка и нажмите Install Service (будет работать автоматически в фоне после перезагрузки) или Start Standalone (временный запуск до остановки).',
            'Кнопки Restart Service, Remove Service и Reset All позволяют быстро перезапустить или полностью очистить службу.'
          ]
        },
        {
          id: 'zap-bench',
          label: '2. Бенчмарк',
          bullets: [
            'Нажмите Start Benchmark, чтобы автоматически проверить доступные стратегии и найти рабочую для вашей сети.',
            'Результаты выводятся в реальном времени, при желании отчёт можно сохранить.',
            'После теста нажмите Install as Service рядом с победившей стратегией, чтобы сразу включить её.'
          ]
        },
        {
          id: 'zap-settings',
          label: '3. Настройки и фиксы',
          bullets: [
            'Режим IPSet: переключение между Loaded (только списки), Any (весь трафик) и None (выключено).',
            'Game Filter: добавление пользовательских TCP/UDP портов для онлайн-игр.',
            'Фиксы в один клик: диагностика, очистка конфликтов драйверов, включение TCP Timestamps, очистка кэша Discord, обновление списков IPSet/Hosts и переустановка пакета Zapret.'
          ]
        }
      ]
    },

    'system-info': {
      id: 'system-info',
      group: 'РУКОВОДСТВО',
      navLabel: 'Сведения о системе',
      title: 'Сведения о системе',
      lead: 'Все характеристики вашего ПК и Windows в одном окне с копированием в буфер и сохранением отчёта.',
      intro: [
        'Нажмите I в главном меню, чтобы открыть окно «Сведения о системе». Информация об ОС, процессоре, материнской плате, BIOS, каждой планке ОЗУ, видеокарте, дисках и сети разложена по шести карточкам.'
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
          label: 'Что показывает',
          bullets: [
            'Операционная система: редакция Windows, версия, сборка, разрядность, аптайм и дата установки.',
            'Процессор и мат. плата: модель CPU, ядра/потоки, частота, модель платы, версия и дата BIOS.',
            'Память (ОЗУ): общий и свободный объём, плюс характеристики каждой планки (объём, частота МГц, производитель).',
            'Видеокарты: модель GPU, объём видеопамяти и версия установленного драйвера.',
            'Диски и сеть: модели и объёмы накопителей, активные сетевые адаптеры, IP и MAC-адреса.'
          ]
        },
        {
          id: 'si-export',
          label: 'Копирование и сохранение',
          bullets: [
            'Скопировать в буфер — копирует аккуратную текстовую сводку, удобную для отправки в чат или поддержку.',
            'Экспорт в файл — сохраняет характеристики ПК в обычный текст (.txt), JSON (.json) или таблицу (.csv).'
          ]
        }
      ]
    },

    activations: {
      id: 'activations',
      group: 'РУКОВОДСТВО',
      navLabel: 'Активации и ремонт',
      title: 'Активации, обновления и ремонт ОС',
      lead: 'Быстрые встроенные инструменты для активации Windows/Office, патча Spotify, установки обновлений Windows и восстановления системных файлов.',
      intro: [
        'Четыре быстрые клавиши в главном меню PSS закрывают основные задачи обслуживания системы после установки.'
      ],
      screenshot: {
        src: '../assets/WindowsActivation.png',
        width: 602,
        height: 539,
        alt: 'Меню активации Windows (HWID, Ohook, TSforge, Online KMS)',
        caption: 'Интерактивное меню Microsoft Activation Scripts, открываемое клавишей [W].'
      },
      tabs: [
        {
          id: 'act-windows',
          label: 'Активация Windows [W]',
          paragraphs: [
            'Нажмите W в главном меню, чтобы запустить Microsoft Activation Scripts (MAS). Выберите [1] HWID для постоянной активации Windows, [2] Ohook для Office или [5] для проверки текущего статуса активации.'
          ]
        },
        {
          id: 'act-spotify',
          label: 'Активация Spotify [X]',
          paragraphs: [
            'Нажмите X в главном меню, чтобы запустить официальный патчер SpotX для десктопного клиента Spotify (с включённой новой темой).'
          ],
          bullets: [
            'Основной URL: [raw.githubusercontent.com/SpotX-Official/SpotX/refs/heads/main/run.ps1](https://raw.githubusercontent.com/SpotX-Official/SpotX/refs/heads/main/run.ps1)',
            'Резервный URL: [spotx-official.github.io/SpotX/run.ps1](https://spotx-official.github.io/SpotX/run.ps1)',
            'Если Защитник Windows блокирует SpotX как PUA/HackTool, PSS предупредит об этом и подскажет, как временно отключить защиту в реальном времени.'
          ]
        },
        {
          id: 'act-update',
          label: 'Обновление Windows [N]',
          paragraphs: [
            'Нажмите N, чтобы проверить и установить доступные обновления Windows прямо из консоли (через PSWindowsUpdate с автоматическим резервным переключением на штатный Центр обновления).'
          ]
        },
        {
          id: 'act-repair',
          label: 'Ремонт системы [R / sfc]',
          paragraphs: [
            'Нажмите R (или введите sfc / repair), если Windows работает с ошибками или повредились системные файлы. PSS автоматически выполнит полную двухшаговую проверку:'
          ],
          bullets: [
            'Шаг 1 — восстанавливает системный образ командой DISM /Online /Cleanup-Image /RestoreHealth.',
            'Шаг 2 — проверяет и заменяет повреждённые файлы Windows командой sfc /scannow.'
          ]
        }
      ]
    },

    'cli-commands': {
      id: 'cli-commands',
      group: 'РУКОВОДСТВО',
      navLabel: 'Команды консоли',
      title: 'Команды и горячие клавиши',
      lead: 'Простая шпаргалка по всем клавишам и командам, которые можно вводить в главном окне PSS.',
      intro: [
        'Во время набора команды в строке [PSS]: внизу сразу появляется живая подсказка с расшифровкой. Чтобы переключиться между списком программ и базовыми твиками, нажмите стрелку Влево или Вправо при пустой строке ввода.'
      ],
      tabs: [
        {
          id: 'cli-letters',
          label: 'Клавиши главного меню',
          table: {
            caption: 'Однобуквенные горячие клавиши',
            headers: ['Клавиша', 'Что открывает / запускает'],
            rows: [
              ['P', 'Perdanga System Manager (236 программ, 69 твиков, обслуживание, питание)'],
              ['Z', 'Zapret Manager (служба обхода DPI и бенчмарк стратегий)'],
              ['D', 'DriverTool (официальные драйверы материнской платы, BIOS и видеокарты)'],
              ['M', 'WinTool (загрузка ISO Windows и создание загрузочной флешки)'],
              ['F', 'Генератор Unattend.xml (автоматическая установка Windows)'],
              ['S', 'System Cleanup (очистка мусора, браузеров и шейдеров GPU)'],
              ['I', 'Сведения о системе (характеристики ПК и экспорт отчёта)'],
              ['W', 'Активация Windows и Office (MAS)'],
              ['X', 'Патч Spotify (SpotX)'],
              ['N', 'Установка обновлений Windows'],
              ['R', 'Ремонт системы (DISM + SFC)'],
              ['V', 'Переключить установщик между Winget и Chocolatey'],
              ['G', 'Открыть репозиторий PSS на GitLab в браузере'],
              ['E', 'Выход из PSS']
            ]
          }
        },
        {
          id: 'cli-commands-list',
          label: 'Текстовые команды',
          table: {
            caption: 'Команды, которые можно вводить в строке [PSS]:',
            headers: ['Команда', 'Пример ввода', 'Что делает'],
            rows: [
              ['Номера / диапазон / all', '1 3 5  или  1-6  или  all', 'Установить выбранные программы (или применить твики в режиме Tweaks).'],
              ['up', 'up all  или  up 3 7', 'Проверить и обновить все или выбранные установленные программы.'],
              ['del', 'del 4 8  или  del 1-3', 'Удалить выбранные программы (или откатить твики в режиме Tweaks).'],
              ['find', 'find notepad++', 'Найти в Winget / Chocolatey и установить программу вне базового списка.'],
              ['exp', 'exp  или  exp 1 3 7', 'Сохранить список установленных или выбранных программ в JSON-файл.'],
              ['imp', 'imp setup.json', 'Установить все программы из сохранённого JSON-файла или по ссылке.'],
              ['soft', 'soft  или  soft 1', 'Открыть меню фирменного софта Perdanga (VSP, Perdanga11, Nova-Perdanga).'],
              ['sfc / repair', 'sfc', 'Запустить двухэтапное восстановление Windows (DISM + SFC).'],
              ['log', 'log', 'Открыть журнал текущей сессии в Блокноте.'],
              ['help / ?', 'help', 'Открыть встроенную двухстраничную справку по командам.']
            ]
          }
        },
        {
          id: 'cli-tweaks-mode',
          label: 'Режим Essential Tweaks',
          paragraphs: [
            'Нажмите стрелку Вправо в главном меню, чтобы перейти к базовым твикам ([PSS/Tweaks]:). Зелёные точки показывают уже включённые на ПК параметры. Введите номера (например, 1 2 9), чтобы применить твики, или del 2, чтобы откатить их.'
          ],
          screenshot: {
            src: '../assets/EssentialTweaks.png',
            width: 991,
            height: 178,
            alt: 'Консольная панель Essential Tweaks с зелёными индикаторами и блоком Actions',
            caption: 'Режим Essential Tweaks: зелёные точки отмечают активные твики [1–10], внизу — быстрые действия [11–13].'
          },
          table: {
            caption: 'Консольные Essential Tweaks и быстрые действия',
            headers: ['#', 'Твик / Действие', 'Можно откатить'],
            rows: [
              ['1', 'Отключить журнал действий (Activity History)', 'Да'],
              ['2', 'Деблоат браузера Brave (убирает Rewards, Leo AI, Wallet, VPN, телеметрию)', 'Да'],
              ['3', 'Отключить рекламу и автоустановку приложений Store (Consumer Features)', 'Да'],
              ['4', 'Отключить P2P-раздачу обновлений Windows (Delivery Optimization)', 'Да'],
              ['5', 'Добавить «Завершить задачу» в правый клик на панели задач', 'Да'],
              ['6', 'Отключить автоопределение типа папок в Проводнике', 'Да'],
              ['7', 'Отключить отслеживание геолокации', 'Да'],
              ['8', 'Перевести выбранные фоновые службы в ручной режим', 'Да'],
              ['9', 'Отключить телеметрию Microsoft', 'Да'],
              ['10', 'Отключить WPBT (запуск скрытых программ от производителя при старте)', 'Да'],
              ['11', 'Запустить очистку диска (диск C:)', 'Разовое действие'],
              ['12', 'Создать точку восстановления системы', 'Разовое действие'],
              ['13', 'Удалить временные файлы', 'Разовое действие']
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
              source: 'PSS.ps1:L29-L55',
              code: 'if (-not $PSCommandPath -and -not $global:PSS_NEW_WINDOW_LAUNCHED) {\n    $targetScript = Join-Path $env:TEMP "PSS.ps1"\n    $scriptUrl = "https://gitlab.com/perdanga/perdanga-software-solutions/-/raw/main/PSS.ps1"\n    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12\n    $webClient = New-Object System.Net.WebClient\n    $rawBytes = $webClient.DownloadData($scriptUrl)\n    $bom = [byte[]]@(0xEF, 0xBB, 0xBF)\n    if ($rawBytes.Length -ge 3 -and $rawBytes[0] -eq 0xEF -and $rawBytes[1] -eq 0xBB -and $rawBytes[2] -eq 0xBF) {\n        [System.IO.File]::WriteAllBytes($targetScript, $rawBytes)\n    } else {\n        $allBytes = New-Object byte[] ($rawBytes.Length + 3)\n        [Array]::Copy($bom, 0, $allBytes, 0, 3)\n        [Array]::Copy($rawBytes, 0, $allBytes, 3, $rawBytes.Length)\n        [System.IO.File]::WriteAllBytes($targetScript, $allBytes)\n    }\n    Start-Process powershell.exe -ArgumentList @("-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "`"$targetScript`"") -Verb RunAs\n    [Environment]::Exit(0)\n}'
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
      lead: 'Индекс основных функций внутри PSS.ps1 с параметрами и описанием ответственности.',
      intro: [
        'В таблице ниже собраны основные функции PSS.ps1 v2.1 для разработчиков, которые хотят изучить или доработать скрипт.'
      ],
      filterableTable: {
        id: 'functions-table',
        placeholder: 'Фильтр функций по имени или модулю (например: Driver, Zapret, WinTool, Tweak, Install)...',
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
          ['Resolve-PssWindowsIsoLink', 'L6668-L6745', 'VersionKey, LangCode', 'Получает прямые ссылки Microsoft CDN и актуальные зеркала Massgrave.'],
          ['Invoke-PerdangaWinTool', 'L6747-L7560', '—', 'WPF-загрузчик образов Windows 10/11 (Direct + Massgrave) и запись загрузочных флешек.'],
          ['Invoke-PerdangaSystemCleanup', 'L7562-L9060', '—', 'Асинхронная очистка кэшей системы, 7 браузеров, инструментов разработки и приложений.'],
          ['Compare-PssVersions', 'L9062-L9133', 'Installed, Web', 'Вендоро-зависимое сравнение версий (MSI alphanumeric, Gigabyte Fxx, Realtek LAN, semver).'],
          ['Get-PssMotherboardDrivers', 'L9135-L9968', 'Vendor, Model, Platform, Socket, CurrentBiosVersion, ...', 'Получает официальные CDN-ссылки и последние версии для 6 вендоров мат. плат.'],
          ['Get-PssGpuDriver', 'L9970-L10076', 'GpuVendor, GpuName, PnpDeviceId, IsLaptop', 'Находит официальные установщики NVIDIA, AMD Adrenalin и Intel Arc.'],
          ['Invoke-PerdangaDriverTool', 'L10078-L11910', '—', 'WPF DriverTool: скан железа, сравнение версий, авто-распаковка и Find-PackageInstaller.'],
          ['Create-UnattendXml', 'L11912-L15110', '—', '5-вкладочный WPF-конструктор autounattend.xml с WinPE, BypassNRO и деблоатом.'],
          ['Invoke-PerdangaZapretManager', 'L15112-L16820', 'Console', '3-вкладочный WPF + Console менеджер Zapret: служба, бенчмарк, IPSet и диагностика.'],
          ['Update-InstalledProgramMap', 'L17035-L17080', '—', 'Сканирует ветки Uninstall реестра и бинарники для зелёных индикаторов в меню.'],
          ['Get-PssTweaksCatalog', 'L17130-L17530', '—', 'Возвращает определения 13 консольных Essential Tweaks и быстрых действий.'],
          ['Update-AppliedTweakMap', 'L17532-L17545', '—', 'Проверяет текущее состояние реестра/служб для подсветки активных твиков в консоли.'],
          ['Invoke-PssTweaks', 'L17547-L17610', 'TweaksToRun, Undo', 'Применяет или откатывает консольные Essential Tweaks и обновляет статусы.'],
          ['Show-Menu', 'L17612-L18400', '—', 'Отрисовывает анимированное ASCII-меню для режимов Programs и Essential Tweaks.'],
          ['Get-MenuInputPreview', 'L18402-L18605', 'rawInput', 'Формирует живое превью совпавших программ/команд по мере ввода.'],
          ['Read-MenuInput', 'L18690-L18825', '—', 'Неблокирующий посимвольный ввод с обработкой стрелок, Backspace и превью.'],
          ['Invoke-PerdangaSoftMenu', 'L18827-L19090', 'Argument', 'Интерактивное подменю для Perdanga VSP, Perdanga11 и Nova-Perdanga.'],
          ['Show-Help', 'L19092-L19345', '—', 'Двухстраничная интерактивная справка по командам и твикам внутри консоли.']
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
