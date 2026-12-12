# Builds the print brochure, renders the company profile / catalogue PDF with
# headless Edge, then rebuilds without the print files.
# Requires the local server on port 5188 (python -m http.server 5188 --directory dist).
#   powershell -ExecutionPolicy Bypass -File tools\make-pdf.ps1
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root
python tools\make-print-images.py
node build.mjs --print | Select-Object -Last 1
$out = Join-Path $root "src\assets\downloads\Empire-Gratings-Company-Profile.pdf"
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$prof = Join-Path $env:TEMP "eg-pdf-profile"
$args = @("--headless=new", "--disable-gpu", "--no-first-run", "--user-data-dir=$prof", "--no-pdf-header-footer", "--virtual-time-budget=15000", "--print-to-pdf=$out", "http://localhost:5188/_print/company-profile.html")
$p = Start-Process -FilePath $edge -ArgumentList $args -PassThru -WindowStyle Hidden
$p | Wait-Process -Timeout 90
node build.mjs | Select-Object -Last 3
Pop-Location
Get-Item $out | Select-Object Name, @{n='KB';e={[int]($_.Length/1024)}}
