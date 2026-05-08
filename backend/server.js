const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   🔹 CONFIG
   ========================= */

const PORT = process.env.PORT || 3000;
const ERP_URL = process.env.ERPNEXT_URL;
const API_KEY = process.env.ERPNEXT_API_KEY;
const API_SECRET = process.env.ERPNEXT_API_SECRET;

const headers = {
  Authorization: `token ${API_KEY}:${API_SECRET}`,
  "Content-Type": "application/json"
};


/* =========================
   🔹 FETCH CUSTOMERS
   ========================= */

app.get("/customers", async (req, res) => {
  try {
    const response = await axios.get(
      `${ERP_URL}/api/resource/Customer`,
      { headers }
    );

    res.json(response.data.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send("Error fetching customers");
  }
});


/* =========================
   🔹 FETCH EMPLOYEES
   ========================= */

app.get("/employees", async (req, res) => {
  try {
    const response = await axios.get(
      `${ERP_URL}/api/resource/Employee`,
      { headers }
    );

    res.json(response.data.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send("Error fetching employees");
  }
});


/* =========================
   🔹 FETCH ISSUES (ONLY OPEN)
   ========================= */

app.get("/issues", async (req, res) => {
  try {
    const response = await axios.get(
      `${ERP_URL}/api/resource/Issue`,
      {
        headers,
        params: {
          fields: JSON.stringify(["name", "subject", "customer", "status"]),
          filters: JSON.stringify([["status", "=", "Open"]])
        }
      }
    );

    res.json(response.data.data);
  } catch (err) {
    console.error("ISSUE ERROR:", err.response?.data || err.message);
    res.status(500).send("Error fetching issues");
  }
});


/* =========================
   🔹 DYNAMIC PRICING (FIXED)
   ========================= */

app.get("/pricing", async (req, res) => {
  try {
    const response = await axios.get(
      `${ERP_URL}/api/resource/Service Pricing`,
      {
        headers,
        params: {
          fields: JSON.stringify(["*"]) 
        }
      }
    );

    const records = response.data.data;

    if (!records.length) {
      return res.json({ pricing: {}, lastUpdated: null });
    }

    const data = records[0];

    const cleaned = {};

    for (let key in data) {
      const value = data[key];

      if (
        value !== null &&
        value !== "" &&
        !isNaN(value) &&
        !["idx", "docstatus"].includes(key)
      ) {
        cleaned[key] = Number(value);
      }
    }

    res.json({
      pricing: cleaned,
      lastUpdated: data.modified
    });

  } catch (err) {
    console.error("PRICING ERROR:", err.response?.data || err.message);
    res.status(500).send("Error fetching pricing");
  }
});

/* =========================
   🔹 CREATE FIELD SERVICE LOG
   ========================= */

app.post("/log", async (req, res) => {
  try {
    const response = await axios.post(
      `${ERP_URL}/api/resource/Field Service Log`,
      {
        client_id: req.body.client_id,
        service_id: req.body.service_id,
        employee_id: req.body.employee_id,
        work_done: req.body.work_done,
        total_cost: req.body.total_cost,
        issue: req.body.issue
      },
      { headers }
    );

    res.json(response.data);
  } catch (err) {
    console.error("LOG ERROR:", err.response?.data || err.message);
    res.status(500).send("Error creating log");
  }
});


/* =========================
   🔹 CLOSE ISSUE
   ========================= */

app.put("/issue/:name", async (req, res) => {
  try {
    await axios.put(
      `${ERP_URL}/api/resource/Issue/${req.params.name}`,
      { status: "Closed" },
      { headers }
    );

    res.send("Issue closed");
  } catch (err) {
    console.error("ISSUE CLOSE ERROR:", err.response?.data || err.message);
    res.status(500).send("Error closing issue");
  }
});


/* =========================
   🔹 START SERVER
   ========================= */

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});