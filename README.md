<p align="center">
  <img src="./assets/banner.png" alt="Smart Campus Digital Twin Banner" width="100%">
</p>

<h1 align="center">🏛️ Smart Campus Digital Twin</h1>

<p align="center">
  <strong>A futuristic, AI-powered ecosystem for real-time campus monitoring, visualization, and management.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/NestJS-11-E0234E?style=for-the-badge&logo=nestjs" alt="NestJS">
  <img src="https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma" alt="Prisma">
  <img src="https://img.shields.io/badge/Three.js-0.183-black?style=for-the-badge&logo=three.js" alt="Three.js">
  <img src="https://img.shields.io/badge/Cesium-1.139-FF6600?style=for-the-badge&logo=cesium" alt="Cesium">
  <br>
  <img src="https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python" alt="Python">
  <img src="https://img.shields.io/badge/FastAPI-1.0-009688?style=for-the-badge&logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/GraphQL-Apollo-E10098?style=for-the-badge&logo=graphql" alt="GraphQL">
  <img src="https://img.shields.io/badge/Redis-5.1-DC382D?style=for-the-badge&logo=redis" alt="Redis">
</p>

---

## 🌟 Overview

The **Smart Campus Digital Twin** is a cutting-edge platform designed to bridge the gap between physical campus infrastructure and digital management. By leveraging **3D Geospatial visualization**, **Machine Learning**, and **Real-time IoT data**, the system provides unparalleled insights into campus operations.

### Key Value Propositions:
- **Immersive Monitoring**: View campus buildings and terrain in high-fidelity 3D.
- **Predictive Analytics**: Forecast room occupancy and resource usage using AI.
- **Intelligent Operations**: Automated crowd detection and safety monitoring.
- **Interactive Assistance**: A specialized AI assistant to help students and staff navigate campus resources.

---

## 🚀 Core Features

### 🏢 1. 3D Geospatial Digital Twin
Powered by **CesiumJS** and **Three.js**, the platform provides a browser-based 3D environment for navigating the campus.
- Interactive building models with room-level detail.
- Real-time data overlays (temperature, occupancy, lighting).
- Terrain and geospatial context for accurate planning.

### <img src="./assets/ai-icon.png" width="30"> 2. AI-Powered Predictions
High-concurrency microservices built with **FastAPI** provide:
- **Occupancy Forecasting**: Predictive models for classroom and facility utilization.
- **Resource Management**: Optimal allocation based on historical trends.

### 👥 3. Vision & Crowd Detection
Real-time video analytics to ensure campus safety and efficient space usage:
- Automated crowd density estimation.
- Anomaly detection for campus security.

### 🤖 4. Interactive Smart Assistant
A custom-built chatbot integrated into the digital twin interface:
- Instant answers regarding building locations and room availability.
- Voice-enabled interactions for a seamless user experience.

---

## 🏗️ System Architecture

The project follows a modern microservices architecture designed for scalability and reliability.

```mermaid
graph TD
    User([User / Web Browser]) --> Frontend[Next.js Frontend]
    
    subgraph Core_Services
        Frontend --> API_Gateway[NestJS Backend]
        API_Gateway --> DB[(PostgreSQL / Prisma)]
        API_Gateway --> Cache[(Redis Cache)]
    end
    
    subgraph AI_Ecosystem
        API_Gateway --> AI_Services[FastAPI ML Services]
        AI_Services --> Prediction[Occupancy Model]
        AI_Services --> Vision[Crowd Detection]
        AI_Services --> Chatbot[AI Assistant Logic]
    end
    
    Frontend -.-> Maps[Cesium / Mapbox Tiles]
```

---

## 🛠️ Tech Stack Details

- **Frontend**: Next.js 15, React 19, TailwindCSS, Framer Motion, Lucide icons.
- **3D Engine**: CesiumJS, Three.js, React-Three-Fiber.
- **Backend**: NestJS (v11), GraphQL (Apollo), WebSockets (Socket.io).
- **Database**: PostgreSQL with Prisma ORM.
- **AI/ML Logic**: Python 3.10, FastAPI, Scikit-learn, OpenCV.
- **State/Caching**: Redis, ioredis.

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- PostgreSQL Instance
- Redis Server

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/MayankkChaurasia/smart-campus-digital-twin.git
   cd smart-campus-digital-twin
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Configure .env with DATABASE_URL
   npx prisma generate
   npm run start:dev
   ```

3. **AI Services Setup**
   ```bash
   cd ../ai-services
   python -m venv venv
   source venv/bin/activate # or venv\Scripts\activate on Windows
   pip install -r requirements.txt
   python main.py
   ```

4. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

---

## 🎨 Design Philosophy

The interface follows a **Dark Mode Premium** aesthetic, utilizing:
- **Glassmorphism**: Subtle translucent surfaces for UI overlays.
- **Neon Accents**: Cyan and Blue data visualizations for a futuristic feel.
- **Micro-animations**: Smooth transitions using Framer Motion.

---

<p align="center">
  Developed with ❤️ for the Smart Campus initiative.
</p>
