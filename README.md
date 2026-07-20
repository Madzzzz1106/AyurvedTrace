# 🌿 AyurTrace

### Blockchain-Powered Botanical Traceability Platform

AyurTrace is a comprehensive, enterprise-grade supply chain traceability platform specifically engineered for Ayurvedic herbs. It enables complete provenance tracking from harvest to the consumer, combining Web3 trust, client-side Machine Learning, and real-time updates to guarantee botanical authenticity.

---

## 🗺️ System Overview & Technical Architecture

For complete system architectures, workflow sequences, code-level integration logic, and detailed specifications of the AI/Blockchain modules, see our comprehensive guide:

👉 **[Technical Documentation & Architecture Guide](TECHNICAL_DOCUMENTATION.md)**

---

## ✨ Features

### 1. 🔗 Real Blockchain Integration
* **MetaMask Connect**: Full integration with MetaMask wallets for authentication and transaction signing.
* **Ethers.js v6**: Robust connection handling to Ethereum and EVM-compatible testnets/mainnets.
* **Immutable Logs**: Smart contracts securely record batch creation, testing phases, and status updates.
* **Transaction Tracking**: Interactive ledger views for verifying transaction confirmations.

### 2. 📊 Advanced Data Visualization
* **Live Dashboards**: Interactive charts (Line, Bar, Pie) powered by **Recharts**.
* **Metrics Monitoring**: Tracking processing efficiency, yield forecasting, and quality grades in real time.
* **Geographical Distribution**: Interactive leaf-mapping (**Leaflet**) for visualizing collection locations.

### 3. 🧠 Embedded Client-Side AI/ML
* **TensorFlow.js**: In-browser classification models run species verification checks on device cameras.
* **Adulteration & Quality Prediction**: Predicts moisture and impurity indexes to grade raw ingredients.
* **Dynamic Anomaly Detection**: Warns technicians if metrics deviate from standards or geographical zones.

### 4. 💫 Premium Interface & Animations
* **Framer Motion**: Smooth, micro-interactive animations, page transitions, and card hovers.
* **Radix UI**: Fully accessible component primitives ensuring web standards.
* **Responsive Mobile-First PWA**: Built to be fully responsive on field devices with offline-first capabilities.

### 5. 💬 WhatsApp Business Bot
* **Auto-Notifications**: Automatic status alerts dispatched to collectors via WhatsApp API.
* **QR Dispatch**: Instantly generates and sends batch QR codes for scanning at transit hubs.

---

## 🛠️ Technology Stack

| Category | Technologies |
| :--- | :--- |
| **Core Frontend** | Next.js 14 (App Router), TypeScript, React 18 |
| **Styling** | Tailwind CSS, Framer Motion, Radix UI |
| **Web3** | Ethers.js v6, MetaMask API, Solidity |
| **AI/ML** | TensorFlow.js |
| **Database/WS** | Socket.io-client, React Query, Zustand |
| **Services** | Meta Graph API (WhatsApp Bot) |

---

## 📁 Project Structure

```
ayurtrace/
├── app/                    # Next.js App Router pages
│   ├── collect/           # Collection page with camera integration
│   ├── dashboard/         # Real-time dashboard
│   ├── process/           # Processing workflow
│   ├── track/             # Batch tracking with QR scanner
│   └── qr-portal/         # QR code generation
├── components/            # Reusable UI components
│   ├── analytics/         # Predictive analytics components
│   ├── animations/        # Framer Motion components
│   ├── camera/            # Camera capture components
│   ├── dashboard/         # Dashboard-specific components
│   ├── qr/                # QR scanner components
│   └── ui/                # Base UI components
├── lib/                   # Utility libraries & services
│   ├── ai-service.ts      # TensorFlow.js and ML predictions
│   ├── auth.tsx           # Authentication & RBAC contexts
│   ├── blockchain.ts      # Blockchain interface with Ethers.js
│   ├── i18n.ts            # Localisation configuration
│   └── whatsapp-bot.ts    # WhatsApp message integrations
└── public/                # Static assets & pre-trained ML models
```

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** v18+
* **npm** or **pnpm**
* A MetaMask wallet extension installed in your web browser.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/daksh777f/Ayur-Trace.git
   cd Ayur-Trace
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file at the root:
   ```env
   NEXT_PUBLIC_RPC_URL=your_ethereum_rpc_url
   NEXT_PUBLIC_CONTRACT_ADDRESS=your_smart_contract_address
   NEXT_PUBLIC_WS_URL=your_websocket_url
   WHATSAPP_API_KEY=your_whatsapp_api_key
   WHATSAPP_PHONE_NUMBER_ID=your_whatsapp_phone_number_id
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. **Access the application**
   Open your browser and navigate to [http://localhost:3000](http://localhost:3000).

---

## 🔧 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Docker Containerization
```bash
docker build -t ayurtrace .
docker run -p 3000:3000 ayurtrace
```

---

## 📄 License

This project is licensed under the MIT License - see the `LICENSE` file for details.
