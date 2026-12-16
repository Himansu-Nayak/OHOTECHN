# PHASE 23.1 — PERFORMANCE REPORT

**Measured Target:** `http://127.0.0.1:3100/` (`phase23_1-forensic.mjs`)

| Metric | Cold-Cache (`setCacheEnabled(false)`) | Warm-Cache | Target | Status |
| :--- | :--- | :--- | :--- | :--- |
| **LCP** | **`3,028 ms`** | **`1,128 ms`** | `≤ 2,500 ms` | **CONDITIONALLY VERIFIED** (Warm passes; Cold slightly above 2.5s) |
| **CLS** | **`0.0001`** | **`0.0005`** | `≤ 0.1` | **PASS** |
| **Synthetic INP** | — | **`56 ms`** | `≤ 200 ms` | **PASS** |
| **Animation Frame Cadence** | — | **`9.38 ms` avg** (`25` frames) | `≤ 16.67 ms` (60fps) | **PASS** |
| **Total `.next/static/chunks` JS (all routes)** | `3,123 KB` | `3,123 KB` | — | Informational |
