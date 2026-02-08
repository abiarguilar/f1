import { useMemo, useState } from "react";
import Leaderboard from "../components/Leaderboard.jsx";
import LapChart from "../components/LapChart.jsx";
import StintBar from "../components/StintBar.jsx";
import RaceControl from "../components/RaceControl.jsx";
import PositionChart from "../components/PositionChart.jsx";
import useOpenF1 from "../hooks/useOpenF1.js";
import { formatTyreCompound } from "../utils/formatters.js";

const REFRESH_FAST = 4000;
const REFRESH_SLOW = 15000;

const Dashboard = () => {
  const { data: sessions } = useOpenF1("sessions?session_key=latest", REFRESH_SLOW);
  const session = sessions?.[0];
  const sessionKey = session?.session_key;

  const { data: drivers } = useOpenF1(
    sessionKey ? `drivers?session_key=${sessionKey}` : null,
    REFRESH_SLOW
  );
  const { data: positions, loading: positionsLoading, error: positionsError } = useOpenF1(
    sessionKey ? `position?session_key=${sessionKey}` : null,
    REFRESH_FAST
  );
  const { data: stints } = useOpenF1(
    sessionKey ? `stints?session_key=${sessionKey}` : null,
    REFRESH_SLOW
  );
  const { data: raceControl } = useOpenF1(
    sessionKey ? `race_control?session_key=${sessionKey}` : null,
    REFRESH_FAST
  );

  const [selectedDriver, setSelectedDriver] = useState(null);

  const driverOptions = useMemo(() => {
    return drivers
      ?.map((driver) => ({
        number: driver.driver_number,
        name: driver.full_name,
        team: driver.team_name
      }))
      .sort((a, b) => a.number - b.number);
  }, [drivers]);

  const activeDriver =
    driverOptions?.find((driver) => driver.number === selectedDriver) || driverOptions?.[0];

  const { data: lapTimes } = useOpenF1(
    sessionKey && activeDriver
      ? `lap_times?session_key=${sessionKey}&driver_number=${activeDriver.number}`
      : null,
    REFRESH_FAST
  );

  const { data: positionHistory } = useOpenF1(
    sessionKey && activeDriver
      ? `position?session_key=${sessionKey}&driver_number=${activeDriver.number}`
      : null,
    REFRESH_FAST
  );

  const leaderboardEntries = useMemo(() => {
    if (!positions?.length) return [];

    const latestPositions = positions
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 20);

    return latestPositions
      .map((entry) => {
        const driver = drivers?.find((item) => item.driver_number === entry.driver_number);
        const driverStints = stints?.filter(
          (stint) => stint.driver_number === entry.driver_number
        );
        const latestStint = driverStints?.[driverStints.length - 1];

        return {
          position: entry.position,
          driver: driver?.full_name || entry.driver_number,
          driver_number: entry.driver_number,
          team: driver?.team_name || "-",
          gap: entry.gap_to_leader || entry.time,
          tyre: latestStint?.compound,
          stops: latestStint ? latestStint.stint_number - 1 : "-"
        };
      })
      .sort((a, b) => a.position - b.position);
  }, [positions, drivers, stints]);

  const status = useMemo(() => {
    const lastMessage = raceControl?.[0];
    if (!lastMessage) {
      return { label: "Verde", variant: "green" };
    }

    const flag = lastMessage.flag?.toLowerCase();
    if (flag?.includes("red")) return { label: "Bandera roja", variant: "red" };
    if (flag?.includes("yellow")) return { label: "SC / VSC", variant: "yellow" };
    if (flag?.includes("sc")) return { label: "Safety Car", variant: "yellow" };
    return { label: "Verde", variant: "green" };
  }, [raceControl]);

  const lapChartData = useMemo(() => {
    return lapTimes
      ?.filter((lap) => lap.lap_time)
      .map((lap) => ({
        lap_number: lap.lap_number,
        lap_time: lap.lap_time
      }))
      .slice(-20);
  }, [lapTimes]);

  const stintData = useMemo(() => {
    if (!stints?.length || !activeDriver) return [];
    return stints
      .filter((stint) => stint.driver_number === activeDriver.number)
      .map((stint) => ({
        ...stint,
        compound: formatTyreCompound(stint.compound)
      }));
  }, [stints, activeDriver]);

  const positionChartData = useMemo(() => {
    return positionHistory
      ?.filter((entry) => entry.lap_number)
      .map((entry) => ({
        lap: entry.lap_number,
        position: entry.position
      }));
  }, [positionHistory]);

  const raceControlMessages = useMemo(() => {
    return raceControl
      ?.slice(0, 8)
      .map((message) => ({
        ...message,
        time: new Date(message.date).toLocaleTimeString("es-ES", {
          hour: "2-digit",
          minute: "2-digit"
        })
      }));
  }, [raceControl]);

  return (
    <main className="dashboard">
      <header className="dashboard__header">
        <div>
          <p className="eyebrow">OpenF1 · Live</p>
          <h1>F1 Live Dashboard</h1>
          <p className="dashboard__subtitle">
            {session?.meeting_name || "Sesión en vivo"} · {session?.session_name || "-"}
          </p>
        </div>
        <div className="dashboard__controls">
          <label>
            Piloto
            <select
              value={activeDriver?.number || ""}
              onChange={(event) => setSelectedDriver(Number(event.target.value))}
            >
              {driverOptions?.map((driver) => (
                <option key={driver.number} value={driver.number}>
                  #{driver.number} {driver.name}
                </option>
              ))}
            </select>
          </label>
          <div className="dashboard__pill">
            Polling: {REFRESH_FAST / 1000}s
            <span className="pulse" />
          </div>
        </div>
      </header>

      {positionsLoading && <div className="loading">Cargando datos en vivo...</div>}
      {positionsError && <div className="error">{positionsError}</div>}

      <section className="dashboard__grid">
        <Leaderboard entries={leaderboardEntries} status={status} />
        <div className="dashboard__side">
          <LapChart laps={lapChartData || []} driverLabel={activeDriver?.name} />
          <PositionChart positions={positionChartData || []} driverLabel={activeDriver?.name} />
        </div>
      </section>

      <section className="dashboard__grid dashboard__grid--bottom">
        <StintBar stints={stintData || []} />
        <RaceControl messages={raceControlMessages || []} />
      </section>
    </main>
  );
};

export default Dashboard;
