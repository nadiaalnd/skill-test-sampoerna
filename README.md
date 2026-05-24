# QA Automation — SauceDemo E2E Testing

Framework pengujian end-to-end untuk aplikasi [SauceDemo](https://www.saucedemo.com/) menggunakan **Playwright**, **Gherkin (BDD)**, **Page Object Model**, dan **Allure Reports**.

---

## Teknologi

| Teknologi | Versi | Fungsi |
|---|---|---|
| [Playwright](https://playwright.dev/) | 1.44.0 | Browser automation engine |
| [playwright-bdd](https://vitalets.github.io/playwright-bdd/) | 7.3.0 | Jembatan Gherkin ↔ Playwright |
| [@cucumber/cucumber](https://cucumber.io/) | ^10.8.0 | Gherkin parser & step matcher |
| [allure-playwright](https://allurereport.org/) | ^2.15.1 | HTML test reporter |
| [allure-commandline](https://allurereport.org/) | ^2.29.0 | CLI untuk buka allure report |
| JavaScript (ES6 Modules) | Node 20+ | Bahasa utama |

---

## Struktur Project

```
qa-automation/
├── playwright.config.js          # Konfigurasi Playwright + BDD + Allure
├── package.json                  # Dependencies & npm scripts
├── .gitignore
├── scenarios_testing.json        # Sumber testcase (66 TC, 6 modul)
│
├── src/
│   ├── features/                 # Skenario Gherkin (.feature)
│   │   ├── auth.feature          # MODULE 1: Authentication (20 TC)
│   │   ├── inventory.feature     # MODULE 2: Inventory / Product List (7 TC)
│   │   ├── product_detail.feature# MODULE 3: Product Detail Page (6 TC)
│   │   ├── cart.feature          # MODULE 4: Shopping Cart (10 TC)
│   │   ├── checkout.feature      # MODULE 5: Checkout Flow (11 TC)
│   │   └── navigation.feature    # MODULE 6: Navigation & Menu (5 TC)
│   │
│   ├── pages/                    # Page Object Models (POM)
│   │   ├── BasePage.js           # Base class (navigate, getTitle)
│   │   ├── LoginPage.js          # Login form, error messages
│   │   ├── InventoryPage.js      # Product grid, sort, add to cart
│   │   ├── ProductDetailPage.js  # Product detail page actions
│   │   ├── CartPage.js           # Cart items, checkout, continue shopping
│   │   ├── CheckoutPage.js       # Checkout step 1 & 2, confirmation
│   │   └── NavigationPage.js     # Hamburger menu, nav links
│   │
│   └── tests/
│       └── steps/                # Gherkin Step Definitions
│           ├── auth.steps.js     # Steps untuk auth.feature
│           ├── inventory.steps.js# Steps untuk inventory.feature
│           ├── product_detail.steps.js
│           ├── cart.steps.js     # Steps untuk cart.feature
│           ├── checkout.steps.js # Steps untuk checkout.feature
│           └── navigation.steps.js
│
├── .features-gen/                # Auto-generated (jangan diedit)
│   └── src/features/             # Playwright test files dari bddgen
│
├── allure-results/               # Raw hasil test (input Allure)
├── allure-report/                # HTML report (output Allure)
└── test-results/                 # Screenshot/video/trace on failure
```

---

## Alur Kode (Code Flow)

```
[scenarios_testing.json]
        ↓  (dijadikan referensi skenario)
[src/features/*.feature]          ← Skenario Gherkin (bahasa manusia)
        ↓  npm run bddgen
[.features-gen/**/*.spec.js]      ← Test file Playwright (auto-generated)
        ↓  npm run test
[src/tests/steps/*.steps.js]      ← Step definitions (penghubung Gherkin ke Playwright)
        ↓  memanggil
[src/pages/*.js]                  ← Page Object Models (abstraksi halaman web)
        ↓  berinteraksi dengan
[Browser (Chromium / Mobile Chrome)]
        ↓  output
[allure-results/]                 ← Data mentah hasil test
        ↓  npm run report:generate
[allure-report/]                  ← HTML report interaktif
```

---

## Page Object Model (POM)

Setiap halaman web diabstraksikan menjadi class JavaScript. Ini memisahkan logika pengujian dari detail UI sehingga kode lebih mudah dimaintain.

### Hierarki POM

```
BasePage
├── LoginPage         → /
├── InventoryPage     → /inventory.html
├── ProductDetailPage → /inventory-item.html?id=X
├── CartPage          → /cart.html
├── CheckoutPage      → /checkout-step-one.html, /checkout-step-two.html, /checkout-complete.html
└── NavigationPage    → Hamburger menu (overlay, semua halaman)
```

### Prinsip yang Diterapkan
- **Locators dideklarasikan di constructor** menggunakan `data-test` attribute sebagai prioritas utama
- **Satu method = satu aksi** (tidak ada logika assertion di dalam POM)
- **Tidak ada komentar berlebihan** — nama method sudah cukup deskriptif

---

## Test Scenarios

| Modul | TC Count | File |
|---|---|---|
| MODULE 1 — Authentication | 20 | `auth.feature` |
| MODULE 2 — Inventory / Product List | 7 | `inventory.feature` |
| MODULE 3 — Product Detail Page | 6 | `product_detail.feature` |
| MODULE 4 — Shopping Cart | 10 | `cart.feature` |
| MODULE 5 — Checkout Flow | 11 | `checkout.feature` |
| MODULE 6 — Navigation & Menu | 5 | `navigation.feature` |
| **Total** | **59 aktif + 1 @skip** | |

> `NAV-005` (session auto-expiry 10 menit) ditandai `@skip` karena tidak praktis diautomasi dengan real idle time.

---

## Cara Instalasi

```bash
# 1. Install semua dependencies
npm install

# 2. Install Playwright browser binaries
npx playwright install chromium
```

---

## Cara Menjalankan Test

### Menjalankan Semua Test (Desktop + Mobile)
```bash
npm run test
```

### Hanya Desktop (Chromium)
```bash
npm run test:web
```

### Hanya Mobile (Pixel 7 Emulation)
```bash
npm run test:mobile
```

### Jalankan + Generate + Buka Report Allure (All-in-One)
```bash
npm run test:report
```

---

## Cara Melihat Allure Report

```bash
# Generate report dari hasil test
npm run report:generate

# Buka report di browser
npm run report:open
```

---

## Konfigurasi Browser

Didefinisikan di [`playwright.config.js`](./playwright.config.js):

| Project | Device | Keterangan |
|---|---|---|
| `chromium-desktop` | Desktop Chrome | Full browser viewport |
| `chrome-mobile` | Pixel 7 (emulation) | Mobile viewport + user-agent |

### Konfigurasi Failure Handling
- **Screenshot**: Diambil otomatis jika test gagal
- **Video**: Direkam dan disimpan jika test gagal
- **Trace**: Playwright trace disimpan jika test gagal (bisa dibuka dengan `npx playwright show-trace`)

---

## User Accounts (SauceDemo)

| Username | Password | Karakteristik |
|---|---|---|
| `standard_user` | `secret_sauce` | User normal, semua fitur berfungsi |
| `locked_out_user` | `secret_sauce` | Login ditolak |
| `problem_user` | `secret_sauce` | Gambar produk rusak, sort tidak berfungsi |
| `performance_glitch_user` | `secret_sauce` | Login lambat (>3 detik) |
| `error_user` | `secret_sauce` | Add to cart gagal |
| `visual_user` | `secret_sauce` | Layout berbeda dari standard |

---

## npm Scripts

| Script | Perintah | Fungsi |
|---|---|---|
| `npm run bddgen` | `npx bddgen` | Compile `.feature` → `.spec.js` |
| `npm run test` | `bddgen + playwright test` | Jalankan semua test |
| `npm run test:web` | `bddgen + playwright test --project=chromium-desktop` | Test desktop saja |
| `npm run test:mobile` | `bddgen + playwright test --project=chrome-mobile` | Test mobile saja |
| `npm run report:generate` | `npx allure generate` | Generate HTML report |
| `npm run report:open` | `npx allure open` | Buka report di browser |
| `npm run clean` | Node cleanup script | Hapus folder hasil test lama |
| `npm run test:report` | Semua sekaligus | Clean → Test → Report → Open |
