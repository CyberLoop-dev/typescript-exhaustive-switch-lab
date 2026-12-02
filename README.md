<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:0F766E&height=170&section=header&text=TypeScript%20Exhaustive%20Switch%20Lab&fontSize=34&fontColor=F8FAFC&animation=fadeIn" width="100%" alt="Animated project header">
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=21&duration=2600&pause=700&color=2DD4BF&center=true&vCenter=true&width=760&lines=Make%20TypeScript%20unions%20exhaustive%20and%20explicit" alt="Animated project tagline">
</p>

<p align="center">
  <img src="https://img.shields.io/github/license/CyberLoop-dev/typescript-exhaustive-switch-lab?style=for-the-badge" alt="MIT license">
  <img src="https://img.shields.io/github/languages/top/CyberLoop-dev/typescript-exhaustive-switch-lab?style=for-the-badge" alt="Top language">
  <img src="https://img.shields.io/github/stars/CyberLoop-dev/typescript-exhaustive-switch-lab?style=for-the-badge" alt="GitHub stars">
  <img src="https://img.shields.io/github/last-commit/CyberLoop-dev/typescript-exhaustive-switch-lab?style=for-the-badge" alt="Last commit">
</p>

<p align="center">
  <img src="assets/mark.svg" width="190" alt="TypeScript Exhaustive Switch Lab project mark">
</p>

## 🧭 Overview

A small TypeScript project showing how discriminated unions narrow values and how a `never` helper makes missing switch cases visible during type checking.

## ✨ Features

- 🧭 Model several variants with a shared discriminant property.
- 🔎 Narrow each variant safely inside a switch statement.
- 🧱 Use `never` to make newly added variants trigger a compile-time error until handled.
- ⚙️ Run the demo and strict type check with simple npm scripts.

## 🖥️ Demo

There is no hosted demo. Run the project locally using the steps below; all examples are local and use sample data.

## 🚀 Quick Start

```bash
npm install
npm run demo
npm run check
```
Requires Node.js 18 or newer.

## 🧰 Tech Stack

- **TypeScript 5** — strict static type checking
- **tsx** — run the TypeScript example directly
- **Node.js 18+**

## 📁 Folder Structure

```text
package.json
tsconfig.json
src/index.ts
assets/mark.svg
README.md
LICENSE
.gitignore
```

## 🗺️ Roadmap

- 🧩 Add examples for nested discriminants and generic result types.
- 🧪 Add compile-fail fixtures for intentionally missing cases.
- 📦 Add a tiny interactive exercise mode.

## 🤝 Contributing

- 🧩 Open an issue describing the use case or a reproducible problem.
- 🔧 Keep changes focused and include clear run instructions.
- 📝 Update the documentation when behavior or commands change.

## 📄 License

Released under the MIT License. See [LICENSE](LICENSE).

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F766E,100:111827&height=100&section=footer&animation=fadeIn" width="100%" alt="Animated wave footer">
</p>
