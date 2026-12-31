param(
  [string]$Source = 'C:\Users\josh\Downloads\The AI Elite Luxury AI Solutions Landing Page.png'
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$projectRoot = Split-Path -Parent $PSScriptRoot
$assetRoot = Join-Path $projectRoot 'assets'
$sourceImage = [System.Drawing.Image]::FromFile($Source)

function Export-Crop {
  param(
    [string]$Name,
    [int]$X,
    [int]$Y,
    [int]$Width,
    [int]$Height
  )

  $bitmap = New-Object System.Drawing.Bitmap($Width, $Height)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $graphics.DrawImage(
    $sourceImage,
    (New-Object System.Drawing.Rectangle(0, 0, $Width, $Height)),
    (New-Object System.Drawing.Rectangle($X, $Y, $Width, $Height)),
    [System.Drawing.GraphicsUnit]::Pixel
  )
  $graphics.Dispose()
  $bitmap.Save((Join-Path $assetRoot $Name), [System.Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
}

Export-Crop 'brand-logo.png' 22 4 270 65
Export-Crop 'hero-office.png' 0 74 560 306

Export-Crop 'service-development.png' 42 390 130 86
Export-Crop 'service-video.png' 220 390 121 86
Export-Crop 'service-agents.png' 386 390 114 86
Export-Crop 'service-systems.png' 541 390 128 86
Export-Crop 'service-education.png' 699 390 130 86
Export-Crop 'service-voice.png' 861 390 129 86

Export-Crop 'learn-studio.png' 20 591 236 228
Export-Crop 'hire-laptop.png' 748 630 256 189

Export-Crop 'industry-ecommerce.png' 24 874 161 83
Export-Crop 'industry-real-estate.png' 198 874 154 83
Export-Crop 'industry-coaching.png' 364 874 144 83
Export-Crop 'industry-wellness.png' 520 874 154 83
Export-Crop 'industry-local.png' 686 874 152 83
Export-Crop 'industry-marketing.png' 850 874 154 83

Export-Crop 'client-karen.png' 39 1070 69 73
Export-Crop 'client-dennis.png' 366 1070 72 73
Export-Crop 'client-melissa.png' 695 1070 73 73

Export-Crop 'quote-laptop.png' 0 1194 304 244

$sourceImage.Dispose()
Write-Output "AI Elite assets created in $assetRoot"
