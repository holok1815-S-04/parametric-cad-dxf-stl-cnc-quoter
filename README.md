# Parametric 3D CAD (`.DXF` / `.STL` / `.SVG`) & Instant CNC Quoter Engine

[![Live 3D Interactive Demo](https://img.shields.io/badge/Live_3D_Demo-Try_in_Browser-10b981?style=for-the-badge)](https://holok1815-s-04.github.io/engineering-demos/#cad)
[![Get Full Commercial Engine on Gumroad](https://img.shields.io/badge/Gumroad-Get_Full_Commercial_Engine_($39)-ff90e8?style=for-the-badge)](https://holok.gumroad.com/l/zgzmw)

Zero-dependency JavaScript/TypeScript **parametric fabrication & instant BOM quoting engine** built for **custom CNC machining job shops, fiber/CO2 laser cutting storefronts (SendCutSend-style configurators), 3D-printing portals, and Shopify / WooCommerce custom part builders**.

> 🎁 **Early-Bird Launch Offer**: Download the **Full Commercial JS/TS Source Engine** on Gumroad (**[https://holok.gumroad.com/l/zgzmw](https://holok.gumroad.com/l/zgzmw)**) and apply promo code **`LAUNCH30`** at checkout for **30% OFF** (first 10 shops/agencies).

---

## ⚡ Interactive 3D CAD & Instant Download Demo

Rotate the isometric 3D part live in your browser and export real millimeter `.DXF`, `.STL`, and `.SVG` blueprints with zero server round-trips:

- **Live Browser Configurator**: **[https://holok1815-s-04.github.io/engineering-demos/#cad](https://holok1815-s-04.github.io/engineering-demos/#cad)**
- **Full Commercial Production Engine (`.zip`)**: **[https://holok.gumroad.com/l/zgzmw](https://holok.gumroad.com/l/zgzmw)**

---

## 🏗️ Fabrication Pipeline

```mermaid
flowchart LR
  A["Customer Dimensions (mm) + Material + Qty"] --> B["Constraint Normalizer"]
  B --> C["AutoCAD R12 .DXF (CUT_OUTER / DRILL_HOLES)"]
  B --> D["Watertight 3D .STL Mesh"]
  B --> E["1:1 Millimeter Laser .SVG"]
  B --> F["Instant BOM Weight & Tiered Batch Quote"]
```

---

## 📦 Community Starter vs. Pro Commercial Engine

| Feature | Community Starter (This Repo) | Pro Commercial Engine ([Gumroad](https://holok.gumroad.com/l/zgzmw)) |
| :--- | :---: | :---: |
| 1:1 millimeter `.SVG` outer plate preview | ✅ | ✅ |
| Basic fillet-corrected net volume (`cm³`) | ✅ | ✅ |
| **AutoCAD R12 `.DXF` generator (`$INSUNITS=4` mm, `CUT_OUTER` / `CUT_INNER` / `DRILL_HOLES` layers)** | — | ✅ |
| **Watertight 3D `.STL` triangulated solid mesh exporter with outward normals** | — | ✅ |
| **Parametric corner bolt patterns (`0 / 2 / 4` holes) + center bore cutout clamping** | — | ✅ |
| **Multi-material BOM matrix (6061-T6 Aluminum, SUS304 Stainless, Cast Acrylic, Carbon PETG)** | — | ✅ |
| **Automatic setup amortization, per-hole drilling fee & tiered batch discounts (`10+`, `50+` pcs)** | — | ✅ |
| **Commercial client-delivery & SaaS embedding license** | — | ✅ |

---

## 🚀 Quickstart (Community Starter)

Requires **Node.js 18+** (zero external dependencies — runs identically in browsers, Cloudflare Workers, Vercel Edge, and Node):

```bash
git clone https://github.com/holok1815-S-04/parametric-cad-dxf-stl-cnc-quoter.git
cd parametric-cad-dxf-stl-cnc-quoter
npm test
npm run demo
```

### Get the Full Commercial `.DXF` / `.STL` / `.SVG` & BOM Quoter Kit

👉 **[Download on Gumroad (`https://holok.gumroad.com/l/zgzmw`)](https://holok.gumroad.com/l/zgzmw)** *(Use code **`LAUNCH30`** for 30% off)*.

---

## 🔗 Related Developer Kits by `@holok1815-S-04`

- **[OpenAPI 3.0 to Model Context Protocol (MCP) Server Compiler](https://holok.gumroad.com/l/eakxjv)** — Turn any REST OpenAPI spec into a standalone JSON-RPC 2.0 MCP server for Claude, Cursor, Gemini, and Antigravity.
- **[Apify Store Commercial Scrapers & Monitors](https://apify.com/fluffy_propeller)** — Automated Shopify competitor price/stock monitors, B2B e-commerce lead scrapers, and WCAG 2.2 AA compliance scanners.

---

## 🇯🇵 日本語版パッケージ（BOOTH公式ショップ · 日本円決済対応）
日本語導入ドキュメント（README_JA.md）同梱の商用利用可能フルパッケージは **BOOTH** でもお求めいただけます：
👉 **[【商用可】3D CAD / DXFレーザー加工・STL 自動見積もりWebウィジェット v2.0 (¥2,980 JPY)](https://holok-dev.booth.pm/items/9329031)**
