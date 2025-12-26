import React, { useState } from "react";
import "./App.css";

export default function DailyROICalculator() {
  const [capital, setCapital] = useState(50000);
  const [roi, setRoi] = useState(1);
  const [days, setDays] = useState(15);

  const reset = () => {
    setCapital(0);
    setRoi(0);
    setDays(0);
  };

  const generateTable = () => {
    if (capital <= 0 || roi <= 0 || days <= 0) return [];
    let rows = [];
    let start = capital;
    const rate = roi / 100;

    for (let i = 1; i <= days; i++) {
      const profit = start * rate;
      const end = start + profit;
      rows.push({ day: i, start, profit, end });
      start = end;
    }
    return rows;
  };

  const table = generateTable();
  const finalAmount = table.length ? table[table.length - 1].end : 0;

  const downloadCSV = () => {
    const headers = ["Sl No", "Start Capital", "ROI", "End Capital"];
    const rows = table.map(r => [
      r.day,
      r.start.toFixed(2),
      r.profit.toFixed(2),
      r.end.toFixed(2)
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "daily_roi.csv";
    a.click();
  };

  return (
    <div className="page">
      <h1 className="title">Daily ROI Calculator (1%)</h1>

      <div className="inputs">
        <div>
          <label>Start Capital (₹)</label>
          <input value={capital} onChange={e => setCapital(+e.target.value)} />
        </div>
        <div>
          <label>Daily ROI (%)</label>
          <input value={roi} onChange={e => setRoi(+e.target.value)} />
        </div>
        <div>
          <label>Number of Days</label>
          <input value={days} onChange={e => setDays(+e.target.value)} />
        </div>
      </div>

      <div className="summary">
        <h2>Summary</h2>
        <p>Final Capital after {days} days at {roi}% daily ROI</p>
        <h3>₹ {finalAmount.toFixed(2)}</h3>
        <button onClick={reset}>Clear / Reset</button>
      </div>

      <div className="table-box">
        <div className="table-header">
          <h2>Daily ROI Table</h2>
          <button onClick={downloadCSV}>Download CSV</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Start Capital</th>
              <th>ROI</th>
              <th>End Capital</th>
            </tr>
          </thead>
          <tbody>
            {table.map(r => (
              <tr key={r.day}>
                <td>{r.day}</td>
                <td>₹{r.start.toFixed(2)}</td>
                <td>₹{r.profit.toFixed(2)}</td>
                <td className="end">₹{r.end.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
