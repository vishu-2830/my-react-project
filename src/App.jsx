import "./App.css";
import InputCard from "./InputCard";
import TradesTable from "./TradesTable";

export default function App() {
  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h4>Monitor</h4>
        <ul>
          <li className="active">Main</li>
          <li>History</li>
        </ul>

        <h4>Info</h4>
        <ul>
          <li>Logs</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="content">
        <h2 className="page-title">Zerodha TPSL and MT Copy Bot</h2>

        <section className="card">
          <h3>Inputs</h3>
          <p className="subtitle">Inputs for spot, futures and options</p>

          <div className="card-grid">
            <InputCard title="Spot" />
            <InputCard title="Futures" />
            <InputCard title="Options" />
            <InputCard title="MT Copy" />
          </div>

          <button className="save-btn">Save</button>
        </section>

        <TradesTable />
      </main>
    </div>
  );
}
