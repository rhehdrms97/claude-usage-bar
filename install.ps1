# Installs the usage-bar plugin on Windows and turns on auto-update for its marketplace.
# Run in PowerShell:
#   irm https://raw.githubusercontent.com/rhehdrms97/claude-usage-bar/main/install.ps1 | iex

$Repo = 'rhehdrms97/claude-usage-bar'
$Marketplace = 'rhehdrms97-claude-mods'
$Plugin = "usage-bar@$Marketplace"

# 1. Claude Code (the claude command)
if (-not (Get-Command claude -ErrorAction SilentlyContinue)) {
    Write-Host '[1/4] Installing Claude Code...'
    Invoke-RestMethod https://claude.ai/install.ps1 | Invoke-Expression
    $env:Path = "$env:Path;$env:USERPROFILE\.local\bin"
    if (-not (Get-Command claude -ErrorAction SilentlyContinue)) {
        Write-Host 'Claude Code was installed but the claude command was not found. Open a new PowerShell window and run this script again.' -ForegroundColor Red
        return
    }
} else {
    Write-Host '[1/4] Claude Code is already installed.'
}

# 2. Marketplace
Write-Host '[2/4] Adding marketplace...'
claude plugin marketplace add $Repo

# 3. Plugin
Write-Host '[3/4] Installing plugin...'
claude plugin install $Plugin

# 4. Auto-update: set autoUpdate on this marketplace in user settings
Write-Host '[4/4] Turning on auto-update...'
$SettingsPath = Join-Path $env:USERPROFILE '.claude\settings.json'
if (-not (Test-Path $SettingsPath)) {
    Write-Host "Settings file not found: $SettingsPath" -ForegroundColor Red
    return
}
$Settings = Get-Content $SettingsPath -Raw | ConvertFrom-Json
$Entry = $null
if ($Settings.extraKnownMarketplaces) {
    $Entry = $Settings.extraKnownMarketplaces.$Marketplace
}
if (-not $Entry) {
    Write-Host "Marketplace $Marketplace is not in settings, so auto-update was not set. Check the messages above." -ForegroundColor Red
    return
}
$Entry | Add-Member -NotePropertyName autoUpdate -NotePropertyValue $true -Force
$Json = $Settings | ConvertTo-Json -Depth 100
[System.IO.File]::WriteAllText($SettingsPath, $Json, (New-Object System.Text.UTF8Encoding $false))

Write-Host ''
Write-Host 'Done. Fully quit Claude (tray icon > Quit) and open it again.' -ForegroundColor Green
