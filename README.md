# High-Scale Energy Ingestion Engine

## Executive Summary
This project implements a high-scale backend system designed to ingest, validate, and analyze telemetry data from Smart Meters and EV Fleets. It addresses the "write-heavy" nature of 10,000+ devices reporting every minute while maintaining sub-second read performance for analytical queries.

## 🏗 System Architecture

### 1. The "Hot vs. Cold" Data Strategy
To meet the requirement of handling massive write volume without degrading read performance, I implemented a split-storage strategy using PostgreSQL:

* **Cold Store (Readings Tables):** Optimized for high-throughput writes.
    * *Strategy:* Append-Only (`INSERT`).
    * *Use Case:* Audit trails, historical reporting, and long-term analytics.
    * *Indexing:* Composite indices on `(deviceId, timestamp)` to prevent full table scans during time-series queries.
* **Hot Store (Status Tables):** Optimized for instant "Current State" access.
    * *Strategy:* Atomic Updates (`UPSERT`).
    * *Use Case:* Real-time dashboards needing the latest SoC or Voltage without scanning millions of history rows.
    * *Benefit:* Reduces the lookup complexity from O(N) to O(1) for live status.

### 2. Polymorphic Ingestion Layer
The ingestion service handles two distinct data streams via a unified pattern but separates them at the persistence layer to maintain strict schema validation (AC vs. DC fields).

## 🚀 Getting Started

### Prerequisites
* Node.js (v16+)
* Docker & Docker Compose

### Installation & Running
1.  **Clone the repository**
    ```bash
    git clone <repo-url>
    cd energy-ingestion-engine
    ```

2.  **Start the Database**
    Spin up the PostgreSQL container:
    ```bash
    docker-compose up -d
    ```

3.  **Install Dependencies**
    ```bash
    npm install
    ```

4.  **Run the Application**
    ```bash
    npm run start:dev
    ```

## 🔌 API Endpoints

### 1. Ingest Smart Meter Data
* **POST** `/ingestion/meter`
* **Payload:**
    ```json
    {
      "meterId": "meter-001",
      "kwhConsumedAc": 120.5,
      "voltage": 230,
      "timestamp": "2026-02-09T10:00:00Z"
    }
    ```

### 2. Ingest EV Vehicle Data
* **POST** `/ingestion/vehicle`
* **Payload:**
    ```json
    {
      "vehicleId": "ev-tesla-01",
      "soc": 85.5,
      "kwhDeliveredDc": 105.2,
      "batteryTemp": 32.1,
      "timestamp": "2026-02-09T10:00:00Z"
    }
    ```

### 3. Analytics (Performance Report)
Returns a summary of the last 24 hours for a specific vehicle.
* **GET** `/analytics/performance/:vehicleId`
* **Response:**
    ```json
    {
      "vehicleId": "ev-tesla-01",
      "period": "Last 24 Hours",
      "totalEnergyConsumedAc": 116.89,
      "totalEnergyDeliveredDc": 105.2,
      "efficiencyRatio": "0.90",
      "averageBatteryTemp": 32.1
    }
    ```

## 🧪 Technical Choices & Assumptions
* **NestJS:** Chosen for its modular architecture and native TypeScript support.
* **TypeORM:** utilized for object-relational mapping, ensuring type safety across database interactions.
* **Efficiency Calculation:** In the absence of a direct Meter-to-Vehicle mapping table, the AC consumption is estimated based on the standard physics thesis (DC / 0.9) to demonstrate the efficiency ratio logic.