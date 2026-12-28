@echo off
setlocal enabledelayedexpansion

pushd "%~dp0."

echo ============================================================================
echo   filemangl - NPM Publish ve Canli Sunucu Deploy Araci
echo ============================================================================

for /f "delims=" %%v in ('node -p "require('./package.json').version"') do set "CURRENT_VER=%%v"
for /f "delims=" %%v in ('node -p "const [ma,mi,pa]=require('./package.json').version.split('.').map(Number);let nPa=pa+1,nMi=mi,nMa=ma;if(nPa>=10){nPa=0;nMi++;}if(nMi>=10){nMi=0;nMa++;}[nMa,nMi,nPa].join('.')"') do set "AUTO_NEXT_VER=%%v"
echo Mevcut surum   : v%CURRENT_VER%
echo Otomatik hedef : v%AUTO_NEXT_VER% (10 patch -^> +1 minor, 10 minor -^> +1 major)
echo.

if /i "%~1"=="--check" (
    echo [OK] publish.bat sozdizimi ve surum okuma testi basarili: v%CURRENT_VER% -^> v%AUTO_NEXT_VER%
    popd
    exit /b 0
)

REM 1. NPM oturum kontrolu
echo [1/7] NPM oturumu kontrol ediliyor...
call npm whoami >nul 2>&1
if not errorlevel 1 goto npm_logged_in

echo [!] NPM oturumu acik degil. Lutfen giris yapin:
call npm login
if errorlevel 1 (
    echo [HATA] NPM girisi basarisiz oldu.
    popd
    pause
    exit /b 1
)

:npm_logged_in
for /f "delims=" %%u in ('call npm whoami') do set "NPM_USER=%%u"
echo [OK] NPM kullanicisi: %NPM_USER%
echo.

REM 2. Otomatik Surum Artisi (Varsayilan: 10'luk basamakli otomatik patch artisi)
set "BUMP_TYPE=%~1"
if "%BUMP_TYPE%"=="" set "BUMP_TYPE=%AUTO_NEXT_VER%"
if /i "%BUMP_TYPE%"=="auto" set "BUMP_TYPE=%AUTO_NEXT_VER%"
if /i "%BUMP_TYPE%"=="patch" set "BUMP_TYPE=%AUTO_NEXT_VER%"

:apply_version
if /i "%BUMP_TYPE%"=="deploy" (
    set "NEW_VER=%CURRENT_VER%"
    goto deploy_remote
)
echo.
if /i "%BUMP_TYPE%"=="none" goto keep_version

echo [2/7] Surum otomatik guncelleniyor: v%CURRENT_VER% -^> v%BUMP_TYPE% ...
call npm version %BUMP_TYPE% --no-git-tag-version
if errorlevel 1 (
    echo [HATA] Surum numarasi guncellenemedi.
    popd
    pause
    exit /b 1
)
goto version_ready

:keep_version
echo [2/7] Mevcut surum korunuyor: v%CURRENT_VER% ...

:version_ready
for /f "delims=" %%v in ('node -p "require('./package.json').version"') do set "NEW_VER=%%v"
node -e "const fs=require('fs'),v=require('./package.json').version;if(fs.existsSync('README.md')){let r=fs.readFileSync('README.md','utf8');r=r.replace(/FileManGL v\d+\.\d+\.\d+/g,'FileManGL v'+v).replace(/filemangl@\d+\.\d+\.\d+/g,'filemangl@'+v).replace(/version-\d+\.\d+\.\d+-/g,'version-'+v+'-');fs.writeFileSync('README.md',r);}"
echo [OK] Yayinlanacak surum: v%NEW_VER%
echo.

REM 3. Uretim derlemesi (Demo + Lib)
echo [3/7] Demo ve kutuphane paketleri derleniyor: npm run build ...
call npm run build
if errorlevel 1 (
    echo [HATA] Derleme sirasinda hata olustu! Yayinlama iptal edildi.
    popd
    pause
    exit /b 1
)
echo [OK] Derleme basariyla tamamlandi.
echo.

REM 4. NPM Publish
echo [4/7] Paket NPM uzerinde yayinlaniyor: filemangl@%NEW_VER% ...
call npm publish --access public
if errorlevel 1 (
    echo [HATA] npm publish basarisiz oldu!
    popd
    pause
    exit /b 1
)
echo [OK] filemangl@%NEW_VER% basariyla NPM'de yayinlandi!
echo.

REM 5. Git Commit, Tag ve Push
echo [5/7] Git commit, etiket [v%NEW_VER%] ve origin push islemi yapiliyor...
git add -A
git diff --cached --quiet
if errorlevel 1 git commit -m "chore: release v%NEW_VER%"
git tag -f "v%NEW_VER%"
git push origin main --tags
echo.

REM 6. GitHub Release Olusturma (English Changelog)
echo [6/7] GitHub Release [v%NEW_VER%] olusturuluyor...
where gh >nul 2>&1
if errorlevel 1 (
    echo [UYARI] GitHub CLI ^(gh^) bulunamadi; GitHub Release manuel olusturulmalidir.
) else (
    gh release view "v%NEW_VER%" >nul 2>&1
    if errorlevel 1 (
        gh release create "v%NEW_VER%" --title "v%NEW_VER%" --generate-notes --latest
        if errorlevel 1 (
            echo [UYARI] GitHub Release olusturulamadi; devam ediliyor...
        ) else (
            echo [OK] GitHub Release v%NEW_VER% olusturuldu!
        )
    ) else (
        echo [OK] GitHub Release v%NEW_VER% zaten mevcut.
    )
)
echo.

:deploy_remote
REM 7. Uzak Sunucu Deploy (truncgil_ubuntu -> filemangl.truncgil.com)
echo [7/7] filemangl.truncgil.com sunucusuna SSH ile baglanip canli deploy yapiliyor...
ssh truncgil_ubuntu "/home/truncgil/web/filemangl.truncgil.com/deploy.sh"
if errorlevel 1 (
    echo [HATA] filemangl.truncgil.com uzaktan deploy islemi basarisiz oldu!
    popd
    pause
    exit /b 1
)
echo [OK] filemangl.truncgil.com basariyla guncellendi!

echo.
echo ============================================================================
echo   TAMAMLANDI: filemangl@%NEW_VER% yayinlandi ve canliya alindi!
echo   Canli : https://filemangl.truncgil.com
echo   NPM   : https://www.npmjs.com/package/filemangl
echo   GitHub: https://github.com/umitunc/filemangl
echo ============================================================================
popd
pause
endlocal
