# Phase 4 — Dependency Change Matrix

**Repository:** `C:\Users\himan\OneDrive\Desktop\oho_tech` (`feat/cashfree-company-identity-compliance`)  
**Backup Location:** `C:\Users\himan\oho_tech-phase4-backup\`  

---

## 1. Direct Dependency Changes (`package.json`)

| Package | Original Version | Integrated Version | Reason |
|---|---:|---:|---|
| `next` | `16.4.3` | `16.5.1` | Remediates 7 November 2026 Next.js advisories (`GHSA-pc58-hwjq-p385`, `GHSA-rhh4-g77r-r9qj`, `GHSA-vvgp-ww4w-46vf`, `GHSA-7qx7-33qx-rqx2`, `GHSA-mfr8-8qww-v76h`, `GHSA-vc7v-qv4w-wrv8`, `GHSA-f3mh-rxg3-f5g2`) |
| `eslint-config-next` | `16.4.3` | `16.5.1` | Aligned with `next@16.5.1` |
| `firebase` | `^12.19.0` | `^13.5.1` | Updates `@firebase/firestore` to resolve `@grpc/grpc-js` (`<= 1.13.5`) High advisories (`GHSA-m9gg-hp2v-232j`, `GHSA-f596-whhp-79r4`) |
| `react` | `19.2.8` | `19.2.8` | Unchanged (compatible with `next@16.5.1`) |
| `react-dom` | `19.2.8` | `19.2.8` | Unchanged (compatible with `next@16.5.1`) |

---

## 2. Key Transitive Security Updates (`package-lock.json`)

| Package | Original Version | Integrated Version | Advisories Resolved |
|---|---:|---:|---|
| `sharp` | `0.35.5` | `0.35.6` | Updated with `next@16.5.1` |
| `cross-spawn` | `7.0.6` | `7.1.2` | `GHSA-ghv9-86vm-4v8m`, `GHSA-m6qr-m48x-3xhh`, `GHSA-w3gc-668g-rf8f` (Critical) |
| `websocket-driver` | `0.7.5` | `0.8.3` | 8 DoS advisories (`<= 0.8.2`, Critical) |
| `re2js` | `2.8.6` | `2.11.0` | `GHSA-gg6h-894w-4m9c` (High) |
| `@grpc/grpc-js` | `1.9.16` | `1.14.7` | `GHSA-m9gg-hp2v-232j`, `GHSA-f596-whhp-79r4` (High) |
| `ws` (dev) | `8.22.0` | `8.23.2` | `GHSA-37g9-w4hg-h9qr` (High) |
| `minimatch` (dev) | `3.1.2` / `<= 11.0.7` | `3.1.5` / `11.0.8+` | `GHSA-g3hv-75wg-m249`, `GHSA-c859-jr93-m5j4` (Moderate) |
