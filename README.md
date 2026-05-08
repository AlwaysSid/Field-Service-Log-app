# 🛠️ Field Service Web App (ERPNext Integrated)

A lightweight **Field Service Management (FSM) web application** built to work alongside **ERPNext**, 
enabling technicians to handle service tickets, log work, and automatically update issues in real time.

---

## 🚀 Overview

This application acts as a **frontend interface for technicians**, 
connected to ERPNext via custom APIs. It simplifies field operations by allowing users to:

* Select customers and assigned issues
* Perform service tasks
* Calculate costs dynamically
* Log completed work
* Automatically close issues in ERPNext

---

## 🎯 Purpose

ERPNext provides powerful backend capabilities, but its interface is not always optimized for field technicians.

This app solves that by:

* Providing a **clean, task-focused UI**
* Reducing manual steps for technicians
* Ensuring **real-time synchronization** with ERPNext
* Enabling faster service logging and issue resolution

---

## 🔗 How It Integrates with ERPNext

The app communicates with ERPNext using REST APIs.

### 📡 Data Flow

1. **Fetch Data from ERPNext**

   * Customers
   * Employees
   * Issues (Open tickets)
   * Service Pricing

2. **User Interaction**

   * Technician selects customer, issue, and task
   * Adds material cost and distance

3. **Submit Action**

   * Sends service log data to backend
   * Backend creates a record in ERPNext (Field Service Log / Custom DocType)
   * Selected Issue is automatically updated to **Closed**

---

## ⚙️ Tech Stack

* **Frontend:** React (Vite)
* **Backend:** Node.js
* **API Communication:** Axios
* **ERP System:** ERPNext (via REST API)
* **Styling:** Custom CSS

---

## 🧩 Features

### ✅ Core Features

* Customer & Employee selection
* Issue-based workflow (linked to ERPNext Issues)
* Dynamic pricing from ERPNext
* Task selection (Installation / Maintenance / Repair)
* Custom task input
* Automatic total cost calculation
* Service log submission
* Auto-close issues after completion

---

### 🔒 Data Validation

* Required field validation
* Numeric validation for costs
* Task selection enforcement
* Prevent invalid submissions

---

### 💡 UX Enhancements

* Toast notifications (success/error)
* Real-time issue filtering by customer

---

## 📂 Project Structure

```text
service-app/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Toast.jsx
│   │   └── useToast.js
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js v18+
- ERPNext running via Docker
- npm

### Installation

**1. Clone the repo:**
```bash
git clone https://github.com/yourusername/service-app.git
cd service-app
```

**2. Setup backend:**
```bash
cd backend
npm install
cp .env.example .env
```

Fill in your `.env`:

**3. Setup frontend:**
```bash
cd frontend
npm install
cp .env.example .env
```

Fill in your `.env`:

### Running Locally

**Start backend:**
```bash
cd backend
node server.js
```

**Start frontend:**
```bash
cd frontend
npm run dev
```


## 🔄 Workflow

```text
Customer selects issue
        ↓
Technician performs service
        ↓
Enters cost details
        ↓
Clicks Submit
        ↓
Service Log created in ERPNext
        ↓
Issue marked as Closed
```

---

## 🙌 Acknowledgements

* ERPNext / Frappe Framework
* React ecosystem

---

## 💬 Contact

For questions or collaboration, feel free to reach out.

---
