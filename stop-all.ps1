param(
  [int]$BackendPort = 48080,
  [int]$AdminPort = 48081
)

$ErrorActionPreference = 'SilentlyContinue'

function Stop-ByPort {
  param([int]$Port)
  $conns = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
  if (!$conns) {
    Write-Host "[port:$Port] no running process"
    return
  }
  $ids = $conns | Select-Object -ExpandProperty OwningProcess -Unique
  foreach ($id in $ids) {
    Stop-Process -Id $id -Force -ErrorAction SilentlyContinue
    Write-Host "[port:$Port] stopped PID=$id"
  }
}

Stop-ByPort -Port $BackendPort
Stop-ByPort -Port $AdminPort
