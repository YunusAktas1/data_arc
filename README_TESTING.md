# Testing Guide

Bu repo Playwright tabanli E2E, visual regression ve a11y test altyapisina sahiptir.

## Gereksinimler
- Node.js 18+
- npm

## Kurulum (Windows PowerShell)
```powershell
npm ci
npx playwright install chromium
```

## Test modu (Mock AI)
`/api/generate` mock yalnizca asagidaki durumda aktif olur:
- `TEST_MODE=1`
- `NODE_ENV!=production`

Production ortaminda mock devreye girmez.

PowerShell ile manuel calistirma:
```powershell
$env:TEST_MODE='1'
$env:NODE_ENV='test'
npm run start
```

Not: `playwright.config.js` icindeki `webServer.env` test kosumunda bu degerleri otomatik set eder.

## Komutlar
```powershell
npm run test:e2e
npm run test:visual
npm run test:a11y
npm run test:all
```

## Visual baseline guncelleme
```powershell
npx playwright test --grep "@visual" --update-snapshots
```

## Rapor acma
```powershell
npx playwright show-report
```

## Cikti klasorleri
- `playwright-report/`: HTML test raporu
- `test-results/`: fail screenshot, trace, diff ve diger artifactler
- `tests/__screenshots__/`: visual baseline snapshot dosyalari

## Fixture klasoru
`tests/fixtures/` altinda ornek dosyalar bulunur (json/csv/sql).
