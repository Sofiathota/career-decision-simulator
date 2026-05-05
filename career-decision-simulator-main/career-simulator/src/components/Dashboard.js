import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";

function Dashboard({ result }) {
  const chartColors = ["#22d3ee", "#818cf8", "#3b82f6", "#10b981"];

  return (
    <div className="dashboard-grid animated-fade-in">
      {/* SCORE CARD */}
      <div className="stat-card glass-card main-score">
        <h3 className="text-label">Career Viability Score</h3>
        <div className="score-value glow-text">{result.score}%</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${result.score}%` }}></div>
        </div>
      </div>

      {/* RISKS CARD */}
      <div className="stat-card glass-card risk-card">
        <h3 className="text-label">Automation Risk</h3>
        <div className="risk-value" style={{ color: result.automationRisk > 50 ? "var(--danger)" : "var(--success)" }}>
          {result.automationRisk}%
        </div>
        <p className="text-small">Estimated probability of role displacement by AI</p>
      </div>

      {/* SALARY CHART */}
      <div className="chart-card glass-card">
        <h3 className="text-label">Income Projection (5 Year)</h3>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <LineChart data={result.salary}>
              <XAxis dataKey="year" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ background: 'var(--bg-main)', border: '1px solid var(--border-card)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--accent-cyan)' }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="var(--accent-cyan)" 
                strokeWidth={3} 
                dot={{ r: 4, fill: 'var(--accent-cyan)' }}
                activeDot={{ r: 6, stroke: 'white', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* DEMAND CHART */}
      <div className="chart-card glass-card">
        <h3 className="text-label">Market Demand Index</h3>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <BarChart data={result.jobDemand}>
              <XAxis dataKey="role" stroke="var(--text-secondary)" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ background: 'var(--bg-main)', border: '1px solid var(--border-card)', borderRadius: '8px' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {result.jobDemand.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SUGGESTIONS */}
      <div className="wide-card glass-card">
        <h3 className="text-label">AI Optimization Roadmap</h3>
        <div className="suggestions-list">
          {result.suggestions.map((s, i) => (
            <div key={i} className="suggestion-item">
              <span className="dot"></span>
              {s}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .main-score { grid-column: span 1; text-align: center; padding: 2.5rem; }
        .risk-card { grid-column: span 1; text-align: center; padding: 2.5rem; }
        .wide-card { grid-column: span 2; padding: 2rem; }
        .chart-card { padding: 1.5rem; }
        
        .text-label { color: var(--text-secondary); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 1rem; }
        .score-value { font-size: 4rem; line-height: 1; }
        .risk-value { font-size: 3rem; font-weight: 700; margin: 0.5rem 0; }
        .text-small { font-size: 0.75rem; color: var(--text-secondary); }
        
        .progress-bar { height: 8px; background: rgba(255,255,255,0.05); border-radius: 4px; overflow: hidden; margin-top: 2rem; }
        .progress-fill { height: 100%; background: linear-gradient(to right, var(--accent-cyan), var(--accent-blue)); transition: width 1s ease-out; }
        
        .suggestions-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-top: 1rem; }
        .suggestion-item { display: flex; align-items: center; gap: 0.75rem; font-size: 0.9rem; color: var(--text-primary); }
        .dot { width: 6px; height: 6px; background: var(--accent-cyan); border-radius: 50%; display: inline-block; box-shadow: 0 0 10px var(--accent-cyan); }

        @media (max-width: 900px) {
          .dashboard-grid { grid-template-columns: 1fr; }
          .main-score, .risk-card, .wide-card { grid-column: span 1; }
        }
      `}</style>
    </div>
  );
}

export default Dashboard;