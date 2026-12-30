[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$HomePath = $HOME,
    [switch]$IncludeClaude
)

$ErrorActionPreference = 'Stop'
$sources = @('codex', 'agents')
if ($IncludeClaude) { $sources += 'claude' }

foreach ($source in $sources) {
    $from = Join-Path $PSScriptRoot "skills/$source"
    $to = Join-Path $HomePath ".$source/skills"
    foreach ($skill in Get-ChildItem -LiteralPath $from -Directory) {
        $target = Join-Path $to $skill.Name
        if (Test-Path -LiteralPath $target) {
            Write-Host "Skipped existing $target"
            continue
        }
        if ($PSCmdlet.ShouldProcess($target, 'Install skill')) {
            [void][System.IO.Directory]::CreateDirectory($to)
            Copy-Item -LiteralPath $skill.FullName -Destination $target -Recurse -Force
            Write-Host "Installed $target"
        }
    }
}
