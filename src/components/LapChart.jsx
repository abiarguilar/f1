import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { formatLapTime } from "../utils/formatters";

const LapChart = ({ laps, driverLabel }) => {
  return (
    <section className="card">
      <header className="card__header">
        <div>
          <p className="eyebrow">Performance</p>
          <h2>Ritmo por vuelta</h2>
        </div>
        <span className="card__meta">{driverLabel || "Selecciona un piloto"}</span>
      </header>
      <div className="chart-container">
        {laps.length === 0 ? (
          <div className="chart-empty">No hay datos de vueltas aún.</div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={laps} margin={{ top: 8, right: 24, left: -12, bottom: 8 }}>
              <CartesianGrid stroke="#1f2733" strokeDasharray="4 4" />
              <XAxis dataKey="lap_number" tick={{ fill: "#9fa6b2" }} />
              <YAxis
                tickFormatter={(value) => `${value.toFixed(1)}s`}
                tick={{ fill: "#9fa6b2" }}
                domain={["dataMin - 0.5", "dataMax + 0.5"]}
              />
              <Tooltip
                contentStyle={{
                  background: "#0d1117",
                  border: "1px solid #232b36",
                  color: "#f3f4f6"
                }}
                formatter={(value) => [formatLapTime(value), "Lap time"]}
                labelFormatter={(value) => `Vuelta ${value}`}
              />
              <Line
                type="monotone"
                dataKey="lap_time"
                stroke="#e10600"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
};

export default LapChart;
