export default function InputCard({ title }) {
  return (
    <div className="input-card">
      <div className="card-header">
        <h4>{title}</h4>
        <label className="switch">
          <input type="checkbox" />
          <span className="slider"></span>
        </label>
      </div>

      {["Profit 1 %", "Profit 2 %", "Profit 3 %", "Stop Loss %"].map(
        (label, i) => (
          <div className="field" key={i}>
            <label>{label}</label>
            <div className="input-group">
              <input type="number" defaultValue={5} />
              <span>%</span>
            </div>
          </div>
        )
      )}
    </div>
  );
}
