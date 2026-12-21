window.PSS_DOCS = {
  version: '2.1',
  repoUrl: 'https://gitlab.com/perdanga/perdanga-software-solutions',
  githubUrl: 'https://github.com/PerdangaSoftware',
  launchCmd: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/-/raw/main/PSS.ps1 | iex',
  sections: [
    {
      id: 'user-guide',
      title: 'USER GUIDE',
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
      title: 'CODE REFERENCE',
      pages: [
        'architecture',
        'tweaks-reference',
        'functions-reference'
      ]
    },
    {
      id: 'feedback-contacts',
      title: 'FEEDBACK & CONTACTS',
      pages: [
        'contacts'
      ]
    }
  ],
  pages: {
    overview: {
      id: 'overview',
      group: 'USER GUIDE',
      navLabel: 'Overview',
      title: 'Perdanga Software Solutions',
      lead: 'An all-in-one Windows setup toolkit: install apps, tweak Windows, download official drivers, clean junk files, create bootable Windows USBs, and check hardware specs from one place.',
      intro: [
        'Perdanga Software Solutions (PSS v2.1) puts everything you normally need after installing Windows into a single PowerShell script with a simple keyboard menu and seven built-in desktop windows.',
        'Start it with one command in PowerShell — nothing to install beforehand. PSS asks for confirmation before making changes and keeps a full log of every action.'
      ],
      screenshot: {
        src: '../assets/PSS.png',
        width: 1493,
        height: 797,
        alt: 'Perdanga Software Solutions v2.1 main console menu',
        caption: 'Main PSS menu: 24 popular programs with green dots for installed apps, plus single-letter shortcuts to all built-in tools.'
      },
      tabs: [
        {
          id: 'overview-modules',
          label: 'Built-in Tools',
          paragraphs: [
            'From the main menu, type numbers to install apps or press one letter to open any built-in desktop tool. Every window supports switching between English and Russian.'
          ],
          table: {
            caption: 'Built-in PSS v2.1 tools and shortcuts',
            headers: ['Key', 'Tool', 'What it does'],
            rows: [
              ['1-24', 'Applications Installer', 'Install, update, uninstall, or save/restore your favorite Windows apps in one batch.'],
              ['Left / Right', 'Essential Tweaks', 'Switch the main menu to 10 safe Windows tweaks (including Brave Debloat) and 3 quick cleanup actions.'],
              ['P', 'System Manager', 'Visual control center with 236 apps, 69 Windows tweaks, Windows Update profiles, maintenance tools, and power plans.'],
              ['D', 'DriverTool', 'Detects your motherboard, BIOS, and GPU, checks for newer versions, and downloads drivers from official manufacturer sites.'],
              ['S', 'System Cleanup', 'Scans and safely removes Windows temp files, update leftovers, browser caches, and GPU shader caches.'],
              ['M', 'WinTool', 'Downloads Windows 11/10 ISO images and turns a USB flash drive into a bootable Windows installer.'],
              ['F', 'Unattend.xml Generator', 'Creates an autounattend.xml file to automate fresh Windows installations (skip OOBE, local account, remove bloatware).'],
              ['Z', 'Zapret Manager', 'Easy graphical manager for Zapret DPI bypass (Discord / YouTube) with strategy benchmark and diagnostics.'],
              ['I', 'System Information', 'Displays full PC specs (CPU, GPU, RAM, motherboard, BIOS, disks, network) and exports them to TXT, JSON, or CSV.'],
              ['W / X / N / R', 'Activations & Repair', 'Windows activation (MAS), Spotify patching (SpotX), Windows Update, and system file repair (DISM + SFC).']
            ]
          }
        },
        {
          id: 'overview-integrations',
          label: 'Integrations & Ecosystem',
          paragraphs: [
            'PSS connects with trusted open-source projects and includes direct access to Perdanga companion apps via the soft command.'
          ],
          bullets: [
            'Microsoft Activation Scripts ([massgravel/Microsoft-Activation-Scripts](https://github.com/massgravel/Microsoft-Activation-Scripts)) — press [W] to open Windows & Office activation.',
            'SpotX ([SpotX-Official/SpotX](https://github.com/SpotX-Official/SpotX)) — press [X] to patch the desktop Spotify client.',
            'WinUtil Tweaks & Apps Catalog ([christitustech/winutil](https://github.com/christitustech/winutil)) — powers the 236 apps and 69 tweaks inside System Manager.',
            'Zapret DPI Bypass ([flowseal/zapret-discord-youtube](https://github.com/flowseal/zapret-discord-youtube)) — managed visually inside Zapret Manager [Z].',
            'Perdanga Software Suite (type soft) — one-click installers for [Perdanga-VSP](https://github.com/PerdangaSoftware/Perdanga-VSP), [Perdanga11](https://github.com/PerdangaSoftware/Perdanga11), and [Nova-Perdanga](https://github.com/PerdangaSoftware/Nova-Perdanga).'
          ]
        },
        {
          id: 'overview-requirements',
          label: 'System Requirements',
          bullets: [
            'Windows 10 (1903 or newer) or Windows 11 (64-bit).',
            'Built-in Windows PowerShell 5.1 or PowerShell 7+.',
            'Administrator rights (PSS requests elevation automatically when launched).',
            'Active internet connection to download apps, drivers, and ISO images.'
          ]
        }
      ],
      codeHeading: 'Quick Launch',
      codeBlocks: [
        {
          title: 'Run PSS in One Line',
          lang: 'powershell',
          source: 'PowerShell',
          code: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/-/raw/main/PSS.ps1 | iex'
        }
      ]
    },

    'getting-started': {
      id: 'getting-started',
      group: 'USER GUIDE',
      navLabel: 'Getting Started',
      title: 'Getting Started',
      lead: 'How to launch PSS in seconds — either directly over the internet or from a downloaded copy on your PC.',
      intro: [
        'You do not need to install anything first. Open PowerShell, paste one line, press Enter, and accept the Windows Administrator prompt — PSS opens in a ready-to-use window.'
      ],
      tabs: [
        {
          id: 'gs-remote',
          label: 'Online Launch (Recommended)',
          bullets: [
            '1. Press Win + X on your keyboard and click Terminal or Windows PowerShell.',
            '2. Copy the command below, paste it into the window, and press Enter.',
            '3. Click Yes when Windows asks for Administrator permission.',
            '4. Wait a few seconds while PSS checks which apps are already installed on your PC.'
          ],
          codeBlocks: [
            {
              title: 'Paste this into PowerShell and press Enter',
              lang: 'powershell',
              source: 'PowerShell',
              code: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/-/raw/main/PSS.ps1 | iex'
            }
          ],
          callout: {
            type: 'tip',
            title: 'Why a second window opens',
            text: 'PSS automatically opens an elevated Administrator PowerShell window with proper UTF-8 font encoding so all menus, borders, and Russian labels look clean.'
          }
        },
        {
          id: 'gs-local',
          label: 'Offline / Local Folder Launch',
          paragraphs: [
            'If you downloaded the repository to your PC, keep PSS.ps1 and RunPSS.bat in the same folder, then right-click RunPSS.bat and choose Run as administrator.'
          ],
          codeBlocks: [
            {
              title: 'Download with Git and launch locally',
              lang: 'powershell',
              source: 'Terminal / PowerShell',
              code: 'git clone https://gitlab.com/perdanga/perdanga-software-solutions.git   # Download repository\ncd perdanga-software-solutions                                          # Open folder\n.\\RunPSS.bat                                                            # Start PSS as Administrator'
            }
          ]
        },
        {
          id: 'gs-navigation',
          label: 'How to Use the Menu',
          bullets: [
            'Install apps: type their numbers separated by spaces (for example 1 3 5) and press Enter.',
            'Switch between Apps and Essential Tweaks: make sure the prompt is empty and press Left Arrow or Right Arrow.',
            'Open any built-in tool: type its letter (for example P for System Manager, D for DriverTool, S for Cleanup) and press Enter.',
            'Open built-in help: type help or ? at any time.',
            'Open the session log: type log to inspect everything PSS did in Notepad.'
          ]
        }
      ]
    },

    applications: {
      id: 'applications',
      group: 'USER GUIDE',
      navLabel: 'Applications',
      title: 'Applications',
      lead: 'Install, update, remove, search, or back up your favorite Windows apps without clicking through separate installers.',
      intro: [
        'The main PSS screen shows 24 popular programs with a green dot next to anything already installed on your PC. As you type numbers or commands, PSS shows a live preview underneath the prompt so you always see what will run before pressing Enter.',
        'By default PSS uses Winget. Press V if you prefer Chocolatey (PSS will offer to install Chocolatey automatically if needed). Need even more software? Press P to open System Manager with 236 categorized apps.'
      ],
      screenshot: {
        src: '../assets/PSS.png',
        width: 1493,
        height: 797,
        alt: 'PSS Applications catalog in console',
        caption: 'Main console menu: green dots mark already installed programs; type numbers or commands at the [PSS]: prompt.'
      },
      tabs: [
        {
          id: 'apps-install',
          label: 'Install & Update',
          bullets: [
            'Install several apps at once: type their numbers separated by spaces (1 3 5 12) or as a range (1-5), then press Enter and confirm with Y.',
            'Install everything in the list: type all and press Enter.',
            'Update installed apps: type up all to check and update every installed app from the list, or up 3 7 to update only specific ones.',
            'Install any app not in the 24-app list: type find followed by the app name (for example find notepad++) to search Winget / Chocolatey directly.',
            'Special apps like NVIDIA App, ImageGlass, and OCCT are configured automatically (file associations and shortcuts included).'
          ],
          codeBlocks: [
            {
              title: 'Type these at the [PSS]: prompt',
              lang: 'powershell',
              source: 'Examples',
              code: '1 3 5 12         # Install apps #1 (7-Zip), #3 (Brave), #5 (Discord), and #12 (Nvidia App)\n1-5 18           # Install apps #1 through #5 plus #18 (Steam)\nup all           # Check and update all installed apps from the list\nup 3 7           # Update only apps #3 and #7\nfind notepad++   # Search Winget / Chocolatey and install any other program'
            }
          ]
        },
        {
          id: 'apps-uninstall',
          label: 'Uninstall',
          bullets: [
            'Type del (or rm / uninstall) followed by the app numbers you want to remove.',
            'PSS shows a confirmation box listing the chosen programs before uninstalling anything.',
            'Shortcuts and extra associations created by PSS are cleaned up automatically.'
          ],
          codeBlocks: [
            {
              title: 'Uninstall examples at the [PSS]: prompt',
              lang: 'powershell',
              source: 'Examples',
              code: 'del 4 8          # Uninstall apps #4 and #8\ndel 1-3          # Uninstall apps #1, #2, and #3\nuninstall 12     # Uninstall app #12 (Nvidia App)'
            }
          ]
        },
        {
          id: 'apps-export',
          label: 'Save & Restore App List (JSON)',
          paragraphs: [
            'Moving to a new PC or reinstalling Windows? Save your list of installed programs to a JSON file, then restore the entire set in one command later.'
          ],
          bullets: [
            'Type exp to automatically detect your installed PSS apps and save them to a JSON file.',
            'Type exp 1 3 7 18 to export only specific app numbers.',
            'Type imp followed by a local file path or web URL to install all apps listed in that JSON file.'
          ],
          codeBlocks: [
            {
              title: 'Export and import examples at the [PSS]: prompt',
              lang: 'powershell',
              source: 'Examples',
              code: 'exp                                         # Save currently installed apps to JSON\nexp 1 3 7 18                                # Save only apps #1, #3, #7, and #18\nimp C:\\Users\\Admin\\Desktop\\pss_apps.json    # Install apps from a local JSON file\nimp https://example.com/my-setup.json       # Install apps from an online JSON link'
            }
          ]
        },
        {
          id: 'apps-soft',
          label: 'Perdanga Software (soft)',
          paragraphs: [
            'Type soft at the main menu to open the menu for Perdanga companion apps. PSS automatically checks GitHub for the latest version of each app.'
          ],
          bullets: [
            '[1] Perdanga VSP — [PerdangaSoftware/Perdanga-VSP](https://github.com/PerdangaSoftware/Perdanga-VSP).',
            '[2] Perdanga11 — [PerdangaSoftware/Perdanga11](https://github.com/PerdangaSoftware/Perdanga11).',
            '[3] Nova-Perdanga — [PerdangaSoftware/Nova-Perdanga](https://github.com/PerdangaSoftware/Nova-Perdanga).'
          ],
          codeBlocks: [
            {
              title: 'Perdanga Software commands',
              lang: 'powershell',
              source: 'Examples',
              code: 'soft             # Open interactive Perdanga Software menu\nsoft 1           # Install Perdanga VSP directly\nsoft all         # Install all 3 Perdanga apps\nsoft del 2       # Uninstall Perdanga11'
            }
          ]
        },
        {
          id: 'apps-catalog',
          label: 'Built-in 24 Apps List',
          table: {
            caption: '24 curated applications built into PSS',
            headers: ['#', 'Application', 'Winget ID', 'Chocolatey ID'],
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
      group: 'USER GUIDE',
      navLabel: 'System Manager',
      title: 'Perdanga System Manager',
      lead: 'A visual control center for Windows: install from 236 apps, apply or undo 69 system tweaks, manage Windows Updates, run one-click repairs, and switch power plans.',
      intro: [
        'Press P in the main menu to open System Manager. Everything runs in the background so the window stays responsive while showing live progress at the bottom. Use the top-right RU / ENG button to switch the window language anytime.'
      ],
      screenshot: {
        src: '../assets/SystemManager.png',
        width: 1440,
        height: 868,
        alt: 'Perdanga System Manager window',
        caption: 'Perdanga System Manager: 7 tabs on the left, live search, and a bottom log showing every action.'
      },
      tabs: [
        {
          id: 'sm-installs',
          label: 'Install Apps (236)',
          paragraphs: [
            'Check the boxes next to any apps you want, then click Install Selected, Uninstall Selected, or Upgrade All. Already installed apps are marked automatically.'
          ],
          table: {
            caption: 'Application categories inside System Manager (236 total)',
            headers: ['Category', 'Count', 'Popular Apps Included'],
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
          label: 'System Tweaks (69)',
          bullets: [
            'Organized into three clear groups: Essential Tweaks (safe for most PCs), Advanced Tweaks - CAUTION (for experienced users), and Customize Preferences (visual & UI toggles).',
            'Active Highlight: System Manager automatically checks your PC and highlights tweaks that are already turned on with an Active badge.',
            'Dedicated Create Restore Point button sits in the toolbar so you can make a safety backup before applying changes.',
            'Undo anytime: check any tweaks and click Undo Selected to restore the original Windows defaults.',
            'Need exact registry/service details? See Code Reference → Tweaks Reference.'
          ]
        },
        {
          id: 'sm-wu',
          label: 'Windows Update',
          bullets: [
            'Recommended Security Profile — Delays big Windows feature upgrades by 365 days for stability while keeping critical security and Defender patches (4-day delay), blocking forced driver overwrites, surprise restarts, and P2P bandwidth sharing.',
            'Windows Default — Resets Windows Update back to factory settings.',
            'Pause / Disable Updates — Turns off automatic background updates for dedicated benchmark or offline PCs.'
          ],
          screenshot: {
            src: '../assets/SystemManagerWU.png',
            width: 1438,
            height: 687,
            alt: 'Perdanga System Manager Windows Update profiles',
            caption: 'Windows Update tab with one-click Recommended Security, Windows Default, and Pause / Disable profiles.'
          }
        },
        {
          id: 'sm-maint',
          label: 'Maintenance (16)',
          table: {
            caption: 'One-click maintenance actions in System Manager',
            headers: ['Action', 'What it does'],
            rows: [
              ['Enable CompactOS', 'Compresses Windows system files safely to free 2-4 GB of disk space.'],
              ['Reset Windows Store', 'Clears broken Microsoft Store cache to fix download or update errors.'],
              ['Force Time Sync', 'Syncs your PC clock with an internet time server right away.'],
              ['DNS: Google / Cloudflare / DHCP', 'Switches your network DNS to Google (8.8.8.8), Cloudflare (1.1.1.1), or automatic DHCP.'],
              ['Update Repair', 'Resets stuck Windows Update services and clears corrupted update folders.'],
              ['Deep Cleanup', 'Trims old Windows update backups inside the WinSxS folder.'],
              ['Network Reset', 'Flushes DNS cache and resets TCP/IP and Winsock to fix network glitches.'],
              ['Rebuild Icon / Font Cache', 'Fixes broken desktop icons or corrupted system fonts and restarts Explorer.'],
              ['Reinstall Package Mgr', 'Repairs or reinstalls Winget / Chocolatey if app installs fail.'],
              ['Remove OneDrive', 'Uninstalls Microsoft OneDrive while keeping your personal files safe.'],
              ['Export Drivers', 'Saves a backup copy of all installed third-party drivers to C:\\DriversBackup.'],
              ['Clear Event Logs', 'Clears old Windows Event Viewer logs.'],
              ['Enable SSH Server', 'Installs and turns on the built-in Windows OpenSSH Server.']
            ]
          }
        },
        {
          id: 'sm-tools-power',
          label: 'Quick Tools & Power Plans',
          bullets: [
            'Quick Tools (11 shortcuts): open Control Panel, Network Adapters, Power Options, Sound Settings, System Properties, User Accounts, Registry Editor, Services, God Mode, Task Manager, or Restart Explorer in one click.',
            'Power Plans: see every Windows power plan with the active one highlighted, switch plans in one click, unlock the hidden Ultimate Performance plan for desktop PCs, or restore default plans.'
          ]
        }
      ]
    },

    'driver-tool': {
      id: 'driver-tool',
      group: 'USER GUIDE',
      navLabel: 'DriverTool',
      title: 'Perdanga DriverTool',
      lead: 'Finds your motherboard, BIOS, and graphics card automatically, checks if newer drivers exist, downloads archives from official sites, and unpacks them into neat folders.',
      intro: [
        'Press D in the main menu to open DriverTool. It reads your PC hardware, compares your currently installed versions against the latest official vendor releases, and marks each component green (Latest) or orange (Update).',
        'Check the components you need and click Download Selected — archives are saved and automatically unpacked into Desktop\\Drivers(<Board Model>)\\Chipset\\, LAN\\, Audio\\, GPU\\, and BIOS\\. Then click Install Selected to launch the installers.'
      ],
      screenshot: {
        src: '../assets/DriverTool.png',
        width: 956,
        height: 796,
        alt: 'Perdanga DriverTool window',
        caption: 'DriverTool showing detected motherboard, BIOS, GPU, side-by-side Installed vs Latest versions, and official download links.'
      },
      tabs: [
        {
          id: 'dt-motherboards',
          label: 'Supported Motherboards',
          paragraphs: [
            'Each motherboard downloads strictly from its own official manufacturer server — never from random driver packs.'
          ],
          table: {
            caption: 'Supported motherboard brands',
            headers: ['Brand', 'How DriverTool finds drivers', 'Official Source'],
            rows: [
              ['ASRock', 'Reads the official ASRock download page and checks official ASRock CDN archives for Chipset, LAN, Audio, and BIOS.', 'download.asrock.com'],
              ['ASUS', 'Queries the official ASUS support database for matching Windows 11/10 Chipset, LAN, Audio, Wi-Fi, Bluetooth, and BIOS archives.', 'dlcdnets.asus.com'],
              ['MSI', 'Checks the official MSI support database, MSI Live Update BIOS catalog, and verified MSI CDN archives.', 'download.msi.com'],
              ['Gigabyte', 'Reads official Gigabyte support listings for BIOS (F-series) and Windows driver packages.', 'download.gigabyte.com'],
              ['Colorful & Biostar', 'Detects the exact board model and opens the matching official manufacturer support page.', '[en.colorful.cn](https://en.colorful.cn) / [biostar.com.tw](https://www.biostar.com.tw)']
            ]
          }
        },
        {
          id: 'dt-gpu',
          label: 'Graphics Cards (GPU)',
          bullets: [
            'NVIDIA GeForce: automatically detects desktop vs laptop GPUs, shows your clean driver version (for example 621.47), and downloads the official WHQL Game Ready installer from NVIDIA.',
            'AMD Radeon: downloads the latest official Adrenalin Edition installer directly from AMD.',
            'Intel Arc / UHD: downloads the latest official Windows graphics driver directly from Intel.'
          ]
        },
        {
          id: 'dt-extract',
          label: 'How to Download & Install',
          bullets: [
            '1. Click Scan System (or wait a few seconds after opening) to detect your hardware and check latest versions.',
            '2. Keep checkmarks on the drivers you want to update (green = already up to date, orange = newer version available).',
            '3. Click Download Selected — PSS saves each file into its own folder on your Desktop and extracts ZIP archives automatically.',
            '4. Click Install Selected to run the driver installers one by one.',
            '5. BIOS files are never flashed automatically for safety — copy the extracted BIOS file to a FAT32 USB flash drive and update via your motherboard BIOS menu.'
          ]
        }
      ]
    },

    'system-cleanup': {
      id: 'system-cleanup',
      group: 'USER GUIDE',
      navLabel: 'System Cleanup',
      title: 'Perdanga System Cleanup',
      lead: 'Frees up disk space safely by scanning Windows temp files, browser caches, GPU shader caches, and developer caches — without touching your personal files or passwords.',
      intro: [
        'Press S in the main menu to open System Cleanup. It scans your PC in the background, calculates the exact size of every folder, and lets you pick which categories to clean before deleting anything.'
      ],
      screenshot: {
        src: '../assets/SystemCleanup.png',
        width: 819,
        height: 658,
        alt: 'Perdanga System Cleanup window',
        caption: 'System Cleanup showing categories, exact reclaimable sizes, and checkboxes for every target.'
      },
      tabs: [
        {
          id: 'sc-system',
          label: 'Windows & System',
          bullets: [
            'Windows Temporary Files (user and system Temp folders).',
            'Windows Update & Delivery Optimization download caches.',
            'Windows logs, crash dumps (Minidump, MEMORY.DMP), and Error Reporting archives.',
            'Prefetch, Thumbnail cache, Icon cache, and Font cache.',
            'Microsoft Store, WinGet, Chocolatey, and Scoop download caches.',
            'DNS cache and Recycle Bin.'
          ]
        },
        {
          id: 'sc-browsers',
          label: 'Web Browsers (7)',
          bullets: [
            'Cleans cache and GPU shader files only — your passwords, cookies, bookmarks, logins, and history stay untouched.',
            'Supports Google Chrome, Microsoft Edge, Mozilla Firefox (and forks), Brave, Opera / Opera GX, Vivaldi, Yandex, and Arc.'
          ]
        },
        {
          id: 'sc-dev',
          label: 'Developer Caches',
          bullets: [
            'JavaScript & Node: npm, Yarn, pnpm, Bun, Electron, node-gyp, TypeScript.',
            'Python & .NET: pip, uv, Poetry, Ruff, NuGet.',
            'Other toolchains & IDEs: Gradle, Cargo, Go, Composer, JetBrains IDEs, Visual Studio caches, and user .cache.'
          ]
        },
        {
          id: 'sc-apps',
          label: 'Apps & GPU Shaders',
          bullets: [
            'NVIDIA and AMD DirectX / OpenGL shader caches.',
            'Cache folders for Discord, Telegram, Steam, Epic Games, Spotify, OBS, Adobe, and other installed apps.',
            'Files currently in use by open apps are skipped safely without errors.'
          ]
        }
      ]
    },

    wintool: {
      id: 'wintool',
      group: 'USER GUIDE',
      navLabel: 'WinTool',
      title: 'Perdanga WinTool',
      lead: 'Download genuine Windows 11/10 ISO images and create a bootable Windows installation USB drive in a few clicks.',
      intro: [
        'Press M in the main menu to open WinTool. Here you can download an original Windows 11 or Windows 10 image and write it straight to a USB flash drive to install Windows.'
      ],
      screenshot: {
        src: '../assets/WinTool.png',
        width: 797,
        height: 609,
        alt: 'Perdanga WinTool window',
        caption: 'WinTool window: direct Windows 11 download, Massgrave mirrors, and quick links to Unattend Generator and Massgrave.'
      },
      tabs: [
        {
          id: 'wt-download',
          label: 'Download Windows ISO',
          paragraphs: [
            'The Download tab is split into two sections — pick the one that has the Windows version you need:'
          ],
          bullets: [
            'DIRECT DOWNLOAD — downloads the official Windows 11 (25H2) image (Russian or English) directly inside WinTool from Microsoft servers. Click Stop at any time to cancel and automatically remove the incomplete file.',
            'MASSGRAVE MIRRORS — use this for Windows 11 (26H2), Windows 11 (26H1), and Windows 10 (22H2). Pick a version and language, then click Open Link to open a ready-to-download page for that image in your browser.',
            'Unattend Generator button — opens the online generator [schneegans.de/windows/unattend-generator](https://schneegans.de/windows/unattend-generator/) in your browser. It lets you create an autounattend.xml file to put on your USB drive so Windows installs automatically without a Microsoft account, TPM checks, or pre-installed bloatware (PSS also has a built-in offline generator via key F in the main menu).',
            'Massgrave Links button — opens [massgrave.dev/windows_11_links](https://massgrave.dev/windows_11_links) (or [windows_10_links](https://massgrave.dev/windows_10_links) when Windows 10 is selected) in your browser — a trusted open-source catalog of original, untouched Windows images. Handy if you need LTSC, older releases, or other languages.'
          ]
        },
        {
          id: 'wt-usb',
          label: 'Create Bootable USB',
          bullets: [
            '1. Plug in a USB flash drive (8 GB or larger) and open the USB tab.',
            '2. Click Refresh if your USB drive does not appear right away.',
            '3. Click Browse and select your downloaded Windows .iso file.',
            '4. Click Write to USB and confirm — WinTool formats the drive, mounts the ISO, copies all setup files at high speed, and ejects the ISO when done.'
          ],
          callout: {
            type: 'warning',
            title: 'Backup your USB first',
            text: 'Writing a Windows installer erases all existing files on the selected USB flash drive. Double-check the drive name and size before clicking Write to USB.'
          }
        }
      ]
    },

    unattend: {
      id: 'unattend',
      group: 'USER GUIDE',
      navLabel: 'Unattend.xml',
      title: 'Unattend.xml Generator',
      lead: 'Build an autounattend.xml answer file so Windows installs automatically — skipping Microsoft account prompts, hardware checks, and pre-installed bloatware.',
      intro: [
        'Press F in the main menu to open the Unattend.xml Generator. Pick your preferences across the 5 tabs, click Export XML, and copy the saved autounattend.xml file into the root folder of your Windows installation USB drive. Next time you boot from that USB, Windows Setup applies your choices automatically.'
      ],
      screenshot: {
        src: '../assets/UnattendGenerator.png',
        width: 1115,
        height: 845,
        alt: 'Perdanga Unattend.xml Generator window',
        caption: '5-tab Unattend.xml Generator for Region, WinPE/Bypass, User Accounts, Tweaks, and Bloatware Removal.'
      },
      tabs: [
        {
          id: 'un-region',
          label: '1. Region & Language',
          bullets: [
            'Pick your Windows display language, keyboard layouts, region, and time zone.',
            'Skips all initial language and keyboard setup screens during installation.'
          ]
        },
        {
          id: 'un-winpe',
          label: '2. Setup & WinPE',
          bullets: [
            'Bypass Windows 11 hardware checks (TPM 2.0, Secure Boot, RAM, CPU) on older PCs.',
            'BypassNRO — lets you install Windows 11 completely offline without signing into a Microsoft account.',
            'Skip the Wi-Fi setup screen during first-boot setup (OOBE).',
            'Optional automatic disk partitioning script for fully unattended clean installs or virtual machines.'
          ]
        },
        {
          id: 'un-accounts',
          label: '3. User Accounts',
          bullets: [
            'Create an offline local Administrator account automatically (with optional password and auto-login).',
            'Optionally create a second standard user account during setup.'
          ]
        },
        {
          id: 'un-tweaks',
          label: '4. System Tweaks',
          bullets: [
            'Allow running PowerShell scripts right after installation (RemoteSigned policy).',
            'Optional settings for UAC, System Restore, Explorer, and privacy applied on first logon.'
          ]
        },
        {
          id: 'un-bloat',
          label: '5. Remove Bloatware',
          bullets: [
            'Choose which built-in Windows apps (Clipchamp, Cortana, News, Weather, Solitaire, Teams, etc.) should be removed automatically.',
            'Click Apply Recommended to select safe defaults while keeping Microsoft Store and essential apps.',
            'Click Export XML to save autounattend.xml.'
          ]
        }
      ],
      codeHeading: 'Where to Put autounattend.xml',
      codeBlocks: [
        {
          title: 'Place autounattend.xml in the root folder of your Windows USB',
          lang: 'powershell',
          source: 'USB Folder Layout',
          code: 'E:\\                       # Root folder of your bootable Windows USB drive\n├── boot\\\n├── efi\\\n├── sources\\\n├── setup.exe\n└── autounattend.xml      # Save your exported file right here'
        }
      ]
    },

    zapret: {
      id: 'zapret',
      group: 'USER GUIDE',
      navLabel: 'Zapret Manager',
      title: 'Perdanga Zapret Manager',
      lead: 'Easy visual manager for Zapret DPI bypass (Discord / YouTube): install as a background service, benchmark strategies to find the fastest one, and fix network conflicts.',
      intro: [
        'Press Z in the main menu to open Zapret Manager. Instead of editing batch files by hand, you can pick a strategy from a dropdown, run an automatic benchmark to see which one works best on your ISP, and install it as a Windows service in one click.'
      ],
      tabs: [
        {
          id: 'zap-control',
          label: '1. Control',
          bullets: [
            'Shows live status of the Zapret Windows Service, winws.exe process, active strategy, and WinDivert driver.',
            'Pick any strategy from the dropdown list and click Install Service (runs automatically in the background after reboot) or Start Standalone (runs only until you stop it).',
            'Use Restart Service, Remove Service, or Reset All whenever you want to switch or clean up.'
          ]
        },
        {
          id: 'zap-bench',
          label: '2. Benchmark',
          bullets: [
            'Click Start Benchmark to test all available strategies automatically against target endpoints.',
            'Watch live results and save a report if needed.',
            'Once finished, click Install as Service next to the winning strategy to activate it immediately.'
          ]
        },
        {
          id: 'zap-settings',
          label: '3. Settings & Fixes',
          bullets: [
            'IPSet Mode: switch between Loaded (lists only), Any (all traffic), or None (disabled).',
            'Game Filter: add custom TCP/UDP port ranges if online games need filtering.',
            'One-click fixes: Run Diagnostics, Clean Drivers & Conflicts, Enable TCP Timestamps, Clear Discord Cache, Update IPSet List, Update Discord Hosts, and Reinstall Zapret Package.'
          ]
        }
      ]
    },

    'system-info': {
      id: 'system-info',
      group: 'USER GUIDE',
      navLabel: 'System Information',
      title: 'System Information',
      lead: 'View your full PC hardware and Windows specs in one clean window and copy or save them to a file.',
      intro: [
        'Press I in the main menu to open System Information. It collects your OS, CPU, motherboard, BIOS, RAM sticks, graphics card, disks, and network adapters in six neat cards.'
      ],
      screenshot: {
        src: '../assets/SystemInformation.png',
        width: 1098,
        height: 858,
        alt: 'Perdanga System Information window',
        caption: 'System Information showing OS, CPU, Motherboard/BIOS, RAM modules, GPU VRAM, Disks, and Network Adapters.'
      },
      tabs: [
        {
          id: 'si-cards',
          label: 'What It Shows',
          bullets: [
            'Operating System: Windows edition, version, build number, architecture, uptime, and install date.',
            'Processor & Motherboard: CPU model, cores/threads, clock speed, motherboard model, BIOS version and release date.',
            'Memory (RAM): total and free RAM plus every individual stick (size, MHz speed, manufacturer).',
            'Video Card(s): GPU model, VRAM amount, and installed driver version.',
            'Disk Drives & Network: storage models/capacities and active network adapters with IP/MAC addresses.'
          ]
        },
        {
          id: 'si-export',
          label: 'Copy & Save Reports',
          bullets: [
            'Copy to Clipboard — copies a clean text summary you can paste into Discord or support chats.',
            'Export to File — save your PC specs as Plain Text (.txt), JSON (.json), or Spreadsheet (.csv).'
          ]
        }
      ]
    },

    activations: {
      id: 'activations',
      group: 'USER GUIDE',
      navLabel: 'Activations & Repair',
      title: 'Activations, Updates & System Repair',
      lead: 'Built-in one-key tools for activating Windows/Office, patching Spotify, installing Windows Updates, and repairing corrupted Windows system files.',
      intro: [
        'Four shortcut letters in the main PSS menu handle common post-install tasks with step-by-step confirmation prompts.'
      ],
      screenshot: {
        src: '../assets/WindowsActivation.png',
        width: 602,
        height: 539,
        alt: 'Windows Activation menu (HWID, Ohook, TSforge, Online KMS)',
        caption: 'Microsoft Activation Scripts interactive menu opened when pressing [W].'
      },
      tabs: [
        {
          id: 'act-windows',
          label: 'Activate Windows [W]',
          paragraphs: [
            'Press W in the main menu to launch Microsoft Activation Scripts (MAS). Choose [1] HWID for permanent Windows activation, [2] Ohook for Office, or [5] to check your current activation status.'
          ]
        },
        {
          id: 'act-spotify',
          label: 'Activate Spotify [X]',
          paragraphs: [
            'Press X in the main menu to run the official SpotX patcher for desktop Spotify (with the modern theme enabled).'
          ],
          bullets: [
            'Primary URL: [raw.githubusercontent.com/SpotX-Official/SpotX/refs/heads/main/run.ps1](https://raw.githubusercontent.com/SpotX-Official/SpotX/refs/heads/main/run.ps1)',
            'Fallback URL: [spotx-official.github.io/SpotX/run.ps1](https://spotx-official.github.io/SpotX/run.ps1)',
            'If Windows Defender flags SpotX as PUA/HackTool, PSS detects the block and explains how to temporarily pause Real-time Protection.'
          ]
        },
        {
          id: 'act-update',
          label: 'Update Windows [N]',
          paragraphs: [
            'Press N to scan for and install pending Windows Updates right from the console (uses PSWindowsUpdate with an automatic fallback to native Windows Update if needed).'
          ]
        },
        {
          id: 'act-repair',
          label: 'System Repair [R / sfc]',
          paragraphs: [
            'Press R (or type sfc / repair) if Windows has glitches, crashes, or missing system files. PSS runs a full 2-step repair automatically:'
          ],
          bullets: [
            'Step 1 — Repairs the Windows system image using DISM /Online /Cleanup-Image /RestoreHealth.',
            'Step 2 — Checks and restores damaged Windows system files using sfc /scannow.'
          ]
        }
      ]
    },

    'cli-commands': {
      id: 'cli-commands',
      group: 'USER GUIDE',
      navLabel: 'CLI Commands',
      title: 'Console Commands & Shortcuts',
      lead: 'Quick cheat sheet of every key and command you can type in the main PSS console window.',
      intro: [
        'As you type at the [PSS]: prompt, a live hint appears underneath showing exactly what your input matches. Press Left or Right Arrow on an empty prompt to switch between the Apps list and Essential Tweaks.'
      ],
      tabs: [
        {
          id: 'cli-letters',
          label: 'Single-Letter Shortcuts',
          table: {
            caption: 'Single-letter main menu shortcuts',
            headers: ['Key', 'Opens / Runs'],
            rows: [
              ['P', 'Perdanga System Manager (236 apps, 69 tweaks, maintenance, power plans)'],
              ['Z', 'Zapret Manager (DPI bypass service & benchmark)'],
              ['D', 'DriverTool (official motherboard, BIOS & GPU drivers)'],
              ['M', 'WinTool (Windows ISO download & bootable USB creator)'],
              ['F', 'Unattend.xml Generator (automated Windows installer config)'],
              ['S', 'System Cleanup (junk, browser & GPU shader cache cleaner)'],
              ['I', 'System Information (PC hardware & OS specs)'],
              ['W', 'Activate Windows & Office (MAS)'],
              ['X', 'Patch Spotify (SpotX)'],
              ['N', 'Install Windows Updates'],
              ['R', 'System Repair (DISM + SFC)'],
              ['V', 'Switch package manager between Winget and Chocolatey'],
              ['G', 'Open PSS GitLab repository in your browser'],
              ['E', 'Exit PSS']
            ]
          }
        },
        {
          id: 'cli-commands-list',
          label: 'Text Commands',
          table: {
            caption: 'Commands you can type at the [PSS]: prompt',
            headers: ['Command', 'Example', 'What it does'],
            rows: [
              ['Numbers / range / all', '1 3 5  or  1-6  or  all', 'Install chosen apps (or apply chosen tweaks in Tweaks mode).'],
              ['up', 'up all  or  up 3 7', 'Check and update all or selected installed apps.'],
              ['del', 'del 4 8  or  del 1-3', 'Uninstall chosen apps (or undo chosen tweaks in Tweaks mode).'],
              ['find', 'find notepad++', 'Search Winget / Chocolatey and install any app not in the 24-app list.'],
              ['exp', 'exp  or  exp 1 3 7', 'Save your installed or chosen apps into a JSON file.'],
              ['imp', 'imp setup.json', 'Install all apps listed in a local JSON file or web URL.'],
              ['soft', 'soft  or  soft 1', 'Open the Perdanga Software menu (Perdanga VSP, Perdanga11, Nova-Perdanga).'],
              ['sfc / repair', 'sfc', 'Run 2-step Windows repair (DISM + SFC).'],
              ['log', 'log', 'Open the current session log file in Notepad.'],
              ['help / ?', 'help', 'Open the 2-page built-in command guide.']
            ]
          }
        },
        {
          id: 'cli-tweaks-mode',
          label: 'Essential Tweaks Mode',
          paragraphs: [
            'Press Right Arrow from the main menu to switch to Essential Tweaks ([PSS/Tweaks]:). Green dots show tweaks already active on your PC. Type numbers (for example 1 2 9) to apply tweaks, or del 2 to undo them.'
          ],
          screenshot: {
            src: '../assets/EssentialTweaks.png',
            width: 991,
            height: 178,
            alt: 'PSS Essential Tweaks console panel with active green indicators and Actions row',
            caption: 'Essential Tweaks mode: green dots mark active tweaks [1-10], plus quick actions [11-13] at the bottom.'
          },
          table: {
            caption: 'Console Essential Tweaks & Quick Actions',
            headers: ['#', 'Tweak / Action', 'Undoable'],
            rows: [
              ['1', 'Disable Activity History', 'Yes'],
              ['2', 'Debloat Brave Browser (disables Rewards, Leo AI, Wallet, VPN, telemetry)', 'Yes'],
              ['3', 'Disable Consumer Features (stops promoted Store app installs)', 'Yes'],
              ['4', 'Disable Delivery Optimization (stops P2P Windows Update uploads)', 'Yes'],
              ['5', 'Enable End Task with Right Click on Taskbar', 'Yes'],
              ['6', 'Disable File Explorer Auto Folder Discovery', 'Yes'],
              ['7', 'Disable Location Tracking', 'Yes'],
              ['8', 'Set Selected Background Services to Manual', 'Yes'],
              ['9', 'Disable Microsoft Telemetry', 'Yes'],
              ['10', 'Disable Windows Platform Binary Table (WPBT)', 'Yes'],
              ['11', 'Run Disk Cleanup (Drive C:)', 'One-time action'],
              ['12', 'Create System Restore Point', 'One-time action'],
              ['13', 'Remove Temporary Files', 'One-time action']
            ]
          }
        }
      ]
    },

    architecture: {
      id: 'architecture',
      group: 'CODE REFERENCE',
      navLabel: 'Architecture & Bootstrap',
      title: 'Architecture & Execution Flow',
      lead: 'How PSS.ps1 bootstraps from irm | iex, handles UTF-8 encoding and UAC elevation, manages logging, and runs non-blocking WPF background tasks.',
      intro: [
        'PSS.ps1 is engineered as a single self-contained PowerShell script so users can inspect, mirror, or run it without an external build step or multi-file setup.'
      ],
      tabs: [
        {
          id: 'arch-bootstrap',
          label: 'Bootstrap & Elevation',
          paragraphs: [
            'Lines 28-72 inspect $PSCommandPath and the current WindowsPrincipal role to handle both remote streaming (irm | iex) and local execution seamlessly:'
          ],
          bullets: [
            'Remote Detection: When $PSCommandPath is empty, PSS downloads raw bytes over TLS 1.2 to %TEMP%\\PSS.ps1.',
            'Automatic BOM Injection: Git stores PSS.ps1 as UTF-8 without BOM so Invoke-Expression parses <# cleanly; the cradle prepends 0xEF 0xBB 0xBF before re-launching with powershell.exe -NoProfile -ExecutionPolicy Bypass -File -Verb RunAs.',
            'Local Elevation: When run from disk without Administrator rights, PSS re-invokes itself with -Verb RunAs and exits the unelevated host.',
            'Log Rotation: Creates install_log_yyyyMMdd_HHmmss.txt and automatically prunes logs older than 7 days.'
          ],
          codeBlocks: [
            {
              title: 'Remote Bootstrap Cradle & BOM Injection',
              lang: 'powershell',
              source: 'PSS.ps1:L29-L55',
              code: 'if (-not $PSCommandPath -and -not $global:PSS_NEW_WINDOW_LAUNCHED) {\n    $targetScript = Join-Path $env:TEMP "PSS.ps1"\n    $scriptUrl = "https://gitlab.com/perdanga/perdanga-software-solutions/-/raw/main/PSS.ps1"\n    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12\n    $webClient = New-Object System.Net.WebClient\n    $rawBytes = $webClient.DownloadData($scriptUrl)\n    $bom = [byte[]]@(0xEF, 0xBB, 0xBF)\n    if ($rawBytes.Length -ge 3 -and $rawBytes[0] -eq 0xEF -and $rawBytes[1] -eq 0xBB -and $rawBytes[2] -eq 0xBF) {\n        [System.IO.File]::WriteAllBytes($targetScript, $rawBytes)\n    } else {\n        $allBytes = New-Object byte[] ($rawBytes.Length + 3)\n        [Array]::Copy($bom, 0, $allBytes, 0, 3)\n        [Array]::Copy($rawBytes, 0, $allBytes, 3, $rawBytes.Length)\n        [System.IO.File]::WriteAllBytes($targetScript, $allBytes)\n    }\n    Start-Process powershell.exe -ArgumentList @("-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "`"$targetScript`"") -Verb RunAs\n    [Environment]::Exit(0)\n}'
            }
          ]
        },
        {
          id: 'arch-threading',
          label: 'WPF Async Architecture',
          paragraphs: [
            'Because Windows PowerShell runs WPF windows on a single STA thread, long-running I/O (package installs, driver downloads, disk scanning, Zapret benchmarks) would freeze the UI if executed inline.'
          ],
          bullets: [
            'Synchronized State Hash: Each GUI module shares state with worker threads through [hashtable]::Synchronized(@{}).',
            'Background Runspaces: System Manager (Start-BackgroundTask) and System Cleanup (Start-Scan) spawn isolated PowerShell runspaces that marshal UI updates back via $window.Dispatcher.Invoke.',
            'Non-Blocking Message Pump: Helper Do-WPFEvents pumps DispatcherFrame ticks during lightweight synchronous transitions.',
            'Headless Safety: Startup checks if PresentationFramework loads cleanly ($script:guiAvailable); server/SSH sessions stay functional in console mode.'
          ]
        },
        {
          id: 'arch-embedded',
          label: 'Embedded GZip Catalogs',
          paragraphs: [
            'System Manager ships its 236-app catalog, 69-tweak WinUtil definitions, and Russian translations directly inside PSS.ps1 as GZip-compressed Base64 strings decoded into memory in milliseconds—zero GitHub rate limits or offline failures.'
          ],
          codeBlocks: [
            {
              title: 'In-Memory GZip JSON Decompression',
              lang: 'powershell',
              source: 'PSS.ps1:L2044-L2056',
              code: '$appGzBytes = [Convert]::FromBase64String($compressedPayload)\n$appMStream = New-Object System.IO.MemoryStream(@(,$appGzBytes))\n$appGzStream = New-Object System.IO.Compression.GZipStream($appMStream, [System.IO.Compression.CompressionMode]::Decompress)\n$appSReader = New-Object System.IO.StreamReader($appGzStream, [System.Text.Encoding]::UTF8)\n$appsJson = $appSReader.ReadToEnd()\n$sync.AppsObject = $appsJson | ConvertFrom-Json'
            }
          ]
        },
        {
          id: 'arch-tweaks-engine',
          label: 'Tweak Execution Engine',
          paragraphs: [
            'Console tweaks (Invoke-PssTweaks) and System Manager tweaks (Tweaks_Apply / Tweaks_Undo) follow a declarative schema with registry entries, service startup overrides, and custom Apply/Undo scriptblocks.'
          ],
          codeBlocks: [
            {
              title: 'Reversible Tweak Execution Loop',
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
      group: 'CODE REFERENCE',
      navLabel: 'Tweaks Reference',
      title: 'Tweaks Reference',
      lead: 'Complete catalog of all 69 WinUtil-synced tweaks and preferences in Perdanga System Manager, with exact IDs, categories, and behavior descriptions.',
      intro: [
        'Use the search box below to filter by tweak ID, category, or keyword. Every reversible tweak supports Undo in System Manager and is automatically checked by Scan-AppliedTweaks to highlight active settings.'
      ],
      filterableTable: {
        id: 'tweaks-table',
        placeholder: 'Filter tweaks by ID, category, or description (e.g. Brave, Telemetry, Dark, IPv6)...',
        caption: 'All 69 System Manager tweaks and preferences',
        headers: ['Tweak ID', 'Category', 'Title', 'Description'],
        rows: [
          ['WPFTweaksActivity', 'Essential', 'Activity History - Disable', 'Stops Windows from publishing or uploading user activities while preserving clipboard history.'],
          ['WPFTweaksHiber', 'Essential', 'Hibernation - Disable', 'Disables hibernation and removes hiberfil.sys on desktop systems.'],
          ['WPFTweaksWidget', 'Essential', 'Widgets - Remove', 'Removes the taskbar Widgets panel and background widget feeds.'],
          ['WPFTweaksRevertStartMenu', 'Essential', 'Start Menu Previous Layout - Enable', 'Restores the pre-25H2 Start Menu layout where supported by Windows.'],
          ['WPFTweaksDisableStoreSearch', 'Essential', 'Microsoft Store Recommended Search - Disable', 'Blocks Store search catalogs via ACLs in Store LocalState; Undo restores saved permissions.'],
          ['WPFTweaksLocation', 'Essential', 'Location Tracking - Disable', 'Disables lfsvc location service, sensor permissions, and automatic map updates.'],
          ['WPFTweaksServices', 'Essential', 'Services - Set to Manual', 'Sets selected non-critical background Windows services to Manual startup.'],
          ['WPFTweaksConsumerFeatures', 'Essential', 'ConsumerFeatures - Disable', 'Stops promoted app installs and Microsoft Store app suggestions.'],
          ['WPFTweaksTelemetry', 'Essential', 'Telemetry - Disable', 'Disables Microsoft Telemetry services, registry flags, Defender sample submission, and PS7 telemetry.'],
          ['WPFTweaksDeliveryOptimization', 'Essential', 'Delivery Optimization - Disable', 'Stops Windows from uploading updates to other PCs over P2P networks.'],
          ['WPFTweaksDisableBitLocker', 'Essential', 'BitLocker - Disable', 'Disables automatic BitLocker drive encryption.'],
          ['WPFTweaksRestorePoint', 'Essential', 'Restore Point - Create', 'Exposed as a dedicated toolbar button in System Manager to create a System Restore point.'],
          ['WPFTweaksEndTaskOnTaskbar', 'Essential', 'End Task With Right Click - Enable', 'Adds End Task directly to the taskbar app right-click context menu.'],
          ['WPFTweaksWPBT', 'Essential', 'Windows Platform Binary Table (WPBT) - Disable', 'Blocks hardware vendors from executing unsigned boot-time binaries via ACPI WPBT.'],
          ['WPFTweaksPreventDeviceMetadataFromNetwork', 'Essential', 'Prevent Device Companion Apps', 'Prevents Windows from auto-installing vendor companion software when plugging in hardware.'],
          ['WPFTweaksDiskCleanup', 'Essential', 'Disk Cleanup - Run', 'Runs Disk Cleanup on Drive C: and removes superseded Windows Update files.'],
          ['WPFTweaksDeleteTempFiles', 'Essential', 'Temporary Files - Remove', 'Deletes files from user %TEMP% and Windows\\Temp directories.'],
          ['WPFTweaksDisableExplorerAutoDiscovery', 'Essential', 'Explorer Auto Folder Discovery - Disable', 'Disables automatic folder template sniffing in File Explorer (note: disables grouping).'],
          ['WPFTweaksBraveDebloat', 'Advanced', 'Brave Browser - Debloat', 'Disables Brave Rewards, Leo AI, Crypto Wallet, VPN, News, Talk, Tor, and telemetry via policies (also in main menu Essential Tweaks).'],
          ['WPFTweaksEdgeDebloat', 'Advanced', 'Microsoft Edge - Debloat', 'Disables Edge telemetry, sidebar popups, shopping prompts, and promotional content.'],
          ['WPFTweaksRemoveEdge', 'Advanced', 'Microsoft Edge - Remove', 'Unlocks and invokes the official system-level Microsoft Edge uninstaller.'],
          ['WPFTweaksRemoveOneDrive', 'Advanced', 'Microsoft OneDrive - Remove', 'Protects user files via ACL, runs OneDrive uninstaller, and restores folder permissions.'],
          ['WPFTweaksWindowsAI', 'Advanced', 'Windows AI - Disable And Remove', 'Removes and disables Windows Copilot / Recall / built-in AI features and packages.'],
          ['WPFTweaksSvcHostSplitting', 'Advanced', 'svchost.exe Splitting - Disable', 'Reduces svchost.exe process count on low-RAM systems (<= 12 GB); restart required.'],
          ['WPFTweaksDisableWarningForUnsignedRdp', 'Advanced', 'RDP Unsigned File Warnings - Disable', 'Disables security popups when launching unsigned .rdp files.'],
          ['WPFTweaksUTC', 'Advanced', 'Date & Time - Set Time to UTC', 'Sets hardware clock to UTC to fix time drift when dual-booting Windows and Linux.'],
          ['WPFTweaksRemoveHomeAndGallery', 'Advanced', 'Explorer Home and Gallery - Disable', 'Removes Home and Gallery from File Explorer navigation and sets This PC as default.'],
          ['WPFTweaksDisplay', 'Advanced', 'Visual Effects - Best Performance', 'Configures Windows Visual Effects for maximum responsiveness.'],
          ['WPFTweaksReservedStorage', 'Advanced', 'Disable Reserved Storage', 'Reclaims 7-10 GB of Windows Reserved Storage (re-enable before major feature upgrades).'],
          ['WPFTweaksStorage', 'Advanced', 'Storage Sense - Disable', 'Disables automatic background Storage Sense cleanup.'],
          ['WPFTweaksRazerBlock', 'Advanced', 'Razer Software Auto-Install - Disable', 'Blocks Windows Update from auto-launching Razer Synapse installers.'],
          ['WPFTweaksLogiBlock', 'Advanced', 'Logitech Download Assistant - Disable', 'Blocks Windows Update from reinstalling Logi Download Assistant.'],
          ['WPFTweaksDisableNotifications', 'Advanced', 'Notifications & Calendar - Disable', 'Disables all Windows system tray toast notifications and Calendar flyout.'],
          ['WPFTweaksBlockAdobeNet', 'Advanced', 'Adobe URL Block List - Enable', 'Blocks Adobe activation and telemetry endpoints via hosts rules.'],
          ['WPFTweaksRightClickMenu', 'Advanced', 'Classic Right-Click Menu - Enable', 'Restores the classic Windows 10 File Explorer context menu on Windows 11.'],
          ['WPFTweaksIPv46', 'Advanced', 'IPv6 - Set IPv4 as Preferred', 'Prioritizes IPv4 over IPv6 on networks without native IPv6 routing.'],
          ['WPFTweaksTeredo', 'Advanced', 'Teredo - Disable', 'Disables Teredo IPv6 tunneling (may affect certain Xbox/P2P games).'],
          ['WPFTweaksDisableSearchIndexing', 'Advanced', 'Windows Search Indexing - Disable', 'Stops and disables WSearch to cut background disk I/O on HDDs.'],
          ['WPFTweaksDisableIPv6', 'Advanced', 'IPv6 - Disable', 'Disables IPv6 binding on network adapters.'],
          ['WPFTweaksDisableBGapps', 'Advanced', 'Background Apps - Disable', 'Prevents Microsoft Store UWP apps from running in the background.'],
          ['WPFOOSUbutton', 'Advanced', 'O&O ShutUp10++ - Run', 'Downloads and launches O&O ShutUp10++ into %LocalAppData%\\winutil without installing.'],
          ['WPFchangedns', 'Advanced', 'DNS - Set Custom Provider', 'Applies selected DNS servers across active network adapters.'],
          ['WPFAddUltPerf', 'Performance', 'Ultimate Performance Profile - Enable', 'Unlocks and activates the Ultimate Performance power scheme (desktop PCs).'],
          ['WPFRemoveUltPerf', 'Performance', 'Ultimate Performance Profile - Disable', 'Removes the Ultimate Performance power scheme.'],
          ['WPFToggleDetailedBSoD', 'Preferences', 'BSoD Verbose Mode', 'Displays full stop-code parameters on Blue Screen errors.'],
          ['WPFToggleBatteryPercentage', 'Preferences', 'System Tray Battery Percentage', 'Displays numeric battery percentage beside the tray icon.'],
          ['WPFToggleDarkMode', 'Preferences', 'Dark Theme for Windows', 'Toggles system-wide and app Dark Mode.'],
          ['WPFToggleShowExt', 'Preferences', 'File Explorer File Extensions', 'Shows file extensions (.exe, .ps1, .zip) in File Explorer.'],
          ['WPFToggleHiddenFiles', 'Preferences', 'File Explorer Hidden Files', 'Shows hidden files and folders in File Explorer.'],
          ['WPFToggleVerboseLogon', 'Preferences', 'Logon Verbose Mode', 'Shows detailed service status messages during boot, logon, and shutdown.'],
          ['WPFToggleNewOutlook', 'Preferences', 'Microsoft Outlook New Version', 'Controls whether the new Outlook client is enabled.'],
          ['WPFToggleScrollbars', 'Preferences', 'Scrollbars Always Visible', 'Disables automatic scrollbar hiding in UWP and Settings windows.'],
          ['WPFMultiplaneOverlay', 'Preferences', 'Multiplane Overlay (MPO)', 'Toggles DWM Multiplane Overlay to resolve GPU flicker/stutter issues.'],
          ['WPFToggleMouseAcceleration', 'Preferences', 'Mouse Acceleration', 'Toggles Enhance Pointer Precision for raw 1:1 mouse movement.'],
          ['WPFToggleNumLock', 'Preferences', 'Num Lock on Startup', 'Enables Num Lock automatically on Windows startup.'],
          ['WPFToggleWindowSnapping', 'Preferences', 'Window Snapping', 'Toggles Aero Snap / Snap Layouts when dragging windows.'],
          ['WPFToggleStandbyFix', 'Preferences', 'S0 Sleep Network Connectivity', 'Controls network activity during Modern Standby (S0 low-power idle).'],
          ['WPFToggleS3Sleep', 'Preferences', 'S3 Sleep', 'Switches between Modern Standby (S0) and traditional S3 Sleep where BIOS supports it.'],
          ['WPFToggleHideSettingsHome', 'Preferences', 'Settings Home Page', 'Hides or shows the Home tab inside Windows Settings.'],
          ['WPFToggleBingSearch', 'Preferences', 'Start Menu Bing Search', 'Disables or enables Bing web suggestions inside Windows Start Search.'],
          ['WPFToggleLoginBlur', 'Preferences', 'Logon Screen Acrylic Blur', 'Toggles background acrylic blur on the Windows sign-in screen.'],
          ['WPFToggleDisableLockscreen', 'Preferences', 'Lock Screen - Disable', 'Skips the Lock Screen and goes directly to sign-in on boot and wake.'],
          ['WPFToggleStartMenuRecommendations', 'Preferences', 'Start Menu Recommendations', 'Hides the Recommended section in Start Menu (also disables Spotlight).'],
          ['WPFToggleStickyKeys', 'Preferences', 'Sticky Keys', 'Disables the Sticky Keys shortcut popup triggered by pressing Shift 5 times.'],
          ['WPFToggleTaskbarAlignment', 'Preferences', 'Taskbar Centered Icons', 'Toggles Windows 11 taskbar alignment between Left and Center.'],
          ['WPFToggleTaskbarSearch', 'Preferences', 'Taskbar Search Icon', 'Shows or hides the Search box/icon on the taskbar.'],
          ['WPFToggleTaskView', 'Preferences', 'Taskbar Task View Icon', 'Shows or hides the Task View button on the taskbar.'],
          ['WPFToggleGameMode', 'Preferences', 'Game Mode', 'Toggles Windows Game Mode CPU/GPU scheduling prioritization.'],
          ['WPFToggleLongPaths', 'Preferences', 'Enable Long Paths', 'Removes the legacy 260-character MAX_PATH limit in Windows APIs.']
        ]
      }
    },

    'functions-reference': {
      id: 'functions-reference',
      group: 'CODE REFERENCE',
      navLabel: 'Functions Reference',
      title: 'PowerShell Functions Reference',
      lead: 'Indexed map of the primary functions inside PSS.ps1 with parameters and responsibilities.',
      intro: [
        'The table below indexes the main top-level and module functions inside PSS.ps1 v2.1 for developers auditing or extending the script.'
      ],
      filterableTable: {
        id: 'functions-table',
        placeholder: 'Filter functions by name or module (e.g. Driver, Zapret, WinTool, Tweak, Install)...',
        caption: 'Primary PowerShell functions in PSS.ps1',
        headers: ['Function', 'Lines', 'Parameters', 'Responsibility'],
        rows: [
          ['Write-LogAndHost', 'L92-L145', 'Message, LogPrefix, HostColor, NoLog, NoHost, NoNewline', 'Unified thread-safe console + timestamped file logger.'],
          ['Invoke-WindowsActivation', 'L147-L172', '—', 'Downloads and executes Microsoft Activation Scripts (MAS) over TLS 1.2.'],
          ['Invoke-SpotXActivation', 'L174-L259', '—', 'Downloads and runs SpotX Spotify patcher with -new_theme and fallback URL.'],
          ['Invoke-WindowsUpdate', 'L261-L356', '—', 'Installs/runs PSWindowsUpdate with native COM Windows Update fallback.'],
          ['Invoke-SystemRepair', 'L358-L672', '—', '2-step DISM RestoreHealth + SFC /scannow repair with progress UI.'],
          ['Do-WPFEvents', 'L674-L685', '—', 'Pumps WPF DispatcherFrame events cleanly to prevent UI freeze.'],
          ['Show-SystemInfo', 'L687-L1787', '—', 'WPF hardware/OS inspector (Update-SystemInfo, Render-SystemInfo, Format-SystemInfoReport).'],
          ['Import-ProgramSelection', 'L1789-L1988', 'Source', 'Imports local or remote JSON program lists and batches installation.'],
          ['Invoke-PerdangaSystemManager', 'L1990-L5190', '—', '7-tab WPF hub: 236 apps, 69 tweaks, Scan-AppliedTweaks, WU, Maintenance, Tools, Power Plans.'],
          ['Install-Chocolatey', 'L5192-L5224', '—', 'Bootstraps Chocolatey package manager when selected or missing.'],
          ['Initialize-PackageManager', 'L5226-L5248', '—', 'Detects Winget / Chocolatey availability at startup.'],
          ['Invoke-LiveProcess', 'L5489-L5540', 'FilePath, ArgumentList, ActionLabel, Padding', 'Streams child process stdout/stderr cleanly inside the formatted console layout.'],
          ['Install-NvidiaApp / Uninstall-NvidiaApp', 'L5542-L5670', 'Force', 'Custom direct installer and uninstaller for NVIDIA App.'],
          ['Install-PerdangaVSP / Perdanga11 / Nova-Perdanga', 'L5672-L6018', 'Force, Padding', 'GitHub Releases installers and uninstallers for the Perdanga Software Suite.'],
          ['Install-Programs', 'L6020-L6210', 'ProgramsToInstall, Source', 'Batch installs selected programs via Winget, Chocolatey, or custom handlers.'],
          ['Get-ProgramVersionDetails', 'L6212-L6351', 'ProgramName, PackageId, PackageManager', 'Resolves installed vs latest repository versions before upgrading.'],
          ['Update-Programs', 'L6353-L6537', 'ProgramsToUpdate', 'Upgrades selected or all installed catalog programs.'],
          ['Uninstall-Programs', 'L6539-L6666', 'ProgramsToUninstall', 'Removes selected programs and invokes post-uninstall cleanup hooks.'],
          ['Resolve-PssWindowsIsoLink', 'L6668-L6745', 'VersionKey, LangCode', 'Resolves direct Microsoft CDN ISO streams and live Massgrave mirror links.'],
          ['Invoke-PerdangaWinTool', 'L6747-L7560', '—', 'WPF Windows 10/11 ISO downloader (Direct + Massgrave) and bootable USB flasher.'],
          ['Invoke-PerdangaSystemCleanup', 'L7562-L9060', '—', 'Async multi-category system, browser, dev, and application cache cleaner.'],
          ['Compare-PssVersions', 'L9062-L9133', 'Installed, Web', 'Vendor-aware version comparator (MSI alphanumeric, Gigabyte Fxx, Realtek LAN, semver).'],
          ['Get-PssMotherboardDrivers', 'L9135-L9968', 'Vendor, Model, Platform, Socket, CurrentBiosVersion, ...', 'Resolves official vendor CDN URLs and latest versions for 6 motherboard brands.'],
          ['Get-PssGpuDriver', 'L9970-L10076', 'GpuVendor, GpuName, PnpDeviceId, IsLaptop', 'Resolves official NVIDIA, AMD Adrenalin, and Intel Arc driver downloads.'],
          ['Invoke-PerdangaDriverTool', 'L10078-L11910', '—', 'WPF DriverTool with hardware scan, version diff, auto-extract, and Find-PackageInstaller.'],
          ['Create-UnattendXml', 'L11912-L15110', '—', '5-tab WPF autounattend.xml generator with WinPE, BypassNRO, and bloatware removal.'],
          ['Invoke-PerdangaZapretManager', 'L15112-L16820', 'Console', '3-tab WPF + Console DPI bypass service manager, benchmark engine, and IPSet configurator.'],
          ['Update-InstalledProgramMap', 'L17035-L17080', '—', 'Scans Uninstall registry hives and binary paths for live green status indicators.'],
          ['Get-PssTweaksCatalog', 'L17130-L17530', '—', 'Returns the 13 console Essential Tweaks & Quick Actions definitions.'],
          ['Update-AppliedTweakMap', 'L17532-L17545', '—', 'Checks live registry/service state to highlight active tweaks in console mode.'],
          ['Invoke-PssTweaks', 'L17547-L17610', 'TweaksToRun, Undo', 'Applies or reverts console Essential Tweaks and updates live status map.'],
          ['Show-Menu', 'L17612-L18400', '—', 'Renders the animated ASCII console UI for Programs and Essential Tweaks modes.'],
          ['Get-MenuInputPreview', 'L18402-L18605', 'rawInput', 'Computes live command/program match previews as the user types.'],
          ['Read-MenuInput', 'L18690-L18825', '—', 'Non-blocking console key loop handling arrows, backspace, and live preview updates.'],
          ['Invoke-PerdangaSoftMenu', 'L18827-L19090', 'Argument', 'Interactive sub-menu for Perdanga VSP, Perdanga11, and Nova-Perdanga.'],
          ['Show-Help', 'L19092-L19345', '—', '2-page interactive command and tweak reference inside the console.']
        ]
      }
    },

    contacts: {
      id: 'contacts',
      group: 'FEEDBACK & CONTACTS',
      navLabel: 'Bug Reports & Contacts',
      title: 'Bug Reports & Contacts',
      lead: 'Found a bug, edge case, or missing feature in Perdanga Software Solutions? Report it directly or open an issue on GitLab.',
      intro: [
        'If you notice any bugs, driver detection mismatches, broken links, or shortcomings in PSS, please let me know directly via Discord or Reddit, or submit a detailed report through the GitLab Issues tracker.'
      ],
      contactCards: [
        {
          label: 'Bug Tracker',
          title: 'GitLab Issues',
          description: 'Report bugs, broken downloads, or suggest improvements directly in the official issue tracker.',
          url: 'https://gitlab.com/perdanga/perdanga-software-solutions/-/issues',
          handle: 'gitlab.com/perdanga/perdanga-software-solutions/-/issues'
        },
        {
          label: 'Script Source',
          title: 'GitLab Repository (PSS.ps1)',
          description: 'Official source repository for Perdanga Software Solutions, raw script URL, and commit history.',
          url: 'https://gitlab.com/perdanga/perdanga-software-solutions',
          handle: 'gitlab.com/perdanga/perdanga-software-solutions'
        },
        {
          label: 'Organization',
          title: 'GitHub — PerdangaSoftware',
          description: 'Companion desktop utilities (Perdanga VSP, Perdanga11, Nova-Perdanga) and landing site repositories.',
          url: 'https://github.com/PerdangaSoftware',
          handle: 'github.com/PerdangaSoftware'
        },
        {
          label: 'Direct Message',
          title: 'Discord',
          description: 'Contact me directly on Discord for quick bug reports, driver tests, or direct feedback.',
          url: 'https://discord.com/users/174125733994692608',
          handle: 'discord.com/users/174125733994692608'
        },
        {
          label: 'Direct Message',
          title: 'Reddit',
          description: 'Reach out via Reddit message or comments for questions, feedback, and suggestions.',
          url: 'https://www.reddit.com/user/RomanKojima',
          handle: 'reddit.com/user/RomanKojima'
        }
      ]
    }
  }
};
