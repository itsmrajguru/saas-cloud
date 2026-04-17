# Nebula Cloud ☁️

A professional SaaS-based storage controller that manages file segmentation, encryption, and HDFS-inspired distributed storage.

## 🚀 Features

- **Distributed Storage**: Simulates HDFS DataNodes on your local machine.
- **AES-256 Encryption**: Every file block is encrypted before storage.
- **Adaptive Chunking**: Automatically splits files into 1MB blocks for optimized distribution.
- **MongoDB Integration**: High-speed metadata indexing for file tracking.
- **Compact UI**: A modern, responsive single-page dashboard.

## 🛠️ Tech Stack

- **Frontend**: React, Tailwind CSS, Vite.
- **Backend**: Node.js, Express, Multer.
- **Database**: MongoDB (Mongoose).
- **Security**: Crypto (AES-256-CBC).

## 📥 Installation

1. **Clone the project**
   ```bash
   git clone [your-repo-link]
   ```

2. **Setup Backend**
   - Go to the `backend` folder.
   - Run `npm install`.
   - Create a `.env` file and add your `MONGODB_URI` and `ENCRYPTION_KEY`.
   - Start with `npm start`.

3. **Setup Frontend**
   - Go to the `frontend` folder.
   - Run `npm install`.
   - Start with `npm run dev`.

## 📡 LAN Instructions

To access the cloud from other devices on your Wi-Fi:
1. Find your Server IP (shown in the backend terminal when it starts).
2. Open `http://[YOUR-IP]:3000` on any device in the lab.

---
*Built for Secure Distributed Storage.*
