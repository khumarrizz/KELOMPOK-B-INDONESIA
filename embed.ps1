# Overwrite original images folder with the downloaded real photos
if (Test-Path 'images/akar_asli.jpg') { Copy-Item 'images/akar_asli.jpg' 'images/akar.jpg' -Force }
if (Test-Path 'images/batang_asli.jpg') { Copy-Item 'images/batang_asli.jpg' 'images/batang.jpg' -Force }
if (Test-Path 'images/daun_asli.jpg') { Copy-Item 'images/daun_asli.jpg' 'images/daun.jpg' -Force }
if (Test-Path 'images/jantung_asli.jpg') { Copy-Item 'images/jantung_asli.jpg' 'images/jantung.jpg' -Force }
if (Test-Path 'images/buah_asli.jpg') { Copy-Item 'images/buah_asli.jpg' 'images/buah.jpg' -Force }
Get-ChildItem 'images/*_asli.jpg' | Remove-Item -Force

$akarB64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes('images/akar.jpg'))
$batangB64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes('images/batang.jpg'))
$daunB64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes('images/daun.jpg'))
$jantungB64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes('images/jantung.jpg'))
$buahB64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes('images/buah.jpg'))

$html = [IO.File]::ReadAllText('index.html', [Text.Encoding]::UTF8)

$html = [regex]::Replace($html, 'src="https://i\.postimg\.cc/x8KLbBLZ/[^"]+"', ('src="data:image/jpeg;base64,' + $akarB64 + '"'))
$html = [regex]::Replace($html, 'src="https://i\.postimg\.cc/ZRzRynjk/[^"]+"', ('src="data:image/jpeg;base64,' + $batangB64 + '"'))
$html = [regex]::Replace($html, 'src="https://i\.postimg\.cc/wjj5MqjD/[^"]+"', ('src="data:image/jpeg;base64,' + $daunB64 + '"'))
$html = [regex]::Replace($html, 'src="https://i\.postimg\.cc/vBCvnWkf/[^"]+"', ('src="data:image/jpeg;base64,' + $jantungB64 + '"'))
$html = [regex]::Replace($html, 'src="https://i\.postimg\.cc/mgrFbPp8/[^"]+"', ('src="data:image/jpeg;base64,' + $buahB64 + '"'))

[IO.File]::WriteAllText('index.html', $html, [Text.Encoding]::UTF8)
Write-Output "DONE_EMBEDDING"
