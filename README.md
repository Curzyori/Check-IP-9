# Check IP — Know Your IP, Instantly.

Check IP is a very fast, simple, and beautiful web tool to check your public IP address. It instantly shows your IP, location (city, region, country), ISP (Internet Service Provider), and timezone.

Aplikasi web Check IP ini sangat cepat, simpel, dan indah untuk mengecek IP address publik kamu. Aplikasi ini langsung menampilkan IP, lokasi (kota, wilayah, negara), ISP, dan zona waktu.

---

## 🎯 Problem
Sometimes, we need to check our public IP address or location quickly. However, most IP checker websites are:
- ❌ **Very slow** to load.
- ❌ **Full of ads** (banyak iklan mengganggu).
- ❌ **Complicated** and hard to read.
- ❌ **Tracking** your data.

## 🚀 Solution
Check IP solves this by providing:
- ✅ **Super fast loading** (sangat cepat).
- ✅ **Ad-free** (tanpa iklan).
- ✅ **Minimalist & Clean Terminal Design** (tampilan minimalis ala hacker/terminal).
- ✅ **Secure proxy API** (aman, IP diproses lewat server-side Next.js).

---

## ✨ Features
- **Auto IP Detection:** Instantly detects your IP when the page loads (Otomatis mendeteksi IP saat halaman dibuka).
- **Details Info Grid:** Shows Country (with flag emoji), City, Region, ISP / Org, Timezone, and IP Version.
- **Easy Copy IP:** Copy your IP address to clipboard in one click with a nice animated confirmation.
- **Animated Refresh:** Refresh your IP details anytime with a smooth spinning animation.
- **Beautiful Loading Skeleton:** Nice skeleton placeholders while fetching data.
- **Error Handling:** Shows a clear error state with a "Try Again" button if you lose internet.
- **100% Responsive:** Looks great on mobile phones, tablets, and desktops.

---

## 🖼️ Demo & Preview
- **Live Demo:** [https://checkip.curzy.my.id](https://checkip.curzy.my.id)
- **Design Style:** Terminal Dark (#0a0a0a) with Neon Green Accent (#00ff88)

![Check IP Dashboard Preview](public/dashboard.png)

---

## 🛠️ Tech Stack & Reasons (Mengapa Memakai Tech Stack Ini)
- **Next.js 14 (App Router) & TypeScript** — Chosen because it is super fast, handles SEO easily, and lets us build secure API routes on the server side (agar API key/origin tersembunyi).
- **Tailwind CSS** — Allows us to build beautiful, responsive, and consistent dark-mode design systems very quickly without writing raw CSS.
- **Lucide React** — For clean, lightweight, and modern terminal-like icons.
- **ipapi.co API** — A reliable, fast, and free API to get detailed IP geolocation data without needing complex setups.

---

## 🚀 Getting Started (Cara Menjalankan di Lokal)

Follow these simple steps to run this project on your computer:

### 1. Clone this repository
```bash
git clone https://github.com/Curzyori/Check-IP-9.git
cd Check-IP-9
```

### 2. Install all dependencies (Install package pendukung)
```bash
npm install
```

### 3. Run the development server (Jalankan server lokal)
```bash
npm run dev
```

### 4. Open in your browser
Open your browser and go to [http://localhost:3000](http://localhost:3000) to see the app!

---

## 📖 How to Use (Cara Menggunakan)
1. Just open the website! Your IP details will load automatically.
2. Click **"Copy IP"** button (green button) to copy your IP. The button will change to **"Copied!"** for 2 seconds.
3. Click **"Refresh"** button to load your IP details again.
4. If you have no internet, you will see a **"Connection Failed"** card. Just click **"Try Again"** once your internet is back.

---

## 🛠️ Configuration
This project uses zero configuration! It works out-of-the-box (langsung jalan tanpa ribet setup database atau API key).

---

## 🗺️ Roadmap (Rencana Masa Depan)
- [ ] Add custom IP search (bisa cari informasi IP milik orang lain).
- [ ] Light mode toggle (opsi tema terang).
- [ ] Export IP details as a JSON or TXT file (bisa download info IP).

---

## 📄 License
This project is open-source and licensed under the **MIT License**.

---

## ✍️ Credits & Contact
- **Developer:** Curzy
- **Website:** [curzy.my.id](https://curzy.my.id/)
- **GitHub:** [@Curzyori](https://github.com/Curzyori)

---
*If you like this project, please give it a ⭐ on GitHub! Terima kasih!*
