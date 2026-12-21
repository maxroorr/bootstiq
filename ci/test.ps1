$ErrorActionPreference='Continue'; Expand-Archive ci/ci.zip w; mkdir out | Out-Null; $w="$PWD\w"; $o="$PWD\out"; Start-Transcript "$o\log.txt"
Add-Type -AssemblyName System.Windows.Forms,System.Drawing
function Shot($n){ $b=[Windows.Forms.SystemInformation]::VirtualScreen; $i=New-Object Drawing.Bitmap $b.Width,$b.Height; [Drawing.Graphics]::FromImage($i).CopyFromScreen($b.X,$b.Y,0,0,$i.Size); $i.Save("$o\$n.png") }
function Say($t){ Write-Host "== $t" }
Get-ComputerInfo OsName,OsVersion | Format-List | Out-Host; Get-PSDrive C,D -ErrorAction SilentlyContinue | Out-Host
Say 'App opens'; $p=Start-Process "$w\pkg\BootStiq.exe" -PassThru; Start-Sleep 6; "running: $(-not $p.HasExited)" | Out-Host; Shot 'app'; Stop-Process $p -ErrorAction SilentlyContinue
Say 'Package'
$k=(Get-ChildItem 'C:\Program Files (x86)\Windows Kits\10\bin\10.*\x64\makeappx.exe' | Sort-Object FullName | Select-Object -Last 1).DirectoryName
Push-Location "$w\pkg"; & "$k\makepri.exe" createconfig /cf ..\pri.xml /dq en-US /o | Out-Host; & "$k\makepri.exe" new /pr . /cf ..\pri.xml /of resources.pri /o | Select-Object -Last 3 | Out-Host; Pop-Location
& "$k\makeappx.exe" pack /d "$w\pkg" /p "$o\BootStiq.msix" /o | Select-Object -Last 4 | Out-Host
Copy-Item "$o\BootStiq.msix" "$w\signed.msix"
$c=New-SelfSignedCertificate -Type Custom -Subject 'CN=7A255AB4-8CC9-4177-9233-A90D619E1B28' -KeyUsage DigitalSignature -CertStoreLocation Cert:\CurrentUser\My -TextExtension '2.5.29.37={text}1.3.6.1.5.5.7.3.3','2.5.29.19={text}'
Export-Certificate $c "$w\t.cer" | Out-Null; Import-Certificate "$w\t.cer" -CertStoreLocation Cert:\LocalMachine\TrustedPeople | Out-Null; Import-Certificate "$w\t.cer" -CertStoreLocation Cert:\LocalMachine\Root | Out-Null
& "$k\signtool.exe" sign /fd SHA256 /sha1 $c.Thumbprint "$w\signed.msix" | Out-Host
Add-AppxPackage "$w\signed.msix"; $a=Get-AppxPackage NEXORALLC.BootStiq; $a | Format-List Name,Version,PackageFamilyName,Status | Out-Host
Start-Process "shell:AppsFolder\$($a.PackageFamilyName)!BootStiq"; Start-Sleep 8; $q=Get-Process BootStiq -ErrorAction SilentlyContinue; "store app running: $([bool]$q) path: $($q.Path)" | Out-Host; Shot 'store-app'; $q | Stop-Process -ErrorAction SilentlyContinue
Say 'Certification kit'; $ac='C:\Program Files (x86)\Windows Kits\10\App Certification Kit\appcert.exe'; if (Test-Path $ac) { & $ac reset | Out-Null; $j=Start-Process $ac -ArgumentList 'test','-appxpackagepath',"$w\signed.msix",'-reportoutputpath',"$o\wack.xml" -PassThru -NoNewWindow; if(-not $j.WaitForExit(900000)){ 'kit timed out'|Out-Host; $j.Kill() } } else { 'kit not installed' | Out-Host }
Say 'Virtual disk'
"create vdisk file=$w\t.vhdx maximum=16384 type=expandable`nselect vdisk file=$w\t.vhdx`nattach vdisk`nconvert mbr" | Set-Content dp.txt; diskpart /s dp.txt | Out-Host; Start-Sleep 3
$d=(Get-DiskImage "$w\t.vhdx").Number; Get-Disk $d | Format-Table Number,FriendlyName,BusType,Size | Out-Host; $T="$w\wintest.exe"
function Vol(){ Start-Sleep 4; Update-HostStorageCache; $x=Get-Partition -DiskNumber $d -ErrorAction SilentlyContinue | Where-Object Size -gt 50MB | Select-Object -First 1; if($x -and -not $x.DriveLetter){ Add-PartitionAccessPath -InputObject $x -AssignDriveLetter; $x=Get-Partition -DiskNumber $d -PartitionNumber $x.PartitionNumber }; Get-Partition -DiskNumber $d | Format-Table PartitionNumber,DriveLetter,Size,Type,IsActive | Out-Host; "$($x.DriveLetter):" }
foreach($f in 'fat32','exfat'){ Say "Format $f"; & $T format $d $f | Out-Host; $l=Vol; Get-Volume $l[0] | Format-Table FileSystem,FileSystemLabel,Size,SizeRemaining,HealthStatus | Out-Host; fsutil file createnew "$l\a.bin" 300000000 | Out-Host; chkdsk $l | Select-Object -Last 12 | Out-Host }
Say 'Capacity check'; & $T check $d | Out-Host; $l=Vol; "file kept: $(Test-Path "$l\a.bin")" | Out-Host
Say 'Windows ISO'
$h=(Invoke-WebRequest 'https://www.microsoft.com/en-us/evalcenter/download-windows-11-enterprise' -UserAgent 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140').Content
$u=[regex]::Matches($h,'https://go\.microsoft\.com/fwlink/\?linkid=\d+[^"]*') | ForEach-Object { $_.Value -replace '&amp;','&' } | Where-Object { $_ -match 'culture=en-us' } | Select-Object -Unique; $u | Select-Object -First 6 | Out-Host
foreach($x in $u){ $r=(curl.exe -sIL $x | Out-String); if($r -match '(?i)location:\s*(\S+\.iso)'){ $iso=$Matches[1]; $iso | Out-Host; break } }
curl.exe -L -s -o w\win.iso $iso; $i="$w\win.iso"; (Get-Item $i).Length | Out-Host; & $T info $i | Out-Host
$m=(Mount-DiskImage $i -PassThru | Get-Volume).DriveLetter + ':'
foreach($s in 'mbr','gpt'){ Say "Create $s"; & $T create $d $i $s | Out-Host; $l=Vol; Get-Volume $l[0] | Format-Table FileSystem,FileSystemLabel,Size,SizeRemaining | Out-Host
  $bad=0; $n=0; Get-ChildItem $m -Recurse -File | Where-Object Length -lt 4000000000 | ForEach-Object { $n++; $e=$l+$_.FullName.Substring(2); if(-not(Test-Path -LiteralPath $e) -or (Get-FileHash -LiteralPath $e).Hash -ne (Get-FileHash -LiteralPath $_.FullName).Hash){ $bad++; if($bad -lt 9){"differs: $e"|Out-Host} } }; "files compared: $n, different: $bad" | Out-Host
  Get-ChildItem "$l\sources\install*" | Format-Table Name,Length | Out-Host; if(Test-Path "$l\sources\install.swm"){ dism /Get-WimInfo /WimFile:"$l\sources\install.swm" | Select-Object -Last 14 | Out-Host }
  chkdsk $l | Select-Object -Last 12 | Out-Host }
Say 'Split image restores'; mkdir "$w\ap" | Out-Null; dism /Apply-Image /ImageFile:"$l\sources\install.swm" /SWMFile:"$l\sources\install*.swm" /Index:1 /ApplyDir:"$w\ap" /CheckIntegrity | Select-Object -Last 4 | Out-Host; "explorer.exe restored: $(Test-Path "$w\ap\Windows\explorer.exe")" | Out-Host
Stop-Transcript; exit 0
