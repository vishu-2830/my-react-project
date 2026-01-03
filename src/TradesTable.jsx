export default function TradesTable() {
  return (
    <div className="table-card">
      <h3>SLTP Trades</h3>
      <p className="subtitle">Trades and status of orders</p>

      <table>
        <thead>
          <tr>
            <th>Symbol</th>
            <th>InstrType</th>
            <th>Position</th>
            <th>Entry</th>
            <th>Profit 1</th>
            <th>Profit 2</th>
            <th>Profit 3</th>
            <th>Stop Loss</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td colSpan="8" className="empty">
              No copy trades yet.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

