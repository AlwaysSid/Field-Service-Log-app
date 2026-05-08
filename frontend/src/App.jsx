const API = import.meta.env.VITE_API_URL;
import { useToast, ToastStack } from "./Toast";
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const { toasts, show, dismiss } = useToast();
  const [customers, setCustomers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [client, setClient] = useState("");
  const [service, setService] = useState("");
  const [employee, setEmployee] = useState("");
  const [issues, setIssues] = useState([]);
  const [selectedIssue, setSelectedIssue] = useState("");
  const [selectedTask, setSelectedTask] = useState("");
  const [customTask, setCustomTask] = useState("");
  const [serviceCost, setServiceCost] = useState(0);
  const [selectedService, setSelectedService] = useState("");
  const [materialCost, setMaterialCost] = useState(0);
  const [distance, setDistance] = useState(0);
  const [pricing, setPricing] = useState({});
  const [lastUpdated, setLastUpdated] = useState("");

  const travelRate = 10;

  function isValidCost(val) {
  const n = Number(val);
  return !isNaN(n) && isFinite(n) && n >= 0;
}
useEffect(() => {
  axios.get(`${API}/customers`).then(res => {
    const data = res.data;
    setCustomers(Array.isArray(data) ? data : data.data || []);
  }).catch(console.error);

  axios.get(`${API}/employees`).then(res => {
    const data = res.data;
    setEmployees(Array.isArray(data) ? data : data.data || []);
  }).catch(console.error);

  axios.get(`${API}/pricing`).then(res => {
    setPricing(res.data.pricing || {});
    setLastUpdated(res.data.lastUpdated);
  }).catch(console.error);

  axios.get(`${API}/issues`).then(res => {
    const data = res.data;
    setIssues(Array.isArray(data) ? data : data.data || []);
  }).catch(console.error);
}, []);

  function roundUpTo10(val) {
    return Math.ceil(val / 10) * 10;
  }

  const travelCost = Number(distance) * travelRate;
  const total = roundUpTo10(Number(serviceCost) + Number(materialCost) + travelCost);

  function handleSubmit() {
     if (!client || !employee || !service) {
    const missing = [!client && "customer", !employee && "employee", !service && "service ID"]
      .filter(Boolean).join(", ");
    show("error", "Missing required fields", `Please provide: ${missing}.`);
    return;
  }
  if (!isValidCost(serviceCost)) {
    show("warning", "Invalid service cost", "Service cost must be a non-negative number.");
    return;
  }
  if (!isValidCost(materialCost)) {
    show("warning", "Invalid material cost", "Material cost must be a non-negative number.");
    return;
  }
  if (!isValidCost(distance) || Number(distance) < 0) {
    show("warning", "Invalid distance", "Distance must be a non-negative number.");
    return;
  }
    axios.post(`${API}/log`, {
      client_id: client,
      service_id: service,
      employee_id: employee,
      work_done: selectedTask || customTask,
      total_cost: total,
      issue: selectedIssue,
    }).then(() => {
      if (selectedIssue) axios.put(`${API}/issue/${selectedIssue}`);
      show("success", "Saved & submitted", "Service log recorded and issue closed successfully.");
      setClient(""); setService(""); setEmployee(""); setSelectedIssue("");
      setSelectedTask(""); setCustomTask(""); setServiceCost(0); setSelectedService(""); setMaterialCost(0); setDistance(0);
    }).catch(err => { console.error(err); show("error", "Submission failed", "Something went wrong. Please try again."); });
  }

  const tasks = [
    { label: "Installation", icon: (
      <svg viewBox="0 0 20 20" fill="none"><path d="M10 3v10M6 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 16h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
    )},
    { label: "Maintenance", icon: (
      <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.93 4.93l1.41 1.41M13.66 13.66l1.41 1.41M4.93 15.07l1.41-1.41M13.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
    )},
    { label: "Repair", icon: (
      <svg viewBox="0 0 20 20" fill="none"><path d="M14.5 5.5a3 3 0 0 0-4.24 4.24L4 16l1.5 1.5 6.26-6.26a3 3 0 0 0 2.74-5.74z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    )},
  ];

  const filteredIssues = client
  ? issues.filter(i => i.customer === client)
  : issues;

  return (
    <div className="app">
      <div className="app-inner">

        <header className="app-header">
          <div className="header-left">
            <div className="logo-mark">SL</div>
            <div>
              <h1 className="app-title">Service Log</h1>
              <p className="app-subtitle">Field operations entry</p>
            </div>
          </div>
          {lastUpdated && (
            <div className="last-updated">
              <span className="dot" />
              Updated {lastUpdated}
            </div>
          )}
        </header>

        <div className="grid">

          {/* LEFT */}
          <div className="col">
            <div className="card">
              <div className="card-label">Job Details</div>

              <div className="field-group">
                <label className="field-label">Customer</label>
                <div className="select-wrap">
                  <select value={client} onChange={e => setClient(e.target.value)}>
                    <option value="">Select customer…</option>
                    {customers.map((c, i) => <option key={i} value={c.name}>{c.name}</option>)}
                  </select>
                  <svg className="select-arrow" viewBox="0 0 16 16" fill="none">
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Assigned To</label>
                <div className="select-wrap">
                  <select value={employee} onChange={e => setEmployee(e.target.value)}>
                    <option value="">Select employee…</option>
                    {employees.map((e, i) => <option key={i} value={e.name}>{e.name}</option>)}
                  </select>
                  <svg className="select-arrow" viewBox="0 0 16 16" fill="none">
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">Service ID</label>
                  <input
                    className="text-input"
                    placeholder="e.g. SVC-001"
                    value={service}
                    onChange={e => setService(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Linked Issue</label>
                  <div className="select-wrap">
                    <select value={selectedIssue} onChange={e => setSelectedIssue(e.target.value)}>
                      <option value="">None</option>
                      {filteredIssues.map(i => (
                        <option key={i.name} value={i.name}>{i.name} — {i.subject}</option>
                      ))}
                    </select>
                    <svg className="select-arrow" viewBox="0 0 16 16" fill="none">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-label">Task Type</div>
              <div className="task-grid">
                {tasks.map(t => (
                  <button
                    key={t.label}
                    className={`task-btn ${selectedTask === t.label ? "active" : ""}`}
                    onClick={() => { setSelectedTask(t.label); setCustomTask(""); }}
                  >
                    {t.icon}
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="field-group" style={{ marginTop: "0.85rem" }}>
                <label className="field-label">Custom task</label>
                <input
                  className="text-input"
                  placeholder="Describe the work…"
                  value={customTask}
                  onChange={e => { setCustomTask(e.target.value); setSelectedTask(""); }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col">
            <div className="card">
              <div className="card-label">Service Type</div>
              <div className="service-grid">
                {Object.keys(pricing)
                  .filter(key => typeof pricing[key] === "number")
                  .map(key => (
                    <button
                      key={key}
                      className={`service-btn ${selectedService === key ? "active" : ""}`}
                      onClick={() => { setSelectedService(key); setServiceCost(pricing[key]); }}
                    >
                      <span className="service-name">{key.toUpperCase()}</span>
                      <span className="service-price">₹{pricing[key]}</span>
                    </button>
                  ))}
              </div>
            </div>

            <div className="card">
              <div className="card-label">Cost Breakdown</div>

              <div className="cost-row">
                <div className="cost-field">
                  <label className="field-label">Service cost</label>
                  <div className="cost-input-wrap">
                    <span className="currency">₹</span>
                    <input className="cost-input" value={serviceCost} readOnly />
                  </div>
                </div>
                <div className="cost-field">
                  <label className="field-label">Material cost</label>
                  <div className="cost-input-wrap">
                    <span className="currency">₹</span>
                    <input
                      className="cost-input"
                      type="number"
                      min="0"
                      value={materialCost}
                      onChange={e => setMaterialCost(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="cost-row">
                <div className="cost-field">
                  <label className="field-label">Distance (km)</label>
                  <div className="cost-input-wrap">
                    <input
                      className="cost-input"
                      type="number"
                      min="0"
                      value={distance}
                      onChange={e => setDistance(e.target.value)}
                      style={{ paddingLeft: "10px" }}
                    />
                    <span className="currency suffix">km</span>
                  </div>
                </div>
                <div className="cost-field">
                  <label className="field-label">Travel charge</label>
                  <div className="cost-input-wrap">
                    <span className="currency">₹</span>
                    <input className="cost-input" value={travelCost} readOnly />
                  </div>
                </div>
              </div>

              <div className="total-bar">
                <div className="total-left">
                  <span className="total-label">Total</span>
                  <span className="total-note">rounded up to ₹10</span>
                </div>
                <span className="total-amount">₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button className="submit-btn" onClick={handleSubmit}>
              <svg viewBox="0 0 20 20" fill="none" width="17" height="17">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Save &amp; Submit
            </button>
          </div>

        </div>
      </div>
      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}

export default App;