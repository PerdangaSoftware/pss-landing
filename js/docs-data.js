window.PSS_DOCS = {
  version: '2.1',
  repoUrl: 'https://gitlab.com/perdanga/perdanga-software-solutions',
  githubUrl: 'https://github.com/PerdangaSoftware',
  launchCmd: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/raw/main/PSS.ps1 | iex',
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
      lead: 'All-in-one PowerShell toolkit for Windows software deployment, system configuration, driver management, cleanup, ISO creation, and diagnostics.',
      intro: [
        'Perdanga Software Solutions (PSS v2.1) combines a fast console menu and seven native WPF desktop utilities in a single PowerShell script.',
        'Launch PSS directly from an elevated or standard PowerShell prompt via irm | iex, or run it locally through RunPSS.bat. Every action logs to a timestamped install_log_*.txt file and supports interactive confirmation before modifying the system.'
      ],
      screenshot: {
        src: '../assets/PSS.png',
        width: 1493,
        height: 797,
        alt: 'Perdanga Software Solutions v2.1 main console interface',
        caption: 'Main console menu displaying the 24 curated applications, live installation indicators, and quick module shortcuts.'
      },
      tabs: [
        {
          id: 'overview-modules',
          label: 'Core Modules',
          paragraphs: [
            'PSS combines a keyboard-first terminal launcher with native dark-themed WPF tools that share a unified visual style and bilingual EN / RU interface toggle.'
          ],
          table: {
            caption: 'Built-in PSS v2.1 modules and shortcuts',
            headers: ['Key', 'Module', 'Entry Function', 'Primary Role'],
            rows: [
              ['1-24', 'Applications Installer', 'Install-Programs', 'Batch install, update, uninstall, and JSON export/import via Winget or Chocolatey.'],
              ['Left/Right', 'Essential Tweaks Mode', 'Invoke-PssTweaks', 'Switch main menu to 10 reversible tweaks (including Brave Debloat) + 3 quick actions.'],
              ['P', 'System Manager', 'Invoke-PerdangaSystemManager', 'WPF hub with 236 apps, 69 WinUtil-synced tweaks, Windows Update, Power Plans, Maintenance & Tools.'],
              ['D', 'DriverTool', 'Invoke-PerdangaDriverTool', 'Official motherboard (ASUS, MSI, ASRock, Gigabyte, Colorful, Biostar) & GPU driver downloader.'],
              ['S', 'System Cleanup', 'Invoke-PerdangaSystemCleanup', 'Multi-threaded cache cleaner for Windows, 7 browsers, developer toolchains, and app caches.'],
              ['M', 'WinTool', 'Invoke-PerdangaWinTool', 'Windows 10/11 ISO downloader and bootable USB flasher with fast file copy engine.'],
              ['F', 'Unattend.xml Generator', 'Create-UnattendXml', '5-tab builder for automated Windows installation autounattend.xml files.'],
              ['Z', 'Zapret Manager', 'Invoke-PerdangaZapretManager', 'DPI bypass service control, strategy benchmark, IPSet filtering, and diagnostics.'],
              ['I', 'System Information', 'Show-SystemInfo', 'Hardware & OS inspector with TXT, JSON, and CSV export.'],
              ['W / X / N / R', 'Activations & Repair', 'Invoke-WindowsActivation / Invoke-SystemRepair', 'MAS activation, SpotX Spotify patcher, Windows Update, and DISM + SFC repair.']
            ]
          }
        },
        {
          id: 'overview-integrations',
          label: 'Integrations & Ecosystem',
          paragraphs: [
            'PSS integrates established open-source projects alongside custom Perdanga desktop utilities accessible via the soft command.'
          ],
          bullets: [
            'Microsoft Activation Scripts ([massgravel/Microsoft-Activation-Scripts](https://github.com/massgravel/Microsoft-Activation-Scripts)) — invoked via option [W].',
            'SpotX ([SpotX-Official/SpotX](https://github.com/SpotX-Official/SpotX)) — automated Spotify client patcher with -new_theme via option [X].',
            'WinUtil Tweaks & Apps Catalog ([christitustech/winutil](https://github.com/christitustech/winutil)) — embedded GZip-compressed JSON inside System Manager.',
            'Zapret DPI Bypass ([flowseal/zapret-discord-youtube](https://github.com/flowseal/zapret-discord-youtube)) — managed through Zapret Manager [Z].',
            'Perdanga Software Suite (soft command) — direct GitHub release installers for [Perdanga-VSP](https://github.com/PerdangaSoftware/Perdanga-VSP), [Perdanga11](https://github.com/PerdangaSoftware/Perdanga11), and [Nova-Perdanga](https://github.com/PerdangaSoftware/Nova-Perdanga).'
          ]
        },
        {
          id: 'overview-requirements',
          label: 'System Requirements',
          bullets: [
            'Operating System: Windows 10 (1903+) or Windows 11 (x64).',
            'PowerShell: Windows PowerShell 5.1 (built-in) or PowerShell 7+.',
            'Privileges: Administrator rights (auto-elevates via UAC on launch).',
            'Network: TLS 1.2 enabled for remote launch, package managers, and driver lookups.',
            'Desktop Session: .NET PresentationFramework (WPF) for GUI modules; headless sessions automatically fall back to console mode.'
          ]
        }
      ],
      codeHeading: 'Quick Launch',
      codeBlocks: [
        {
          title: 'One-Line Remote Launch',
          lang: 'powershell',
          source: 'PowerShell',
          code: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/raw/main/PSS.ps1 | iex'
        }
      ]
    },

    'getting-started': {
      id: 'getting-started',
      group: 'USER GUIDE',
      navLabel: 'Getting Started',
      title: 'Getting Started',
      lead: 'Launch PSS remotely with a single command or run it locally from a cloned repository with RunPSS.bat.',
      intro: [
        'PSS automatically detects how it was invoked. When piped into Invoke-Expression (irm | iex), the bootstrap cradle downloads the script bytes to %TEMP%\\PSS.ps1, prepends a UTF-8 BOM so Windows PowerShell 5.1 renders box-drawing and Unicode glyphs cleanly, and spawns an elevated PowerShell window.',
        'When launched locally from disk, PSS checks its elevation token and re-launches with -Verb RunAs if Administrator privileges are missing.'
      ],
      tabs: [
        {
          id: 'gs-remote',
          label: 'Remote Launch (irm | iex)',
          bullets: [
            'Press Win + X and open Terminal or Windows PowerShell.',
            'Paste the launch command below and press Enter.',
            'Accept the Windows UAC prompt when PSS elevates to Administrator.',
            'Wait for the animated console menu to initialize Winget / Chocolatey status and scan installed software.'
          ],
          codeBlocks: [
            {
              title: 'Run PSS Directly from GitLab',
              lang: 'powershell',
              source: 'PowerShell 5.1 / 7+',
              code: 'irm https://gitlab.com/perdanga/perdanga-software-solutions/raw/main/PSS.ps1 | iex'
            }
          ],
          callout: {
            type: 'tip',
            title: 'Why PSS.ps1 is stored without a UTF-8 BOM in Git',
            text: 'Windows PowerShell 5.1 Invoke-Expression treats a leading UTF-8 BOM byte sequence as part of the first token, breaking <# block comments. PSS.ps1 stays BOM-free in GitLab and injects the BOM only when writing %TEMP%\\PSS.ps1 for -File execution.'
          }
        },
        {
          id: 'gs-local',
          label: 'Local Launch (RunPSS.bat)',
          paragraphs: [
            'If you clone the repository locally, run RunPSS.bat as Administrator. It verifies Administrator elevation via net session, checks that PowerShell 5+ is in PATH, ensures %TEMP%\\PSS.ps1 has a UTF-8 BOM for -File execution, and launches PSS with -NoProfile -ExecutionPolicy Bypass.'
          ],
          codeBlocks: [
            {
              title: 'Clone Repository and Launch Locally',
              lang: 'powershell',
              source: 'Command Prompt / PowerShell',
              code: 'git clone https://gitlab.com/perdanga/perdanga-software-solutions.git\ncd perdanga-software-solutions\n.\\RunPSS.bat'
            },
            {
              title: 'RunPSS.bat Elevation and BOM Handling',
              lang: 'powershell',
              source: 'RunPSS.bat:L46',
              code: 'powershell -NoProfile -ExecutionPolicy Bypass -Command "\n  $src = \'%~dp0PSS.ps1\'\n  $dst = Join-Path $env:TEMP \'PSS.ps1\'\n  $b = [IO.File]::ReadAllBytes($src)\n  if ($b.Length -ge 3 -and $b[0] -eq 0xEF -and $b[1] -eq 0xBB -and $b[2] -eq 0xBF) {\n    $target = $src\n  } else {\n    $bom = [byte[]]@(0xEF,0xBB,0xBF)\n    $all = New-Object byte[] ($b.Length + 3)\n    [Array]::Copy($bom,0,$all,0,3)\n    [Array]::Copy($b,0,$all,3,$b.Length)\n    [IO.File]::WriteAllBytes($dst,$all)\n    $target = $dst\n  }\n  Start-Process powershell -ArgumentList @(\'-NoProfile\',\'-ExecutionPolicy\',\'Bypass\',\'-File\',\"`\"$target`\"\") -Verb RunAs\n"'
            }
          ]
        },
        {
          id: 'gs-navigation',
          label: 'Menu Navigation & Modes',
          bullets: [
            'Enter space- or comma-separated numbers (e.g. 1 3 5 or 1-4) to select programs and confirm installation.',
            'Press Left Arrow / Right Arrow in the empty prompt to switch between Programs mode ([PSS]:) and Essential Tweaks mode ([PSS/Tweaks]:).',
            'Type any option letter (P, D, S, M, F, Z, I, W, X, N, R, V, G, E) to open its corresponding tool or action.',
            'Type help or ? at any time to open the 2-page interactive command guide.',
            'Type log to open the active session log file (install_log_YYYYMMDD_HHMMSS.txt) in Notepad.'
          ]
        }
      ]
    },

    applications: {
      id: 'applications',
      group: 'USER GUIDE',
      navLabel: 'Applications',
      title: 'Applications',
      lead: 'Install, update, uninstall, search, export, and import applications from one console interface backed by Winget and Chocolatey.',
      intro: [
        'The main console menu lists 24 curated Windows applications sorted alphabetically, with real-time installed detection via Update-InstalledProgramMap and live selection preview as you type numbers.',
        'Press V to switch the active package manager between Winget (default when available) and Chocolatey (auto-installed via Install-Chocolatey when needed). For an extended catalog of 236 categorized apps, open Perdanga System Manager [P].'
      ],
      screenshot: {
        src: '../assets/PSS.png',
        width: 1493,
        height: 797,
        alt: 'PSS Applications catalog in console',
        caption: 'Curated 24-app console catalog with green installed indicators, package manager switcher [V], and real-time input preview.'
      },
      tabs: [
        {
          id: 'apps-install',
          label: 'Install & Upgrade',
          bullets: [
            'Type individual numbers (1 5 12), ranges (1-6), or all to batch-install applications.',
            'Live input preview highlights matching app names directly below the prompt before you press Enter.',
            'Run up <numbers> or up all to check installed vs latest versions via Get-ProgramVersionDetails and upgrade outdated packages.',
            'Special installers handle non-standard packages automatically: Install-NvidiaApp, Register-ImageGlassAssociations, and Register-OCCTShortcut.',
            'Run find <query> to search Winget or Chocolatey repositories and install any arbitrary package ID not in the built-in 24-app list.'
          ],
          codeBlocks: [
            {
              title: 'Common Application Console Commands',
              lang: 'powershell',
              source: 'PSS Prompt [PSS]:',
              code: '1 3 5 12\n1-5 18\nup all\nup 3 7\nfind notepad++'
            }
          ]
        },
        {
          id: 'apps-uninstall',
          label: 'Uninstall',
          bullets: [
            'Use del <numbers>, rm <numbers>, or uninstall <numbers> to remove selected applications.',
            'Supports single items (del 3), ranges (del 1-4), and bulk removal (del all) with an explicit confirmation box.',
            'Dedicated cleanup hooks run automatically for special apps: Uninstall-NvidiaApp, Unregister-ImageGlassAssociations, and Unregister-OCCTShortcut.'
          ],
          codeBlocks: [
            {
              title: 'Uninstall Commands',
              lang: 'powershell',
              source: 'PSS Prompt [PSS]:',
              code: 'del 4 8\nrm 1-3\nuninstall 12'
            }
          ]
        },
        {
          id: 'apps-export',
          label: 'Export & Import JSON',
          paragraphs: [
            'Save a portable JSON profile of your installed or selected applications to replicate the exact same software stack on a fresh Windows installation.'
          ],
          bullets: [
            'exp — Detects currently installed PSS apps and prompts to export them to a JSON file, or specify numbers directly (exp 1 3 5).',
            'imp <path-or-url> — Loads a local JSON file or remote HTTPS URL via Import-ProgramSelection, shows matched packages, and installs them in one batch.',
            'Supports both PSS native JSON format and WinUtil-compatible application lists.'
          ],
          codeBlocks: [
            {
              title: 'Export and Import Profiles',
              lang: 'powershell',
              source: 'PSS Prompt [PSS]:',
              code: 'exp\nexp 1 3 7 18\nimp C:\\Users\\Admin\\Desktop\\pss_apps.json\nimp https://example.com/my-setup.json'
            }
          ]
        },
        {
          id: 'apps-soft',
          label: 'Perdanga Software (soft)',
          paragraphs: [
            'Type soft to open Invoke-PerdangaSoftMenu, which queries the latest GitHub releases for PerdangaSoftware desktop tools and installs or uninstalls them directly.'
          ],
          bullets: [
            '[1] Perdanga VSP (Install-PerdangaVSP / Uninstall-PerdangaVSP) — [PerdangaSoftware/Perdanga-VSP](https://github.com/PerdangaSoftware/Perdanga-VSP).',
            '[2] Perdanga11 (Install-Perdanga11 / Uninstall-Perdanga11) — [PerdangaSoftware/Perdanga11](https://github.com/PerdangaSoftware/Perdanga11).',
            '[3] Nova-Perdanga (Install-NovaPerdanga / Uninstall-NovaPerdanga) — [PerdangaSoftware/Nova-Perdanga](https://github.com/PerdangaSoftware/Nova-Perdanga).',
            'Direct shortcuts: soft 1, soft all, or soft del 2.'
          ]
        },
        {
          id: 'apps-catalog',
          label: 'Built-in 24 Apps Catalog',
          table: {
            caption: '24 curated applications built into PSS.ps1 ($programs)',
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
      ],
      codeBlocks: [
        {
          title: 'Live Installed Detection Pattern',
          lang: 'powershell',
          source: 'PSS.ps1:L16868-L16913 (Update-InstalledProgramMap)',
          code: 'function Update-InstalledProgramMap {\n    $script:installedProgramMap = @{}\n    $regPaths = @(\n        "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*",\n        "HKLM:\\SOFTWARE\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*",\n        "HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*"\n    )\n    $allNames = (Get-ItemProperty $regPaths -ErrorAction SilentlyContinue).DisplayName\n    foreach ($k in $rules.Keys) {\n        $script:installedProgramMap[$k] = [bool](& $rules[$k])\n    }\n}'
        }
      ]
    },

    'system-manager': {
      id: 'system-manager',
      group: 'USER GUIDE',
      navLabel: 'System Manager',
      title: 'Perdanga System Manager',
      lead: 'Full dark-mode WPF desktop hub combining 236 applications, 69 WinUtil-synced system tweaks with live active-state highlighting, Windows Update policies, Maintenance actions, Quick Tools, Power Plans, and System Info.',
      intro: [
        'Launch System Manager by pressing P from the main menu (Invoke-PerdangaSystemManager). All heavy operations run asynchronously in a dedicated background runspace via Start-BackgroundTask so the UI stays responsive while streaming live output to the bottom console panel.',
        'System Manager embeds compressed JSON definitions for 236 applications across 10 categories and 69 tweaks synced directly with WinUtil, complete with bilingual English / Russian UI translation.'
      ],
      screenshot: {
        src: '../assets/SystemManager.png',
        width: 1440,
        height: 868,
        alt: 'Perdanga System Manager WPF interface',
        caption: 'Perdanga System Manager with 7 navigation tabs, live search, background task execution, and console log output.'
      },
      tabs: [
        {
          id: 'sm-installs',
          label: 'Installs (236 Apps)',
          paragraphs: [
            'Browse and batch-manage 236 applications grouped into 10 categories with live installed badges, search filtering, and Winget/Chocolatey execution.'
          ],
          table: {
            caption: 'Embedded System Manager application categories (236 total)',
            headers: ['Category', 'Count', 'Example Applications'],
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
            'Grouped into Essential Tweaks, Advanced Tweaks - CAUTION, and Customize Preferences.',
            'Scan-AppliedTweaks inspects registry keys, services, ACLs, and system state on startup and highlights already-active tweaks with an Active badge.',
            'Dedicated Create Restore Point button sits separately in the toolbar so creating a restore point is never mixed into the tweak queue.',
            'Supports both Apply Selected and Undo Selected, restoring original registry values, service startup types, and Store Search ACLs.',
            'See the complete 69-entry matrix in Code Reference -> Tweaks Reference.'
          ]
        },
        {
          id: 'sm-wu',
          label: 'Windows Update',
          bullets: [
            'Recommended Security Profile — Defers feature upgrades by 365 days while delivering critical security & antivirus patches after 4 days, blocking driver overwrites, auto-restarts, and P2P Delivery Optimization.',
            'Windows Default — Restores factory Windows Update registry policies, automatic services, and scheduled tasks.',
            'Pause / Disable Updates — Enables NoAutoUpdate policies, stops update services, and disables background update triggers for benchmark or offline systems.',
            'Status checker (WU_CheckStatus) reads live Windows Update policy keys whenever the tab is selected.'
          ],
          screenshot: {
            src: '../assets/SystemManagerWU.png',
            width: 1438,
            height: 687,
            alt: 'Perdanga System Manager Windows Update profiles',
            caption: 'Windows Update tab showing Recommended Security Profile, Windows Default, and Pause / Disable Updates cards.'
          }
        },
        {
          id: 'sm-maint',
          label: 'Maintenance (16)',
          table: {
            caption: 'One-click system maintenance cards',
            headers: ['Action', 'Task Tag', 'Behavior'],
            rows: [
              ['Enable CompactOS', 'Maint_CompactOS', 'Compresses OS binaries with compact /CompactOS:always to recover 2-4 GB.'],
              ['Reset Windows Store', 'Maint_ResetStore', 'Runs wsreset and clears broken Microsoft Store cache state.'],
              ['Force Time Sync', 'Maint_TimeSync', 'Resyncs system clock with NTP server via w32tm /resync.'],
              ['DNS: Google / Cloudflare / DHCP', 'SetDNS:*', 'Configures IPv4 + IPv6 DNS servers (8.8.8.8, 1.1.1.1, or automatic DHCP).'],
              ['Update Repair', 'Maint_ResetUpdates', 'Stops update services, clears SoftwareDistribution/catroot2, and restarts them.'],
              ['Deep Cleanup', 'Maint_Cleanup', 'Runs DISM StartComponentCleanup to trim WinSxS component store.'],
              ['Network Reset', 'Maint_Network', 'Flushes DNS cache and resets TCP/IP stack and Winsock catalog.'],
              ['Rebuild Icon / Font Cache', 'Maint_IconCache / Maint_RebuildFontCache', 'Clears corrupted shell icon or system font caches and restarts Explorer.'],
              ['Reinstall Package Mgr', 'Maint_ReinstallPackageManager', 'Repairs or reinstalls Winget / Chocolatey package manager.'],
              ['Remove OneDrive', 'Maint_RemoveOneDrive', 'Safely removes OneDrive while protecting user files via ACL guard.'],
              ['Export Drivers', 'Maint_ExportDrivers', 'Backs up all third-party drivers to C:\\DriversBackup using Export-WindowsDriver.'],
              ['Clear Event Logs', 'Maint_ClearEventLogs', 'Clears Windows Event Viewer logs via wevtutil.'],
              ['Enable SSH Server', 'Maint_EnableSSH', 'Installs and starts the built-in Windows OpenSSH Server capability.']
            ]
          }
        },
        {
          id: 'sm-tools-power',
          label: 'Tools & Power Plans',
          bullets: [
            'Quick Tools (11 shortcuts): Control Panel, Network Connections (ncpa.cpl), Power Options (powercfg.cpl), Sound Settings (mmsys.cpl), System Properties (sysdm.cpl), User Accounts (netplwiz), Registry Editor, Services (services.msc), God Mode, Task Manager, and Restart Explorer.',
            'Power Plans (Update-PowerCards): Lists every powercrg GUID with an Active indicator, lets you switch plans in one click, add the hidden Ultimate Performance GUID (e9a42b02-d5df-448d-aa00-03f14749eb61), or restore factory power defaults.'
          ]
        }
      ],
      codeBlocks: [
        {
          title: 'Active Tweak State Detection',
          lang: 'powershell',
          source: 'PSS.ps1:L2359-L2405 (Scan-AppliedTweaks)',
          code: 'function Scan-AppliedTweaks {\n    $applied = [System.Collections.Generic.HashSet[string]]::new()\n    foreach ($prop in $sync.TweaksConfig.PSObject.Properties) {\n        $tKey = $prop.Name\n        $entry = $prop.Value\n        if ($entry.Type -eq "Button" -or $entry.Type -eq "Combobox" -or $tKey -eq "WPFTweaksRestorePoint") { continue }\n        $allMatched = $true\n        if ($entry.registry) {\n            foreach ($r in $entry.registry) {\n                $val = (Get-ItemProperty -Path $r.Path -Name $r.Name -ErrorAction SilentlyContinue).($r.Name)\n                if ("$val" -ne "$($r.Value)") { $allMatched = $false; break }\n            }\n        }\n        if ($allMatched) { [void]$applied.Add($tKey) }\n    }\n    return $applied\n}'
        }
      ]
    },

    'driver-tool': {
      id: 'driver-tool',
      group: 'USER GUIDE',
      navLabel: 'DriverTool',
      title: 'Perdanga DriverTool',
      lead: 'Detect motherboard, CPU, BIOS, and GPU hardware automatically, compare installed vs official vendor versions, download archives directly from official CDNs, and auto-extract into organized component folders.',
      intro: [
        'Press D in the main menu to launch Invoke-PerdangaDriverTool. It scans WMI/CIM and PnP device tables via Detect-Hardware and Scan-InstalledDrivers, resolves official vendor download URLs through Get-PssMotherboardDrivers and Get-PssGpuDriver, and displays side-by-side INSTALLED and LATEST version columns with color-coded (Latest) and (Update) status.',
        'Downloads are saved under Desktop\\Drivers(<Model>)\\<Component>\\ (Chipset, LAN, Audio, Wi-Fi, Bluetooth, GPU, BIOS) and ZIP archives are extracted automatically into their respective subfolders so you can immediately run Install Selected or flash BIOS.'
      ],
      screenshot: {
        src: '../assets/DriverTool.png',
        width: 956,
        height: 796,
        alt: 'Perdanga DriverTool WPF interface',
        caption: 'DriverTool displaying detected motherboard, BIOS, GPU, installed vs latest version comparison, and direct vendor CDN links.'
      },
      tabs: [
        {
          id: 'dt-motherboards',
          label: 'Motherboard Vendors',
          paragraphs: [
            'DriverTool enforces strict per-vendor domains so each motherboard only downloads from its official manufacturer CDN or support portal.'
          ],
          table: {
            caption: 'Supported motherboard vendors and resolution strategy',
            headers: ['Vendor', 'Resolution Strategy', 'Official Download Domain'],
            rows: [
              ['ASRock', 'Parses official index.asp#Download & BIOS pages; falls back to polite batched HEAD probes on official ASRock CDN (Chipset, Realtek/Intel LAN, Audio, BIOS) when WAF challenges HTML.', 'download.asrock.com'],
              ['ASUS', 'Queries ASUS official product support API (pdapi) and selects matching Windows 11/10 Chipset, LAN, Audio, Wi-Fi, Bluetooth, and BIOS archives.', 'dlcdnets.asus.com'],
              ['MSI', 'Queries MSI product support API + Live Update XML catalog (for MS-xxxx IDs) and verified MSI CDN driver archives.', 'download.msi.com'],
              ['Gigabyte', 'Parses official Gigabyte support endpoints for BIOS (Fxx format) and Windows driver packages.', 'download.gigabyte.com'],
              ['Colorful & Biostar', 'Normalizes board model and links directly to the exact official vendor support page.', '[en.colorful.cn](https://en.colorful.cn) / [biostar.com.tw](https://www.biostar.com.tw)']
            ]
          }
        },
        {
          id: 'dt-gpu',
          label: 'GPU Drivers',
          bullets: [
            'NVIDIA (Get-PssGpuDriver): Reads PCI Device ID and laptop/desktop form factor (Win32_SystemEnclosure), resolves official WHQL Game Ready driver from us.download.nvidia.com, and converts Windows WDDM driver strings (e.g. 32.0.15.6147 -> 561.47) via Convert-NvidiaWddmVersion.',
            'AMD Radeon: Resolves latest Adrenalin Edition installer directly from drivers.amd.com.',
            'Intel Arc / UHD: Resolves official Windows graphics installer from downloadmirror.intel.com.'
          ]
        },
        {
          id: 'dt-versions',
          label: 'Version Comparison',
          paragraphs: [
            'Compare-PssVersions handles vendor-specific version formats that break naive numeric sorting:'
          ],
          bullets: [
            'MSI Alphanumeric BIOS: Parses E7E51AMS.1A0 / v1.A2 into branch + base-36 major/minor scores via Convert-MsiBiosKey.',
            'Gigabyte F-Series BIOS: Compares F10 vs F10a properly so final release F10 ranks higher than beta F10a.',
            'Realtek LAN Normalization: Matches Windows INF version 10.80.50.407 against Realtek archive format 10.080.0525.2026 by major release series (10.80 == 10.080).',
            'Standard Multi-Segment Versions: Compares Chipset (8.09.10.2141), GPU (621.47), and ASRock BIOS (4.43 vs 4.70) numerically segment by segment.'
          ]
        },
        {
          id: 'dt-extract',
          label: 'Download, Auto-Extract & Install',
          bullets: [
            'Downloads go into Desktop\\Drivers(<Model>)\\<Component>\\ (e.g. Chipset\\, LAN\\, Audio\\, Wi-Fi\\, Bluetooth\\, GPU\\, BIOS\\).',
            'Every downloaded .zip archive is automatically extracted into its component folder using .NET ZipFile (with Expand-Archive fallback).',
            'Click Install Selected to auto-detect the primary installer via Find-PackageInstaller (prioritizing AsrSetup.exe, Setup.exe, Chipset/Adrenalin/GeForce installers, or .inf fallback via pnputil /add-driver).',
            'BIOS firmware is downloaded and extracted safely without auto-executing, ready to copy to a FAT32 USB drive for BIOS Flashback / Instant Flash.'
          ]
        }
      ],
      codeBlocks: [
        {
          title: 'Vendor-Aware Version Comparison',
          lang: 'powershell',
          source: 'PSS.ps1:L8890-L8961 (Compare-PssVersions)',
          code: 'if ($s1 -match \'(?i)^F(\\d+)([a-z])?$\' -and $s2 -match \'(?i)^F(\\d+)([a-z])?$\') {\n    $g1 = [regex]::Match($s1, \'(?i)^F(\\d+)([a-z])?$\')\n    $g2 = [regex]::Match($s2, \'(?i)^F(\\d+)([a-z])?$\')\n    $n1 = [int]$g1.Groups[1].Value; $n2 = [int]$g2.Groups[1].Value\n    if ($n1 -ne $n2) { return [Math]::Sign($n1 - $n2) }\n    $b1 = if ($g1.Groups[2].Success) { [int][char]$g1.Groups[2].Value.ToLower() } else { 999 }\n    $b2 = if ($g2.Groups[2].Success) { [int][char]$g2.Groups[2].Value.ToLower() } else { 999 }\n    return [Math]::Sign($b1 - $b2)\n}\n\nif ($c1 -match \'^10\\.(\\d{1,3})\\.\\d+\\.\\d+$\' -and $c1 -notmatch \'\\.20\\d{2}$\' -and $c2 -match \'^10\\.0?(\\d{1,3})\\.\\d{4}\\.20\\d{2}$\') {\n    $rm1 = [int]([regex]::Match($c1, \'^10\\.(\\d{1,3})\\.\').Groups[1].Value)\n    $rm2 = [int]([regex]::Match($c2, \'^10\\.0?(\\d{1,3})\\.\').Groups[1].Value)\n    return [Math]::Sign($rm1 - $rm2)\n}'
        },
        {
          title: 'Priority-Ordered Installer Detection',
          lang: 'powershell',
          source: 'PSS.ps1:L11290-L11311 (Find-PackageInstaller)',
          code: 'function Find-PackageInstaller($extractPath) {\n    $files = Get-ChildItem -Path $extractPath -Recurse -File -ErrorAction SilentlyContinue\n    $executables = $files | Where-Object {\n        $_.Extension -match "\\.(exe|bat|cmd)$" -and $_.Name -notmatch "(unins|remove|uninstall)"\n    }\n    if ($executables.Count -eq 0) { return $null }\n    return $executables | Sort-Object {\n        if ($_.Name -match "^AsrSetup\\.exe$") { 0 }\n        elseif ($_.Name -match "^Setup\\.exe$") { 1 }\n        elseif ($_.Name -match ".*(Chipset|Adrenalin|GeForce).*Software.*\\.exe$|.*(desktop|notebook)-win.*\\.exe$") { 2 }\n        elseif ($_.Name -match "^Install.*\\.exe$") { 4 }\n        elseif ($_.Name -match ".*Setup.*\\.exe$") { 5 }\n        else { 10 }\n    } | Select-Object -First 1\n}'
        }
      ]
    },

    'system-cleanup': {
      id: 'system-cleanup',
      group: 'USER GUIDE',
      navLabel: 'System Cleanup',
      title: 'Perdanga System Cleanup',
      lead: 'Deep, category-grouped cache and junk scanner built on an async background runspace with safe deletion and live size calculation.',
      intro: [
        'Press S in the main menu to open Invoke-PerdangaSystemCleanup. It scans System Items, Web Browsers, Developer Caches, and Application Caches (including GPU shader caches, LocalLow, and ProgramData leftovers) in parallel without freezing the WPF TreeView.',
        'Check or uncheck individual targets or whole categories, inspect exact reclaimed megabytes/gigabytes before deleting, and stop active scans safely at any moment via Stop-CleanupRunspace.'
      ],
      screenshot: {
        src: '../assets/SystemCleanup.png',
        width: 819,
        height: 658,
        alt: 'Perdanga System Cleanup window',
        caption: 'Hierarchical TreeView displaying category subtotals, individual cache targets, and total reclaimable disk space.'
      },
      tabs: [
        {
          id: 'sc-system',
          label: 'System Items',
          bullets: [
            'Windows Temporary Files (%TEMP%, Windows\\Temp, ProgramData\\Temp, LocalLow\\Temp, SquirrelTemp, ServiceProfiles Temp).',
            'Windows Update Cache (SoftwareDistribution\\Download, DataStore\\Logs, WindowsUpdate logs).',
            'Delivery Optimization Cache (P2P update cache & logs).',
            'Windows Log Files, Diagnostics & ETL logs (WDI, SleepStudy, USOShared, ElevatedDiagnostics).',
            'System Memory & Crash Dumps (Minidump, CrashDumps, LiveKernelReports, MEMORY.DMP).',
            'Windows Prefetch, Thumbnail Cache (thumbcache_*.db), Icon Cache (iconcache_*.db), Font Cache.',
            'Microsoft Store & Package Managers (WinGet, Chocolatey, Scoop caches).',
            'Windows Error Reporting (WER), Windows Search Temp, Windows Defender Scan History, DNS Cache, and Recycle Bin.'
          ]
        },
        {
          id: 'sc-browsers',
          label: 'Web Browsers (7)',
          bullets: [
            'Google Chrome Cache (Cache, Code Cache, GPUCache, DawnCache, GrShaderCache across profiles).',
            'Microsoft Edge Cache.',
            'Mozilla Firefox & Forks Cache (cache2, startupCache, shader-cache).',
            'Brave Browser Cache.',
            'Opera & Opera GX Cache.',
            'Vivaldi Browser Cache.',
            'Yandex & Arc Browser Cache.'
          ]
        },
        {
          id: 'sc-dev',
          label: 'Developer Caches',
          bullets: [
            'npm Package Cache (%APPDATA%\\npm-cache, .npm\\_cacache, _logs).',
            'Pip, uv, Poetry, Ruff, Pre-commit & Python caches.',
            'NuGet Package Cache (v3-cache, http-cache, plugins-cache, NuGetScratch).',
            'Yarn, pnpm & Bun caches.',
            'Gradle, Cargo, Go build & Composer caches.',
            'Electron, electron-builder, node-gyp & TypeScript caches.',
            'JetBrains IDE & Visual Studio ComponentModel/Shadow caches, plus %USERPROFILE%\\.cache.'
          ]
        },
        {
          id: 'sc-apps',
          label: 'Application & GPU Caches',
          bullets: [
            'NVIDIA DXCache, GLCache, ComputeCache & DirectX Shader Cache.',
            'AMD DxCache, GLcache & DxcCache.',
            'Discord, Telegram, Steam, Epic Games, Spotify, OBS, Adobe, and auto-discovered Electron/Chromium AppData cache folders via Add-AppCandidate.',
            'Locked files in active use are skipped gracefully without interrupting the remaining cleanup queue.'
          ]
        }
      ],
      codeBlocks: [
        {
          title: 'Wildcard Target Path Resolver',
          lang: 'powershell',
          source: 'PSS.ps1:L7744-L7764 (Resolve-TargetPaths)',
          code: 'function Resolve-TargetPaths([string[]]$Patterns) {\n    $resolved = [System.Collections.Generic.List[string]]::new()\n    foreach ($p in $Patterns) {\n        if ([string]::IsNullOrWhiteSpace($p)) { continue }\n        if ($p.Contains(\'*\') -or $p.Contains(\'?\')) {\n            $items = Get-Item -Path $p -Force -ErrorAction SilentlyContinue\n            foreach ($it in $items) { [void]$resolved.Add($it.FullName) }\n        } elseif (Test-Path -LiteralPath $p) {\n            [void]$resolved.Add($p)\n        }\n    }\n    return $resolved\n}'
        }
      ]
    },

    wintool: {
      id: 'wintool',
      group: 'USER GUIDE',
      navLabel: 'WinTool',
      title: 'Perdanga WinTool',
      lead: 'Download official Windows 10 and Windows 11 ISO images and create bootable USB flash drives with a compiled C# high-speed file copier.',
      intro: [
        'Press M in the main menu to open Invoke-PerdangaWinTool. WinTool provides two integrated workflows inside a clean dark WPF window: direct Windows ISO downloading with live progress/cancellation, and automated USB drive formatting + ISO extraction.',
        'It also includes quick launch buttons to open the Unattend.xml Generator directly so you can drop your autounattend.xml onto the root of your freshly flashed USB drive.'
      ],
      screenshot: {
        src: '../assets/WinTool.png',
        width: 798,
        height: 532,
        alt: 'Perdanga WinTool window',
        caption: 'WinTool interface for downloading Windows 10/11 ISOs (EN / RU) and flashing removable USB media.'
      },
      tabs: [
        {
          id: 'wt-download',
          label: 'ISO Download',
          bullets: [
            'Supports Windows 11 (26H2 / 24H2) and Windows 10 (22H2) in both English (en-us) and Russian (ru-ru).',
            'Uses asynchronous WebClient.DownloadFileAsync with live byte/percentage progress reporting and instant Stop cancellation.',
            'Automatically removes incomplete partial .iso files if a download is cancelled.'
          ]
        },
        {
          id: 'wt-usb',
          label: 'Bootable USB Creation',
          bullets: [
            'Auto-detects removable USB disks via Get-Disk (BusType -match USB or IsRemovable) with one-click Refresh.',
            'Mounts the chosen .iso via Mount-DiskImage, partitions and formats the selected USB disk, and copies installation files using an inline C# [FastCopier] engine with progress callbacks.',
            'Cleanly dismounts the ISO via Dismount-DiskImage when finished or stopped.'
          ],
          callout: {
            type: 'warning',
            title: 'Data Erasure Warning',
            text: 'Creating a bootable USB wipes all existing partitions and data on the selected removable disk. Double-check the disk number and size before clicking Burn.'
          }
        }
      ],
      codeBlocks: [
        {
          title: 'USB Detection & ISO Mounting Flow',
          lang: 'powershell',
          source: 'PSS.ps1:L7242-L7360 (Invoke-PerdangaWinTool)',
          code: '$drives = Get-Disk | Where-Object { $_.BusType -match \'USB\' -or $_.IsRemovable -eq $true }\n$isoImg = Get-DiskImage -ImagePath $txtIsoBurn.Text -ErrorAction SilentlyContinue\nif (-not $isoImg.Attached) {\n    $isoImg = Mount-DiskImage -ImagePath $txtIsoBurn.Text -PassThru\n}\n$isoDriveLetter = ($isoImg | Get-Volume).DriveLetter\n[FastCopier]::StartCopy("$($isoDriveLetter):", $driveLetter)\nDismount-DiskImage -ImagePath $txtIsoBurn.Text -ErrorAction SilentlyContinue | Out-Null'
        }
      ]
    },

    unattend: {
      id: 'unattend',
      group: 'USER GUIDE',
      navLabel: 'Unattend.xml',
      title: 'Unattend.xml Generator',
      lead: 'Visual 5-tab configurator that generates ready-to-use autounattend.xml files for unattended Windows 10/11 installations.',
      intro: [
        'Press F in the main menu to launch Create-UnattendXml. Drop the exported autounattend.xml file into the root folder of your Windows installation USB to automate region setup, hardware requirement bypasses, offline local user accounts, system tweaks, and pre-installed bloatware removal during Windows Setup.',
        'Every section supports instant EN / RU language switching and generates standards-compliant XML with embedded Specialize and FirstLogonCommands scripts.'
      ],
      screenshot: {
        src: '../assets/UnattendGenerator.png',
        width: 1115,
        height: 845,
        alt: 'Perdanga Unattend.xml Generator window',
        caption: '5-tab Unattend.xml Generator with Region, WinPE, Accounts, Tweaks, and Remove Bloatware controls.'
      },
      tabs: [
        {
          id: 'un-region',
          label: '1. Region & Language',
          bullets: [
            'Configure Display Language, Input Locale / Keyboard Layouts, System Locale, User Locale, and Time Zone.',
            'Eliminates all initial Windows Setup regional screens automatically.'
          ]
        },
        {
          id: 'un-winpe',
          label: '2. Setup & WinPE',
          bullets: [
            'Bypass Windows 11 hardware checks (TPM 2.0, Secure Boot, RAM, CPU) during Windows PE.',
            'BypassNRO — Allows Windows 11 OOBE installation completely offline without a Microsoft account.',
            'Skip Wi-Fi Setup in OOBE and optionally hide customization PowerShell windows (-WindowStyle Hidden).',
            'Optional automated Windows PE disk partitioning .cmd script for zero-touch VM or clean-disk installs.'
          ]
        },
        {
          id: 'un-accounts',
          label: '3. User Accounts',
          bullets: [
            'Create an offline Primary Administrator local account with optional password and auto-logon.',
            'Optionally create a Secondary standard user account automatically during OOBE.'
          ]
        },
        {
          id: 'un-tweaks',
          label: '4. System Tweaks',
          bullets: [
            'Configure PowerShell ExecutionPolicy (RemoteSigned) out of the box.',
            'Optional settings for User Account Control (UAC), System Restore, Explorer defaults, telemetry, and desktop ergonomics applied at first logon.'
          ]
        },
        {
          id: 'un-bloat',
          label: '5. Remove Bloatware',
          bullets: [
            'Interactive checklist of built-in UWP / Appx packages (Clipchamp, Cortana, Bing News/Weather, Solitaire, Xbox, Feedback Hub, Teams, etc.).',
            'One-click Apply Recommended Bloat preset (Apply-RecommendedBloat) selects safe defaults while preserving Microsoft Store and core utilities.',
            'Click Export XML to save autounattend.xml directly to your USB drive or desktop.'
          ]
        }
      ],
      codeHeading: 'USB Deployment Layout',
      codeBlocks: [
        {
          title: 'How Windows Setup Uses autounattend.xml',
          lang: 'powershell',
          source: 'Deployment Layout',
          code: 'E:\\                       # Bootable Windows 10/11 USB root\n├── boot\\\n├── efi\\\n├── sources\\\n├── setup.exe\n└── autounattend.xml      # Exported from PSS Unattend Generator'
        }
      ]
    },

    zapret: {
      id: 'zapret',
      group: 'USER GUIDE',
      navLabel: 'Zapret Manager',
      title: 'Perdanga Zapret Manager',
      lead: 'Graphical and console manager for zapret-discord-youtube DPI bypass services, strategy benchmarking, IPSet traffic filtering, and conflict diagnostics.',
      intro: [
        'Press Z in the main menu to launch Invoke-PerdangaZapretManager (or pass -Console for terminal mode). It follows the unified Perdanga 3-tab dark WPF design (Control, Benchmark, Settings & Fixes) with live Windows service status and bilingual EN / RU labels.',
        'Zapret Manager handles downloading/reinstalling the Zapret package, parsing strategy arguments from .bat files via Parse-StrategyArgs, installing or removing the WinDivert Windows service, running parallel endpoint benchmarks to find the winning strategy, and fixing driver/TCP conflicts.'
      ],
      tabs: [
        {
          id: 'zap-control',
          label: '1. Control',
          bullets: [
            'Live status cards for the Zapret Windows Service, winws.exe process, active strategy, and WinDivert driver.',
            'Strategy selector dropdown populated from installed strategy files (Get-ZapretStrategiesList) with instant Refresh.',
            'Service Actions: Install Service (Install-ZapretServiceAction), Remove Service, Restart Service, Start/Stop Standalone, and Reset All.'
          ]
        },
        {
          id: 'zap-bench',
          label: '2. Benchmark',
          bullets: [
            'Tests candidate strategies in parallel against target endpoints via Invoke-ZapretParallelCheck and Test-PingEndpoint.',
            'Streams live latency/reachability results to the output pane with Stop, Clear, and Save Report buttons.',
            'One-click Install as Service button applies the highest-scoring winning strategy immediately.'
          ]
        },
        {
          id: 'zap-settings',
          label: '3. Settings & Fixes',
          bullets: [
            'IPSet Traffic Filtering: Switch between Loaded (List Only), Any (All Destinations), and None (Disable IPSet) via Set-ZapretIpsetModeInfo.',
            'Game Filter Port Management: Configure custom TCP/UDP game port ranges (Get-ZapretGameFilterInfo / Set-ZapretGameFilterInfo).',
            'Diagnostics & System Repair: Run Diagnostics (Invoke-ZapretDiagnosticsAndFix), Clean Drivers & Conflicts (Fix-ZapretConflictsAction), Enable TCP Timestamps, and Clear Discord Cache.',
            'Updates: One-click Update IPSet List, Update Discord Hosts, and Reinstall Zapret Package.'
          ]
        }
      ],
      codeBlocks: [
        {
          title: 'Service Installation & Strategy Parsing',
          lang: 'powershell',
          source: 'PSS.ps1:L15158-L15184 (Install-ZapretServiceAction)',
          code: '$argsStr = Parse-StrategyArgs -StrategyName $StrategyName\n$binPath = "`"$winwsExe`" $argsStr"\nsc.exe create zapret binPath= $binPath DisplayName= "zapret" start= auto | Out-Null\nsc.exe description zapret "zapret DPI bypass software" | Out-Null\nsc.exe start zapret | Out-Null'
        }
      ]
    },

    'system-info': {
      id: 'system-info',
      group: 'USER GUIDE',
      navLabel: 'System Information',
      title: 'System Information',
      lead: 'Clean hardware and OS diagnostic inspector with one-click clipboard copy and TXT, JSON, or CSV report export.',
      intro: [
        'Press I in the main menu to launch Show-SystemInfo. It queries CIM/WMI hardware classes asynchronously via Update-SystemInfo, organizes results into six dark-themed cards, and displays your computer name and user badge in the header.',
        'Use Export to File (Format-SystemInfoReport) to save structured diagnostics in .txt, .json, or .csv format for troubleshooting or hardware documentation.'
      ],
      screenshot: {
        src: '../assets/SystemInformation.png',
        width: 1098,
        height: 858,
        alt: 'Perdanga System Information window',
        caption: 'System Information displaying OS, CPU, Motherboard/BIOS, RAM modules, GPU VRAM, Disks, and Network Adapters.'
      },
      tabs: [
        {
          id: 'si-cards',
          label: 'Collected Hardware Data',
          bullets: [
            'Operating System: Edition, Version, Build Number, Architecture, Uptime, Install Date.',
            'Processor & Motherboard: CPU model, cores/threads, clock speed, motherboard vendor/model, BIOS version and release date.',
            'Memory (RAM): Total installed, available RAM, and per-DIMM capacity, speed (MHz), and manufacturer.',
            'Video Card(s): GPU model(s), dedicated VRAM, and current installed driver version.',
            'Disk Drives: Physical drives, interface type, model, capacity, and partition health.',
            'Network Adapters: Active NIC names, MAC addresses, IPv4/IPv6 addresses, and link speeds.'
          ]
        },
        {
          id: 'si-export',
          label: 'Export Formats',
          bullets: [
            'Copy to Clipboard — Copies a clean plain-text summary ready to paste into support chats or bug reports.',
            'Text (.txt) — Human-readable sectioned report generated by Format-SystemInfoReport.',
            'JSON (.json) — Machine-readable hardware snapshot for scripting or inventory tracking.',
            'CSV (.csv) — Flat key-value spreadsheet format for Excel or inventory imports.'
          ]
        }
      ]
    },

    activations: {
      id: 'activations',
      group: 'USER GUIDE',
      navLabel: 'Activations & Repair',
      title: 'Activations, Updates & System Repair',
      lead: 'Built-in maintenance workflows for Windows & Spotify activation, PSWindowsUpdate automation, and DISM + SFC integrity repair.',
      intro: [
        'Four dedicated shortcuts in the main menu handle common post-install maintenance without leaving the PSS console, with full session logging and confirmation prompts.'
      ],
      screenshot: {
        src: '../assets/WindowsActivation.png',
        width: 602,
        height: 539,
        alt: 'Windows Activation menu (HWID, Ohook, TSforge, Online KMS)',
        caption: 'Microsoft Activation Scripts interactive console menu launched via option [W].'
      },
      tabs: [
        {
          id: 'act-windows',
          label: 'Activate Windows [W]',
          paragraphs: [
            'Invoke-WindowsActivation downloads and executes Microsoft Activation Scripts (MAS) over TLS 1.2 while teeing output to the session log.'
          ],
          codeBlocks: [
            {
              title: 'Windows Activation Routine',
              lang: 'powershell',
              source: 'PSS.ps1:L147-L165 (Invoke-WindowsActivation)',
              code: '[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12\n$activationScriptContent = Invoke-RestMethod -Uri $actTarget -UseBasicParsing\n$sb = [ScriptBlock]::Create($activationScriptContent)\n& $sb 2>&1 | Tee-Object -FilePath $script:logFile -Append'
            }
          ]
        },
        {
          id: 'act-spotify',
          label: 'Activate Spotify [X]',
          paragraphs: [
            'Invoke-SpotXActivation prompts for explicit confirmation, fetches the official SpotX run.ps1 (with GitHub Pages fallback), executes it with -new_theme, and detects antivirus blocks with clear guidance.'
          ],
          bullets: [
            'Primary URL: [raw.githubusercontent.com/SpotX-Official/SpotX/refs/heads/main/run.ps1](https://raw.githubusercontent.com/SpotX-Official/SpotX/refs/heads/main/run.ps1)',
            'Fallback URL: [spotx-official.github.io/SpotX/run.ps1](https://spotx-official.github.io/SpotX/run.ps1)',
            'Automatically catches Windows Defender PUA/HackTool script blocks and explains how to resolve them.'
          ]
        },
        {
          id: 'act-update',
          label: 'Update Windows [N]',
          paragraphs: [
            'Invoke-WindowsUpdate installs or imports the PSWindowsUpdate module for the current user to scan and install pending Windows Updates. If module installation is unavailable, it automatically falls back to the native COM Microsoft.Update.Session API.'
          ]
        },
        {
          id: 'act-repair',
          label: 'System Repair [R / sfc]',
          paragraphs: [
            'Invoke-SystemRepair runs a guided 2-step Windows image and system file integrity repair:'
          ],
          bullets: [
            'Step 1/2 — DISM /Online /Cleanup-Image /RestoreHealth to repair the Windows Component Store.',
            'Step 2/2 — sfc /scannow to verify and restore protected Windows system files.',
            'Also reachable directly by typing r, sfc, or repair at the PSS prompt.'
          ]
        }
      ]
    },

    'cli-commands': {
      id: 'cli-commands',
      group: 'USER GUIDE',
      navLabel: 'CLI Commands',
      title: 'Console Commands & Shortcuts',
      lead: 'Complete reference of every command, key binding, and menu mode accepted at the [PSS]: and [PSS/Tweaks]: prompts.',
      intro: [
        'PSS uses a custom character-by-character input reader (Read-MenuInput) that renders real-time matched items below the prompt via Get-MenuInputPreview and switches between Programs mode and Essential Tweaks mode using Left/Right Arrow keys.'
      ],
      tabs: [
        {
          id: 'cli-letters',
          label: 'Menu Option Letters',
          table: {
            caption: 'Single-letter main menu shortcuts ($script:mainMenuLetters)',
            headers: ['Key', 'Action', 'Target Function'],
            rows: [
              ['P', 'Perdanga System Manager', 'Invoke-PerdangaSystemManager'],
              ['Z', 'Zapret Manager', 'Invoke-PerdangaZapretManager'],
              ['D', 'Perdanga DriverTool', 'Invoke-PerdangaDriverTool'],
              ['M', 'Perdanga WinTool', 'Invoke-PerdangaWinTool'],
              ['F', 'Create Unattend.xml File', 'Create-UnattendXml'],
              ['V', 'Switch Package Manager (winget / choco)', 'Inline toggle + Install-Chocolatey'],
              ['W', 'Activate Windows (MAS)', 'Invoke-WindowsActivation'],
              ['X', 'Activate Spotify (SpotX)', 'Invoke-SpotXActivation'],
              ['N', 'Update Windows', 'Invoke-WindowsUpdate'],
              ['S', 'System Cleanup', 'Invoke-PerdangaSystemCleanup'],
              ['I', 'Show System Information', 'Show-SystemInfo'],
              ['G', 'Open GitLab Repository in Browser', 'Start-Process'],
              ['R', 'System Repair (DISM + SFC)', 'Invoke-SystemRepair'],
              ['E', 'Exit PSS', 'Clean exit']
            ]
          }
        },
        {
          id: 'cli-commands-list',
          label: 'Text Commands',
          table: {
            caption: 'Interactive console commands parsed in the main loop',
            headers: ['Command', 'Aliases', 'Description'],
            rows: [
              ['1 3 5 / 1-6 / all', 'Numbers & ranges', 'Select programs (Programs mode) or tweaks (Tweaks mode) to install or apply.'],
              ['up [nums|all]', 'upgrade, update', 'Check versions and upgrade selected or all installed catalog applications.'],
              ['del <nums|all>', 'rm, remove, uninstall', 'Uninstall selected catalog apps, or undo selected Essential Tweaks in Tweaks mode.'],
              ['find <query>', '—', 'Search Winget or Chocolatey repositories and install any package by ID.'],
              ['exp [nums]', 'export', 'Export installed or selected catalog applications to a portable JSON file.'],
              ['imp [path|url]', 'import', 'Import and batch-install applications from a local or remote JSON file.'],
              ['soft [1|2|3|all|del]', 'p-soft, psoft', 'Open Perdanga Software menu (Perdanga VSP, Perdanga11, Nova-Perdanga).'],
              ['sfc / repair', 'r', 'Run 2-step DISM RestoreHealth + SFC /scannow integrity repair.'],
              ['log', '—', 'Open the active session install_log_*.txt file in Notepad.'],
              ['page <n>', 'Left / Right arrows', 'Navigate between menu pages and toggle between Programs and Essential Tweaks mode.'],
              ['help', '?, man, -h, --help', 'Open the 2-page interactive PSS Command Guide.'],
              ['art [args]', 'holyart', 'Launch the optional HolyPerdangaArt ASCII art module.']
            ]
          }
        },
        {
          id: 'cli-tweaks-mode',
          label: 'Essential Tweaks Mode',
          paragraphs: [
            'Press Right Arrow from the Programs menu to switch to Essential Tweaks mode ([PSS/Tweaks]:). Applied tweaks are automatically highlighted in green via Update-AppliedTweakMap.'
          ],
          screenshot: {
            src: '../assets/EssentialTweaks.png',
            width: 991,
            height: 178,
            alt: 'PSS Essential Tweaks console panel with active green indicators and Actions row',
            caption: 'Console Essential Tweaks mode showing live green active indicators [1-10] and built-in Actions [11-13].'
          },
          table: {
            caption: 'Console Essential Tweaks & Quick Actions (Get-PssTweaksCatalog)',
            headers: ['#', 'Tweak / Action', 'ID', 'Undoable'],
            rows: [
              ['1', 'Activity History - Disable', 'WPFTweaksActivity', 'Yes'],
              ['2', 'Brave Browser - Debloat', 'WPFTweaksBraveDebloat', 'Yes'],
              ['3', 'ConsumerFeatures - Disable', 'WPFTweaksConsumerFeatures', 'Yes'],
              ['4', 'Delivery Optimization - Disable', 'WPFTweaksDeliveryOptimization', 'Yes'],
              ['5', 'End Task With Right Click - Enable', 'WPFTweaksEndTaskOnTaskbar', 'Yes'],
              ['6', 'File Explorer Auto Folder Discovery - Disable', 'WPFTweaksDisableExplorerAutoDiscovery', 'Yes'],
              ['7', 'Location Tracking - Disable', 'WPFTweaksLocation', 'Yes'],
              ['8', 'Services - Set to Manual', 'WPFTweaksServices', 'Yes'],
              ['9', 'Telemetry - Disable', 'WPFTweaksTelemetry', 'Yes'],
              ['10', 'Windows Platform Binary Table (WPBT) - Disable', 'WPFTweaksWPBT', 'Yes'],
              ['11', 'Disk Cleanup - Run', 'WPFTweaksDiskCleanup', 'Action'],
              ['12', 'Restore Point - Create', 'WPFTweaksRestorePoint', 'Action'],
              ['13', 'Temporary Files - Remove', 'WPFTweaksDeleteTempFiles', 'Action']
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
              source: 'PSS.ps1:L28-L54',
              code: 'if (-not $PSCommandPath -and -not $global:PSS_NEW_WINDOW_LAUNCHED) {\n    $targetScript = Join-Path $env:TEMP "PSS.ps1"\n    $scriptUrl = "https://gitlab.com/perdanga/perdanga-software-solutions/raw/main/PSS.ps1"\n    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12\n    $webClient = New-Object System.Net.WebClient\n    $rawBytes = $webClient.DownloadData($scriptUrl)\n    $bom = [byte[]]@(0xEF, 0xBB, 0xBF)\n    if ($rawBytes.Length -ge 3 -and $rawBytes[0] -eq 0xEF -and $rawBytes[1] -eq 0xBB -and $rawBytes[2] -eq 0xBF) {\n        [System.IO.File]::WriteAllBytes($targetScript, $rawBytes)\n    } else {\n        $allBytes = New-Object byte[] ($rawBytes.Length + 3)\n        [Array]::Copy($bom, 0, $allBytes, 0, 3)\n        [Array]::Copy($rawBytes, 0, $allBytes, 3, $rawBytes.Length)\n        [System.IO.File]::WriteAllBytes($targetScript, $allBytes)\n    }\n    Start-Process powershell.exe -ArgumentList @("-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "`"$targetScript`"") -Verb RunAs\n    [Environment]::Exit(0)\n}'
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
      lead: 'Indexed map of the primary functions inside PSS.ps1 with line numbers, parameters, and responsibilities.',
      intro: [
        'PSS.ps1 contains 128 functions (including nested GUI helpers). The table below indexes all primary top-level and module-level functions with their exact line ranges in PSS.ps1 v2.1.'
      ],
      filterableTable: {
        id: 'functions-table',
        placeholder: 'Filter functions by name, module, or line range (e.g. Driver, Zapret, Tweak, Install)...',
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
          ['Invoke-PerdangaWinTool', 'L6668-L7384', '—', 'WPF Windows 10/11 ISO downloader and bootable USB flasher ([FastCopier]).'],
          ['Invoke-PerdangaSystemCleanup', 'L7386-L8888', '—', 'Async multi-category system, browser, dev, and application cache cleaner.'],
          ['Compare-PssVersions', 'L8890-L8961', 'Installed, Web', 'Vendor-aware version comparator (MSI alphanumeric, Gigabyte Fxx, Realtek LAN, semver).'],
          ['Get-PssMotherboardDrivers', 'L8963-L9796', 'Vendor, Model, Platform, Socket, CurrentBiosVersion, ...', 'Resolves official vendor CDN URLs and latest versions for 6 motherboard brands.'],
          ['Get-PssGpuDriver', 'L9798-L9904', 'GpuVendor, GpuName, PnpDeviceId, IsLaptop', 'Resolves official NVIDIA, AMD Adrenalin, and Intel Arc driver downloads.'],
          ['Invoke-PerdangaDriverTool', 'L9906-L11741', '—', 'WPF DriverTool with hardware scan, version diff, auto-extract, and Find-PackageInstaller.'],
          ['Create-UnattendXml', 'L11743-L14942', '—', '5-tab WPF autounattend.xml generator with WinPE, BypassNRO, and bloatware removal.'],
          ['Invoke-PerdangaZapretManager', 'L14944-L16651', 'Console', '3-tab WPF + Console DPI bypass service manager, benchmark engine, and IPSet configurator.'],
          ['Update-InstalledProgramMap', 'L16868-L16913', '—', 'Scans Uninstall registry hives and binary paths for live green status indicators.'],
          ['Get-PssTweaksCatalog', 'L16964-L17363', '—', 'Returns the 13 console Essential Tweaks & Quick Actions definitions.'],
          ['Update-AppliedTweakMap', 'L17365-L17377', '—', 'Checks live registry/service state to highlight active tweaks in console mode.'],
          ['Invoke-PssTweaks', 'L17379-L17442', 'TweaksToRun, Undo', 'Applies or reverts console Essential Tweaks and updates live status map.'],
          ['Show-Menu', 'L17444-L18232', '—', 'Renders the animated ASCII console UI for Programs and Essential Tweaks modes.'],
          ['Get-MenuInputPreview', 'L18234-L18437', 'rawInput', 'Computes live command/program match previews as the user types.'],
          ['Read-MenuInput', 'L18523-L18656', '—', 'Non-blocking console key loop handling arrows, backspace, and live preview updates.'],
          ['Invoke-PerdangaSoftMenu', 'L18658-L18921', 'Argument', 'Interactive sub-menu for Perdanga VSP, Perdanga11, and Nova-Perdanga.'],
          ['Show-Help', 'L18923-L19178', '—', '2-page interactive command and tweak reference inside the console.']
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
