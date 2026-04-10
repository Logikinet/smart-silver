param(
  [string]$Profile = 'local',
  [int]$BackendPort = 48080,
  [int]$AdminPort = 48081
)

$ErrorActionPreference = 'Stop'

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$LogDir = Join-Path $Root '.logs'
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null

function Test-PortListening {
  param([int]$Port)
  $conn = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($null -ne $conn) { return $conn.OwningProcess }
  return $null
}

$backendPid = Test-PortListening -Port $BackendPort
if ($backendPid) {
  Write-Host "[backend] already running on :$BackendPort (PID=$backendPid)" -ForegroundColor Yellow
} else {
  $jar = Join-Path $Root 'server\yudao-server\target\yudao-server.jar'
  if (!(Test-Path $jar)) {
    throw "Backend jar not found: $jar`nPlease run: cd server; mvn -pl yudao-server -am -DskipTests package"
  }
  $backendOut = Join-Path $LogDir 'backend.log'
  $backendErr = Join-Path $LogDir 'backend.err.log'
  $backendProc = Start-Process -FilePath 'java' -ArgumentList '-jar', $jar, "--spring.profiles.active=$Profile" -WorkingDirectory $Root -RedirectStandardOutput $backendOut -RedirectStandardError $backendErr -PassThru
  Write-Host "[backend] started (PID=$($backendProc.Id)), log=$backendOut" -ForegroundColor Green
}

$adminPid = Test-PortListening -Port $AdminPort
if ($adminPid) {
  Write-Host "[admin] already running on :$AdminPort (PID=$adminPid)" -ForegroundColor Yellow
} else {
  $adminDir = Join-Path $Root 'admin-web'
  if (!(Test-Path (Join-Path $adminDir 'package.json'))) {
    throw "admin-web not found: $adminDir"
  }
  $adminOut = Join-Path $LogDir 'admin.log'
  $adminErr = Join-Path $LogDir 'admin.err.log'
  $adminCmd = "Set-Location '$adminDir'; corepack pnpm dev --host 127.0.0.1 --port $AdminPort"
  $adminProc = Start-Process -FilePath 'C:\Program Files\PowerShell\7\pwsh.exe' -ArgumentList '-Command', $adminCmd -WorkingDirectory $adminDir -RedirectStandardOutput $adminOut -RedirectStandardError $adminErr -PassThru
  Write-Host "[admin] started (PID=$($adminProc.Id)), log=$adminOut" -ForegroundColor Green
}

Write-Host ''
Write-Host "Backend: http://127.0.0.1:$BackendPort" -ForegroundColor Cyan
Write-Host "Admin:   http://127.0.0.1:$AdminPort" -ForegroundColor Cyan
Write-Host "Miniapp BASE_URL should be: http://127.0.0.1:$BackendPort" -ForegroundColor Cyan
