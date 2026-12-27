@echo off
title #00 Hudson Software Studio - Public Storefront & Billing Gatekeeper (Port 3100)
cd /d "%~dp0"
echo ============================================================
echo   Hudson Software Studio — Storefront & Subscription Gate
echo   Public Storefront & Bundles:  http://localhost:3100
echo   Subscriber Portal (Paywall):  http://localhost:3100/portal
echo   Admin Billing & Leads Desk:   http://localhost:3100/admin
echo ============================================================
node server.mjs
pause
