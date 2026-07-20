# 🌿 AyurTrace

### Enterprise-Grade Blockchain & AI Traceability for Ayurvedic Herbs

AyurTrace is a state-of-the-art decentralized supply chain traceability platform specifically engineered for Ayurvedic herbs, botanicals, and traditional formulations. By combining **EVM Smart Contracts** for immutable ledgers, **TensorFlow.js** for client-side species identification, and real-time alerts via **WhatsApp integration**, AyurTrace ensures complete provenance from harvest in the fields to the end consumer.

---

## 🗺️ System Overview & Technical Architecture

For complete system architectures, workflow sequences, code-level integration logic, and detailed specifications of the AI/Blockchain modules, see our comprehensive guide:

👉 **[Technical Documentation & Architecture Guide](TECHNICAL_DOCUMENTATION.md)**

---

## 🔍 Key Challenges Solved

Traditional Ayurvedic supply chains suffer from critical visibility gaps. AyurTrace directly solves these through technology:
* **Botanical Adulteration**: Raw materials are often mixed with inferior species. In-browser AI models verify species identity instantly during collection.
* **Lack of Origin Proof**: Raw materials are hard to trace to their geographical source. Geo-tagging pins exact GPS coordinates of harvest onto the blockchain ledger.
* **Altered Lab Certificates**: Quality certificates are frequently forged. AyurTrace seals test metrics (moisture, ash content, heavy metals) immutably on-chain.
* **Information Disconnect**: Farmers and collectors lack access to computers. A low-bandwidth WhatsApp Bot sends batch updates and QR codes directly to their mobile devices.

---

## 👥 Stakeholder & User Modules

The platform is designed with specialized interfaces optimized for each actor in the supply chain:

### 1. 🚜 The Herb Collector (Farmer / Gatherer)
* **Access**: Mobile Web PWA interface.
* **Core Tasks**: Initiates a batch, geotags the collection location, specifies weights, and takes herb photographs.
* **AI Assistance**: Runs local TensorFlow.js inference to confirm species identity.
* **Receipt**: Automatically receives a WhatsApp message with the transaction confirmation and a unique batch QR code.

### 2. 🏭 The Processor (Drying & Processing Centers)
* **Access**: Warehouse desktop or tablet view.
* **Core Tasks**: Scans batch QR codes to log arrival, inputs processing status (e.g., drying method, grinding parameter, storage temperature).
* **Provenance**: Updates the tracking timeline on-chain.

### 3. 🧪 The Lab Technician (Quality Assurance)
* **Access**: Secure laboratory dashboard.
* **Core Tasks**: Inspects batch samples and uploads laboratory assays (e.g., active compound percentage, heavy metals pass/fail status, pesticide residue, DNA authentication).
* **Blockchain Seal**: Signs the chemical profile cryptographically.

### 4. 📈 The Admin / Supervisor
* **Access**: Multi-pane analytics dashboard.
* **Core Tasks**: Monitors system metrics (yield forecasting, collection heatmaps, quality statistics) and manages Role-Based Access Control (RBAC).

### 5. 🛍️ The Consumer
* **Access**: Public verification portal (no login or wallet required).
* **Core Tasks**: Scans the QR code on retail packaging to view the complete interactive timeline from field to shelf, including lab passing status and transaction receipts.

---

## 🛠️ Technology Stack

| Layer | Component | Description |
| :--- | :--- | :--- |
| **Frontend Frame** | Next.js 14 & React 18 | App Router architecture, TypeScript static typing. |
| **Styling & Motion** | Tailwind CSS & Framer Motion | Modern dark-themed dashboard, smooth micro-interactions, responsive screens. |
| **Decentralized Ledger** | Ethers.js v6 & MetaMask | Integrates MetaMask to handle wallet signatures and write records to smart contracts. |
| **Machine Learning** | TensorFlow.js | Client-side image classification and grading running directly in the browser. |
| **Real-time Engine** | Socket.io-client & Zustand | Live tracking of batch state changes and global state management. |
| **External Service** | Meta Business Cloud API | Dispatches automated notifications and QR codes over WhatsApp. |

---

## 📁 Project Structure

```
ayurtrace/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication & JWT handler
│   ├── collect/           # Collection page with camera integration
│   ├── dashboard/         # Real-time dashboard
│   ├── process/           # Processing workflow
│   ├── track/             # Batch tracking with QR scanner
│   └── qr-portal/         # QR code generation
├── components/            # Reusable UI components
│   ├── analytics/         # Predictive analytics charts (Recharts)
│   ├── animations/        # Framer Motion components
│   ├── camera/            # WebRTC Camera capture components
│   ├── dashboard/         # Dashboard panels
│   ├── qr/                # QR scanner components (react-qr-scanner)
│   └── ui/                # shadcn/ui components (Radix primitives)
├── lib/                   # Utility libraries & services
│   ├── ai-service.ts      # TensorFlow.js and ML predictions
│   ├── auth.tsx           # Authentication & RBAC contexts
│   ├── blockchain.ts      # Blockchain interface with Ethers.js
│   ├── i18n.ts            # Localisation configuration (i18next)
│   └── whatsapp-bot.ts    # WhatsApp message integrations
└── public/                # Static assets & pre-trained ML models
```

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** v18+
* **npm** or **pnpm**
* MetaMask wallet extension installed in your web browser.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Madzzzz1106/AyurvedTrace.git
   cd AyurvedTrace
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
