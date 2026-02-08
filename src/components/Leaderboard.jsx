import { formatGap, formatTyreCompound, formatDriverName, getTeamColor } from "../utils/formatters";

const Leaderboard = ({ entries, status }) => {
  return (
    <section className="card leaderboard">
      <header className="card__header">
        <div>
          <p className="eyebrow">Live</p>
          <h2>Tabla de posiciones</h2>
        </div>
        <span className={`status-pill status-pill--${status?.variant || "green"}`}>
          {status?.label || "Verde"}
        </span>
      </header>
      <div className="leaderboard__table">
        <div className="leaderboard__row leaderboard__row--header">
          <span>P</span>
          <span>Piloto</span>
          <span>Equipo</span>
          <span>Gap</span>
          <span>Neumático</span>
          <span>Paradas</span>
        </div>
        {entries.length === 0 ? (
          <div className="leaderboard__empty">Sin datos disponibles.</div>
        ) : (
          entries.map((entry) => (
            <div
              key={`${entry.position}-${entry.driver_number}`}
              className="leaderboard__row"
              style={{ borderColor: getTeamColor(entry.team) }}
            >
              <span className="leaderboard__pos">{entry.position}</span>
              <span>{formatDriverName(entry.driver)}</span>
              <span className="leaderboard__team">{entry.team}</span>
              <span>{formatGap(entry.gap)}</span>
              <span>
                <span className={`tyre tyre--${formatTyreCompound(entry.tyre)}`}>
                  {formatTyreCompound(entry.tyre)}
                </span>
              </span>
              <span>{entry.stops ?? "-"}</span>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Leaderboard;
