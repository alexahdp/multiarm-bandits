# Multi-Armed Bandit Experiment

A practical implementation of multi-armed bandit algorithms for recommendation systems. This project simulates user behavior and demonstrates how recommendation algorithms learn and optimize over time.

## Folders structure

```
multiarm-bandit-experiment/
├── recommender/              # Backend service (Node.js + Fastify)
│   ├── server.js            # Main server setup
│   ├── routes.js            # API endpoints and MAB logic
│   └── package.json
└── users-simulator/         # Frontend service (Next.js + React)
    ├── app/
    │   ├── components/      # Reusable UI components
    │   ├── layout.tsx       # App layout
    │   └── page.tsx         # Main simulation interface
    ├── package.json
    └── next.config.js
```

### Services Overview

**Recommender Service** (Port 3001)
- Implements multi-armed bandit algorithms
- Provides item recommendations via REST API
- Learns from user feedback to optimize future recommendations

**Users Simulator** (Port 3000)
- Simulates user behavior with configurable preferences
- Sends requests to recommender service
- Provides feedback based on user preference probabilities
- Visualizes recommendation results and algorithm performance

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd multiarm-bandit-experiment
   ```

2. **Install dependencies for both services**
   ```bash
   # Install recommender dependencies
   cd recommender
   npm install
   
   # Install users-simulator dependencies
   cd ../users-simulator
   npm install
   ```

3. **Start the services**
   
   **Terminal 1 - Start Recommender Service:**
   ```bash
   cd recommender
   npm run dev
   ```
   
   **Terminal 2 - Start Users Simulator:**
   ```bash
   cd users-simulator
   npm run dev
   ```

4. **Open the application**
   - Navigate to `http://localhost:3000` in your browser
   - The recommender API will be available at `http://localhost:3001`

## 🎮 How to Use

### 1. Configure User Preferences
- Adjust the preference sliders for each product (0-100%)
- Higher percentages mean higher likelihood of user "clicking" that item

### 2. Set Request Frequency
- Control how often the simulator sends requests (100ms - 5000ms intervals)

### 3. Run Simulation
- Click "Start Simulation" to begin
- The system will run 100 recommendation cycles
- Watch real-time statistics and see which items the algorithm learns to prefer

### 4. Analyze Results
- **Item Counts**: See how many times each item was clicked
- **Leader**: The most clicked item after 100 requests

## 🔄 How It Works

### The Learning Loop

1. **Request**: Users Simulator requests a recommendation
2. **Recommend**: Recommender service selects an item using MAB algorithm
3. **Simulate**: Frontend simulates user decision based on preferences
4. **Feedback**: Sends reward (1 = click, 0 = no click) back to recommender
5. **Learn**: Algorithm updates item statistics and improves future recommendations

## 📚 Learn More

- [Multi-Armed Bandit Problem](https://en.wikipedia.org/wiki/Multi-armed_bandit)
- [Exploration vs Exploitation](https://conceptually.org/concepts/explore-or-exploit)
- [Recommendation Systems](https://en.wikipedia.org/wiki/Recommender_system)
