# SpecCheck — Hardware Diagnostics & System Profiler

A responsive, high-density hardware diagnostics dashboard and system profiler built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion (`motion`)**.

Live deployment target: **`https://specs.webvi.be`**

---

## Features

- **System Overview & Telemetry Grid**: Workstation identity banner, 16-core CPU topology array (`AMD Ryzen 9 7950X`), 64 GB DDR5-6000 memory architecture (`DIMM_A1..B2`), discrete GPU & compute accelerator (`NVIDIA GeForce RTX 4090`), NVMe/SATA storage health, and dual-link Wi-Fi 7 / 10GbE / Bluetooth 5.4 networking.
- **7 Interactive Subsystem Views**: Switch smoothly between *System Overview*, *Processor & Silicon*, *Memory Architecture* (with bandwidth check), *NVMe & Storage*, *Network & Connectivity*, *Graphics & Compute*, and *Live Sensors* (real-time sparklines, category filtering, sampling rate selector, and pause/resume controls).
- **Multi-Profile & Live Browser Probe**: Switch between curated workstation profiles (`QUANTUM-WORKSTATION-X9`, `TITAN-COMPUTE-NODE-04`) or probe your own device's real CPU thread count, device memory, WebGL2 GPU renderer, and network uplink via browser APIs.
- **Diagnostics Certification Sheet**: Filterable subsystem audit table, collapsible low-level DMI / PCIe / TPM registers, clickable register inspector modal, and cryptographic profile verification.
- **Export & Print Suite**: Export reports directly via Print / Save as PDF, generated PNG diagnostic specshot, or raw JSON DMI payload.
- **Circular Light / Dark / Auto Theme Switcher**: One-click circular button cycling through Dark (`Moon`), Light (`Sun`), and System Auto (`Monitor`) with synchronized WebVibe footer branding.
- **Framer Motion Choreography**: Physics-based springs, shared-element active navigation pill (`layoutId`), animated telemetry gauges, staggered panel entrances, and OS `prefers-reduced-motion` compliance.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with semantic light/dark CSS custom properties
- **Motion**: Framer Motion (`motion/react`)
- **Icons**: Lucide React

---

## Local Development

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Start local dev server (http://localhost:3000)
npm run dev

# 3. Type-check
npm run lint

# 4. Build static bundle into ./dist
npm run build
```

---

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml` configured to automatically build and deploy `./dist` on every push to `main`:

1. Push this repository to GitHub.
2. Go to **Repository Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. (Optional) Under **Custom domain**, enter your subdomain (e.g. `specs.webvi.be`) and configure a `CNAME` DNS record pointing to `<your-github-username>.github.io`.
5. Push to `main` or trigger the **Build and Deploy to GitHub Pages** workflow manually from the **Actions** tab.

---

## Credits

Powered by **WebVibe** (`webvi.be`).
