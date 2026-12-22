# VencerLab v4.0

**VencerLab** is a self-contained, offline-ready Progressive Web App (PWA) for precision perfume formulation — designed for mobile and desktop, GitHub Pages hosting, and Android APK packaging via PWABuilder.

## Features
- **Formulation Studio (`Racik`)**: Top / Middle / Base pyramid bar, 0.01 g / mL / drops 3-way synchronization, holdable `+/-` steppers, solvent & DPG auto-balance, cumulative weighing mode, Mode Hide (recipe privacy), and IFRA 51st Cat. 4 quick guidance.
- **5 Lab Calculators (`Kalkulator`)**:
  1. Basic Lab Calculator (safe parser, `%`, parentheses, history tape)
  2. Dilution Calculator ($C_1 V_1 = C_2 V_2$ with density & drops/mL)
  3. Unit Converter (`g` ↔ `mL` ↔ `drops` ↔ `fl oz` ↔ `%`)
  4. Cost, Margin & HPP Calculator (per bottle, per mL, batch capital & profit)
  5. Pyramid Ratio Balancer (1-tap apply to `Racik`)
- **12 Unique & Cute Themes + Custom Theme Builder**: Vencer Noir, Sakura Milk, Matcha Latte, Lavender Cloud, Honey Butter, Ocean Jelly, Strawberry Soda, Taro Boba, Cyber Mint, Paper Apothecary, Peach Sorbet, Midnight Oud — plus live custom color pickers, roundness slider, background patterns, and font styles.
- **8 Instant Languages**: Bahasa Indonesia, English, 日本語, 한국어, 简体中文, العربية (automatic RTL), Français, and Español.
- **Recipes & Linked Accords (`Resep`)** + **Maceration Batch Tracker (`Tracker`)** + **Pipette Calibration & JSON Backup (`Setelan`)**.

## Folder Structure
```text
VencerLab/
├── index.html
├── manifest.json
├── sw.js
├── README.md
├── vencerlab-icons/
│   ├── icon-192.png
│   ├── icon-192-2.png
│   ├── icon-512.png
│   └── icon-maskable-512.png
└── screenshots/
    ├── screenshot-mobile.png
    └── screenshot-wide.png
```

## Deploy to GitHub Pages & Build APK
1. Upload the contents of this folder to the root of your `main` branch (`SHUNSHUN-arch/VencerLab`).
2. Enable **Settings → Pages → Deploy from branch (`main`, `/ (root)`)**.
3. Wait for the green checkmark in **Actions**, then open `https://shunshun-arch.github.io/VencerLab/` in **PWABuilder** to generate your signed Android APK.

*© 2026 VencerLab. Built-in IFRA numbers are quick Cat. 4 references only — always verify official supplier IFRA certificates.*
