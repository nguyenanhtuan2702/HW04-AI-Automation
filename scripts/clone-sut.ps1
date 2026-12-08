$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$destination = Join-Path $root 'eshop-sut'
$repo = 'https://github.com/ttbhanh/eshop-sut.git'

if (Test-Path $destination) {
    throw "Destination already exists: $destination. Rename or remove it before cloning."
}

git clone $repo $destination
if ($LASTEXITCODE -ne 0) {
    throw 'git clone failed. Check GitHub network access and try again.'
}
Write-Host "EShop SUT cloned to $destination"
