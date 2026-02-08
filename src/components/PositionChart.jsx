import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const PositionChart = ({ positions, driverLabel }) => {
  return (
    <section className="card">
      <header className="card__header">
        <div>
          <p className="eyebrow">Trend</p>
          <h2>Evolución de posiciones</h2>
        </div>
        <span className="card__meta">{driverLabel || "Selecciona un piloto"}</span>
      </header>
      <div className="chart-container">
        {positions.length === 0 ? (
          <div className="chart-empty">No hay datos de posiciones.</div>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={positions} margin={{ top: 8, right: 24, left: -8, bottom: 8 }}>
              <CartesianGrid stroke="#1f2733" strokeDasharray="4 4" />
              <XAxis dataKey="lap" tick={{ fill: "#9fa6b2" }} />
              <YAxis
                reversed
                tick={{ fill: "#9fa6b2" }}
                allowDecimals={false}
                domain={[1, "dataMax + 2"]}
              />
              <Tooltip
                contentStyle={{
                  background: "#0d1117",
                  border: "1px solid #232b36",
                  color: "#f3f4f6"
                }}
                formatter={(value) => [`P${value}`, "Posición"]}
                labelFormatter={(value) => `Vuelta ${value}`}
              />
              <Line
                type="monotone"
                dataKey="position"
                stroke="#16db65"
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

export default PositionChart;
