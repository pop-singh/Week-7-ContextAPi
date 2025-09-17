// Dashboard.jsx
import React, { useState } from "react";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>My Dashboard</h2>
        <ul>
          <li
            className={activeTab === "overview" ? "active" : ""}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </li>
          <li
            className={activeTab === "reports" ? "active" : ""}
            onClick={() => setActiveTab("reports")}
          >
            Reports
          </li>
          <li
            className={activeTab === "settings" ? "active" : ""}
            onClick={() => setActiveTab("settings")}
          >
            Settings
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="content">
        <header className="content-header">
          <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
        </header>

        <section className="content-body">
          {activeTab === "overview" && <p>Welcome to your overview section.</p>}
          {activeTab === "reports" && <p>Here are your reports.</p>}
          {activeTab === "settings" && <p>Adjust your settings here.</p>}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
