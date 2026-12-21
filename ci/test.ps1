$ErrorActionPreference='Continue'; Expand-Archive ci/ci.zip w; mkdir out | Out-Null; $w="$PWD\w"; $o="$PWD\out"; Start-Transcript "$o\log.txt"
Add-Type -AssemblyName System.Windows.Forms,System.Drawing
function Shot($n){ $b=[Windows.Forms.SystemInformation]::VirtualScreen; $i=New-Object Drawing.Bitmap $b.Width,$b.Height; [Drawing.Graphics]::FromImage($i).CopyFromScreen($b.X,$b.Y,0,0,$i.Size); $i.Save("$o\$n.png") }
git fetch -q --depth 1 origin windows-test-results; git show "origin/windows-test-results:out/BootStiq.msix" 2>$null | Out-Null
cmd /c "git show FETCH_HEAD:out/BootStiq.msix > `"$o\BootStiq.msix`""; Copy-Item "$o\BootStiq.msix" "$w\signed.msix"; (Get-FileHash "$o\BootStiq.msix").Hash | Out-Host
$k=(Get-ChildItem 'C:\Program Files (x86)\Windows Kits\10\bin\10.*\x64\signtool.exe' | Sort-Object FullName | Select-Object -Last 1).DirectoryName
$c=New-SelfSignedCertificate -Type Custom -Subject 'CN=7A255AB4-8CC9-4177-9233-A90D619E1B28' -KeyUsage DigitalSignature -CertStoreLocation Cert:\CurrentUser\My -TextExtension '2.5.29.37={text}1.3.6.1.5.5.7.3.3','2.5.29.19={text}'
[IO.File]::WriteAllBytes("$w\t.cer",$c.RawData); certutil -addstore Root "$w\t.cer" | Out-Host; certutil -addstore TrustedPeople "$w\t.cer" | Out-Host
& "$k\signtool.exe" sign /fd SHA256 /sha1 $c.Thumbprint "$w\signed.msix" | Out-Host
powershell -NoProfile -Command "Add-AppxPackage '$w\signed.msix'; Get-AppxPackage NEXORALLC.BootStiq | Format-List Name,Version,PackageFamilyName,Status,InstallLocation" | Out-Host
explorer.exe "shell:AppsFolder\NEXORALLC.BootStiq_j1dw4yrzf6r9j!BootStiq"; Start-Sleep 12; $q=Get-Process BootStiq -ErrorAction SilentlyContinue; "store app running: $([bool]$q) path: $($q.Path)" | Out-Host; Shot 'store-app'
$q | Stop-Process -ErrorAction SilentlyContinue; Get-WinEvent -LogName Microsoft-Windows-TWinUI/Operational -MaxEvents 5 -ErrorAction SilentlyContinue | Format-List TimeCreated,Message | Out-Host
powershell -NoProfile -Command "Get-AppxPackage NEXORALLC.BootStiq | Remove-AppxPackage; 'left after uninstall: ' + @(Get-AppxPackage NEXORALLC.BootStiq).Count" | Out-Host
Stop-Transcript; exit 0
