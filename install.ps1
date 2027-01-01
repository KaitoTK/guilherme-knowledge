# Requires Git and Node.js 22+; review with -DryRun first.
param([switch]$DryRun, [switch]$Inventory, [string]$Target)
$ErrorActionPreference = 'Stop'
$params = @()
if ($DryRun) { $params += '--dry-run' }
if ($Inventory) { $params += '--inventory' }
if ($Target) { $params += @('--target', $Target) }
& node (Join-Path $PSScriptRoot 'scripts/sync-skills.mjs') @params
exit $LASTEXITCODE
