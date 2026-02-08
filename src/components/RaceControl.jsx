import { formatRaceControlMessage } from "../utils/formatters";

const RaceControl = ({ messages }) => {
  return (
    <section className="card race-control">
      <header className="card__header">
        <div>
          <p className="eyebrow">Race Control</p>
          <h2>Mensajes oficiales</h2>
        </div>
      </header>
      {messages.length === 0 ? (
        <div className="race-control__empty">Sin mensajes recientes.</div>
      ) : (
        <ul className="race-control__list">
          {messages.map((message) => (
            <li key={message.message_id} className="race-control__item">
              <div className="race-control__flag">{message.flag || "INFO"}</div>
              <div>
                <p>{formatRaceControlMessage(message.message)}</p>
                <span>{message.time}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default RaceControl;
