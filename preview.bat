@echo off
rem Offline preview of the site: http://localhost:4000 with live reload, also reachable from the LAN (phone) on port 4000.
rem Ruby is not on the system PATH (the entry there is stale), so it is added here.
set "PATH=C:\Bin\Ruby40-x64\bin;%PATH%"
cd /d "%~dp0"
call bundle install
start "" http://localhost:4000
call bundle exec jekyll serve --livereload --host 0.0.0.0 --port 4000
pause
