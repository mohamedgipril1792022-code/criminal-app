@echo off
setlocal enabledelayedexpansion
title pdf tools - Windows Reader - v9
echo pdf tools - Windows Reader : v9 (28-12-2026)
echo.
if not exist "%~dp0LensReader.cs" (
  echo Please EXTRACT the zip file first: right click - Extract All
  echo then open the new folder and run INSTALL.bat again.
  pause
  exit /b 1
)
set "DST=%LOCALAPPDATA%\pdf tools helper"
for /f "usebackq tokens=2,*" %%A in (`reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders" /v Desktop 2^>nul ^| find "Desktop"`) do call set "DSK=%%B"
if not defined DSK set "DSK=%USERPROFILE%\Desktop"
if exist "%USERPROFILE%\Desktop\pdf tools helper\" set "DST=%USERPROFILE%\Desktop\pdf tools helper"
if exist "%DSK%\pdf tools helper\" set "DST=%DSK%\pdf tools helper"
if not exist "%DST%\" mkdir "%DST%"
schtasks /End /TN "pdf tools reader" >nul 2>&1
taskkill /F /IM LensReader.exe >nul 2>&1
ping -n 3 127.0.0.1 >nul
if /i not "%~dp0"=="%DST%\" copy /y "%~dp0LensReader.cs" "%DST%\LensReader.cs" >nul
if not exist "%DST%\phone.html" copy /y "%~dp0phone.html" "%DST%\phone.html" >nul
cd /d "%DST%"
echo Folder: %DST%
set "FW=%WINDIR%\Microsoft.NET\Framework64\v4.0.30319"
set "WM=%WINDIR%\System32\WinMetadata"
if not exist "%FW%\csc.exe" (
  echo The Windows C# compiler was not found - send a photo of this window.
  pause
  exit /b 1
)
set REFS=/r:"%FW%\System.Management.dll" /r:"%FW%\System.Windows.Forms.dll" /r:"%FW%\System.Runtime.WindowsRuntime.dll"
for %%F in (System.Runtime.dll System.Threading.Tasks.dll System.IO.dll System.Runtime.InteropServices.WindowsRuntime.dll System.ObjectModel.dll System.Collections.dll) do if exist "%FW%\%%F" set REFS=!REFS! /r:"%FW%\%%F"
for %%W in (Windows.Foundation Windows.Media Windows.Graphics Windows.Storage Windows.Globalization) do set REFS=!REFS! /r:"%WM%\%%W.winmd"
if exist LensReader.new.exe del /f /q LensReader.new.exe
"%FW%\csc.exe" /nologo /utf8output /target:winexe /platform:x64 /optimize+ /codepage:65001 /out:LensReader.new.exe !REFS! LensReader.cs > build-log.txt 2>&1
type build-log.txt
if not exist LensReader.new.exe (
  echo.
  echo ===== BUILD FAILED - send a photo of this window =====
  if exist LensReader.exe schtasks /Run /TN "pdf tools reader" >nul 2>&1
  pause
  exit /b 1
)
move /y LensReader.new.exe LensReader.exe >nul
if errorlevel 1 (
  echo Could not replace the old reader. Restart Windows and run INSTALL.bat again.
  pause
  exit /b 1
)
echo BUILD OK >> build-log.txt
echo Build OK - installing... wait for the message.
start "" /wait LensReader.exe --install
echo.
echo ===== DONE - you can close this window =====
pause
