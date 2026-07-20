# AyurTrace - Technical Documentation & System Architecture

AyurTrace is a state-of-the-art, decentralized traceability platform designed for Ayurvedic herbs and plants. By combining **Blockchain technology** for immutable logs, **TensorFlow.js** for client-side species identification, and a **Next.js frontend**, AyurTrace ensures complete provenance from harvest to the consumer.

---

## 🏗 System Architecture

The following diagram illustrates how the components of AyurTrace interact:

```mermaid
graph TD
    %% Frontend and client-side
    Client[Next.js App Router SPA / Mobile PWA] -->|Ethers.js / Wallet| Metamask[MetaMask Extension]
    Client -->|Local Inference| TFJS[TensorFlow.js Engine]
    Client -->|File Storage| IPFS[IPFS Nodes]
    
    %% Blockchain
    Metamask -->|Signed Transactions| EthNet[Ethereum / EVM Testnet]
    EthNet -->|Smart Contracts| SC[AyurTrace Ledger Contract]

    %% Real-time and Notification Services
    Client -->|API Requests| MetaWS[Meta API / WhatsApp Gateway]
    Client -->|Socket Connection| SocketServer[Socket.io WS Server]
    
    subgraph Client-Side Resources
        TFJS
        Client
        Metamask
    end
    
    subgraph Decentralized Ledger
        EthNet
        SC
    end
    
    subgraph External & Real-time API
        MetaWS
        SocketServer
    end
```

---

## 🖥️ Website Structure, Routing & Page Flows

Below is a detailed layout of the application's page routing hierarchy and navigation flows.

```mermaid
graph TD
    Home["Home Page (/) <br> Hero Showcase, Features, QR Tracker Lookup"]
    Login["Login Page (/login) <br> MetaMask Wallet Connection"]
    
    %% Main app routing
    Dashboard["Analytics Dashboard (/dashboard) <br> Recharts metrics, maps, anomaly feed"]
    Collect["Herb Collection Portal (/collect) <br> Camera input, TF.js image validation"]
    Process["Processing Panel (/process) <br> Quality inputs, drying records, lab entries"]
    Track["Traceability Scanner (/track) <br> QR Scanner, transaction trace lookup"]
    QRPortal["QR Generator Portal (/qr-portal) <br> Batch QR print & export options"]

    Home -->|Get Started| Login
    Home -->|Quick Search| Track
    Login -->|Authenticated Redirect| Dashboard
    
    Dashboard -->|Navigate| Collect
    Dashboard -->|Navigate| Process
    Dashboard -->|Navigate| Track
    Dashboard -->|Navigate| QRPortal
```

---

## 📐 Website Layouts & Wireframe Diagrams

This section outlines the UI layouts for the core pages of the AyurTrace application.

### 1. Real-time Analytics Dashboard Layout (`/dashboard`)
The dashboard is designed for high-level monitoring, displaying collection geography and metrics.

```mermaid
graph TB
    subgraph Dashboard Page Layout
        Navbar["Top Navigation (Logo, Language Switcher, Wallet Address)"]
        
        subgraph Summary Statistics Row
            Stat1["Total Harvested (Kg)"]
            Stat2["Active Batches"]
            Stat3["AI Confidence Avg"]
            Stat4["Lab Passing Rate %"]
        end
        
        subgraph Main View Area
            MapWidget["Interactive Map Widget (Leaflet) <br> Harvest coordinates pinned globally"]
            ChartWidget["Production Trends Chart (Recharts) <br> Line chart: Quantity vs. Date"]
        end

        subgraph Lower Activity Area
            AnomFeed["AI Anomaly Alerts Feed (Live) <br> High moisture warnings, location discrepancies"]
            RecentTx["Recent Blockchain Transactions <br> Transaction hashes, Block numbers"]
        end
    end

    Navbar --> SummaryStatisticsRow
    Navbar --> MainViewArea
    Navbar --> LowerActivityArea
```

### 2. Herb Collection Portal Layout (`/collect`)
The collection page provides a camera interface and client-side species classification.

```mermaid
graph TB
    subgraph Collection Portal Layout
        Nav["Top Navigation Bar"]
        
        subgraph Left Pane - Input Form
            FormInput1["Batch Identifier (Auto-generated UUID)"]
            FormInput2["Collector ID & Phone Number"]
            FormInput3["Geotag Status (Auto-fetched via GPS API)"]
            FormInput4["Weight (Kg) & Date"]
        end
        
        subgraph Right Pane - Camera & AI Engine
            CameraFeed["Active Camera Stream <br> Front/Back toggle"]
            TriggerBtn["Capture Photo Button"]
            AIResults["TensorFlow.js Inference Display <br> Species confidence, risk percentage"]
        end

        subgraph Bottom Controls
            SubmitBtn["Register Batch & Sign Transaction <br> (Triggers MetaMask confirmation)"]
        end
    end

    Nav --> LeftPane-InputForm
    Nav --> RightPane-Camera&AIEngine
    LeftPane-InputForm --> BottomControls
    RightPane-Camera&AIEngine --> BottomControls
```

---

## 🔄 Core Process Workflows

### 1. Batch Harvest & Collector Verification Workflow
```mermaid
sequenceDiagram
    autonumber
    actor Collector
    participant App as AyurTrace App
    participant AI as TensorFlow.js Service
    participant BC as Blockchain Service
    participant WA as WhatsApp Bot API

    Collector->>App: Initiate collection form
    Collector->>App: Take picture of herb via Camera API
    App->>AI: Send image tensor to AI Service
    AI->>AI: Run MobileNet / Custom Species ID Model
    AI-->>App: Return species name, confidence score, adulteration risk
    App->>Collector: Display AI prediction for confirmation
    Collector->>App: Approve data & submit batch
    App->>BC: Invoke createBatch() via Ethers.js
    BC->>App: Request wallet signature (MetaMask)
    App-->>BC: Signed tx hash & receipt
    App->>WA: Trigger WhatsApp Notification
    WA-->>Collector: Send WhatsApp message with QR Code & Batch ID
```

### 2. Processing & Quality Assessment
```mermaid
sequenceDiagram
    autonumber
    actor Lab as Lab Technician
    participant App as AyurTrace App
    participant BC as Blockchain Service

    Lab->>App: Scan QR Code on Batch Container
    App->>BC: Query batch info by TX Hash
    BC-->>App: Display current batch provenance
    Lab->>App: Input lab results (Heavy metals, Moisture %, DNA Auth)
    App->>BC: Sign lab certificate and register update on-chain
    BC-->>App: Blockchain confirm (Transaction receipt)
```

---

## 🛠 Technology Stack & Languages

AyurTrace is built on a modern, typed, and secure stack:

### Languages Used
- **TypeScript & JavaScript (ESNext)**: Used for the entire frontend application, React state management, service integrations, and client-side machine learning.
- **Solidity**: Used for writing the smart contracts running on the Ethereum Virtual Machine (EVM).
- **HTML5 & CSS3**: Core markup and styling structure (extended via Tailwind CSS).

### Core Frameworks & Libraries
- **Frontend Core**: Next.js 14 (App Router) & React 18
- **Styling & UI**: Tailwind CSS, Radix UI (Primitives), and Lucide React icons
- **Animations**: Framer Motion for smooth micro-interactions and route transitions
- **State Management & Querying**: Zustand (global store) & React Query (server-state synchronization)
- **Web3 Integration**: Ethers.js v6
- **AI/ML Engine**: TensorFlow.js
- **Real-Time Feed**: Socket.io & WebSocket protocols
- **Localisation**: React-i18next for multi-language support (English, Hindi, Tamil, Telugu)
- **Data Exporting**: jsPDF & ExcelJS for analytics reporting

---

## 💾 Technical Aspects & Implementation Details

### 1. Blockchain Service (`BlockchainService`)
Located at [blockchain.ts](file:///Users/mridulagarwal/Desktop/Ayur-Trace/lib/blockchain.ts), the service manages:
* **Wallet Connection**: Connects to the browser's Ethereum provider (`window.ethereum`) via `BrowserProvider` and retrieves the cryptographic signer.
* **Smart Contract Interface**: Binds ABI methods dynamically.
* **Data Structuring**:
  - Encodes coordinates (Latitude / Longitude) as integers (divided/multiplied by $10^6$) to bypass Solidity's lack of floating-point support.
  - Converts dates to Unix timestamps (seconds since epoch).
  - Handles gas calculation & awaits block inclusion (`tx.wait()`).

#### Solidity ABI Bindings:
```typescript
private getContractABI(): any[] {
  return [
    "function createBatch(string memory batchId, string memory herbName, ... ) external",
    "function getBatch(string memory transactionHash) external view returns ( ... )",
    "function verifyBatch(string memory transactionHash) external view returns (bool)",
    "event BatchUpdated(string indexed transactionHash, string batchId, uint256 timestamp)"
  ]
}
```

### 2. Client-Side AI Service (`AIService`)
Located at [ai-service.ts](file:///Users/mridulagarwal/Desktop/Ayur-Trace/lib/ai-service.ts), this handles model loading and execution on the GPU/CPU via the browser:
* **Preprocessing**: Transforms raw HTML image assets or file objects into a standard model input:
  1. Draws image to a temporary $224 \times 224$ canvas.
  2. Extracts raw image pixels using `tf.browser.fromPixels`.
  3. Divides values by $255.0$ to normalize inputs between `[0, 1]`.
  4. Expands tensor dimensions (`batched.expandDims(0)`) to add the batch dimension.
* **Species Identification**: Validates target species against expected Ayurvedic botanical names:
  * *Withania somnifera* (Ashwagandha)
  * *Curcuma longa* (Turmeric)
  * *Bacopa monnieri* (Brahmi)
  * *Azadirachta indica* (Neem)
  * *Ocimum sanctum* (Tulsi)
* **Anomaly Detection**: Evaluates incoming batch metrics client-side:
  - Validates if moisture levels are outside standard bounds ($5\% - 15\%$).
  - Detects location anomalies using geographical bounding circles.

### 3. WhatsApp Business Bot API
Located at [whatsapp-bot.ts](file:///Users/mridulagarwal/Desktop/Ayur-Trace/lib/whatsapp-bot.ts), the bot enables offline confirmation:
* Triggers event-based transactional notifications via Meta's Graph API.
* Generates localized messaging in Hindi, Tamil, Telugu, and English.
* Automates delivery of visual QR codes linking back to the batch verification portal.

---

## 📈 Performance & Scaling Best Practices

* **Lazy Component Initialization**: Web3, Leaflet Maps, and TensorFlow.js are dynamically imported only when required, improving the initial page load speed.
* **EVM Optimizations**: Structs are packed in Solidity to reduce gas footprint. Coordinates are converted to `uint256` scale values.
* **PWA Capability**: Offline service workers cache essential UI components, allowing collection records to be queued and submitted once internet connection is restored.
