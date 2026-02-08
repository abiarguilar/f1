import { formatTyreCompound, getTyreColor } from "../utils/formatters";

const StintBar = ({ stints }) => {
  const totalLaps = stints.reduce(
    (acc, stint) => acc + (stint.stint_end_lap - stint.stint_start_lap + 1),
    0
  );

  return (
    <section className="card">
      <header className="card__header">
        <div>
          <p className="eyebrow">Strategy</p>
          <h2>Stints de neumáticos</h2>
        </div>
      </header>
      {stints.length === 0 ? (
        <div className="chart-empty">Aún no hay datos de stints.</div>
      ) : (
        <div className="stint-bar">
          {stints.map((stint, index) => {
            const length = stint.stint_end_lap - stint.stint_start_lap + 1;
            const width = totalLaps ? `${(length / totalLaps) * 100}%` : "0%";
            const compound = formatTyreCompound(stint.compound);
            return (
              <div
                key={`${stint.compound}-${index}`}
                className="stint-bar__segment"
                style={{
                  width,
                  background: getTyreColor(stint.compound)
                }}
              >
                <span>{compound}</span>
                <small>
                  L{stint.stint_start_lap}-L{stint.stint_end_lap}
                </small>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default StintBar;
