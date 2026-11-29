# One-off: writes src/assets/og-image.png (1200x630). No npm dependencies.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$outPath = Join-Path $root 'src\assets\og-image.png'

$width = 1200
$height = 630
$bg = [System.Drawing.Color]::FromArgb(255, 10, 10, 12)       # --color-bg
$accent = [System.Drawing.Color]::FromArgb(255, 8, 151, 153)  # --color-accent
$text = [System.Drawing.Color]::FromArgb(255, 244, 244, 245)  # --color-text
$muted = [System.Drawing.Color]::FromArgb(255, 161, 161, 170) # --color-text-muted

$bmp = New-Object System.Drawing.Bitmap $width, $height
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
$g.Clear($bg)

# Accent bar on the inline-start edge
$g.FillRectangle((New-Object System.Drawing.SolidBrush $accent), 0, 0, 16, $height)

# Soft accent underline under the name
$g.FillRectangle((New-Object System.Drawing.SolidBrush $accent), 80, 340, 280, 4)

$nameFont = New-Object System.Drawing.Font 'Segoe UI Semibold', 54, ([System.Drawing.FontStyle]::Bold)
$subFont = New-Object System.Drawing.Font 'Segoe UI', 26, ([System.Drawing.FontStyle]::Regular)
$markFont = New-Object System.Drawing.Font 'Consolas', 22, ([System.Drawing.FontStyle]::Bold)

$brushText = New-Object System.Drawing.SolidBrush $text
$brushMuted = New-Object System.Drawing.SolidBrush $muted
$brushAccent = New-Object System.Drawing.SolidBrush $accent

$g.DrawString('AI', $markFont, $brushAccent, 80, 120)
$g.DrawString('Abdelmoniem Ibrahim', $nameFont, $brushText, 80, 250)
$g.DrawString('Full-Stack Developer | Angular, Ionic, NestJS', $subFont, $brushMuted, 80, 370)

$g.Dispose()
$dir = Split-Path -Parent $outPath
if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }
$bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

Write-Host "Wrote $outPath ($width x $height)"
