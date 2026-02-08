const TEAM_COLORS = {
  "Red Bull Racing": "#1E5BC6",
  Ferrari: "#DC0000",
  Mercedes: "#00D2BE",
  McLaren: "#FF8700",
  Alpine: "#0090FF",
  Williams: "#005AFF",
  "Aston Martin": "#006F62",
  Haas: "#B6BABD",
  Sauber: "#52E252",
  "RB F1 Team": "#2B4562"
};

const TYRE_COLORS = {
  SOFT: "#FF3333",
  MEDIUM: "#FFD25A",
  HARD: "#FFFFFF",
  INTERMEDIATE: "#39FF88",
  WET: "#429DFF"
};

const formatGap = (gap) => {
  if (!gap) return "-";
  if (typeof gap === "number") {
    return gap < 1 ? `+${(gap * 1000).toFixed(0)} ms` : `+${gap.toFixed(3)}s`;
  }
  return gap;
};

const formatTyreCompound = (compound) => {
  if (!compound) return "-";
  return compound.replace("COMPOUND_", "").toUpperCase();
};

const formatDriverName = (driver) => {
  if (!driver) return "-";
  const parts = driver.split(" ");
  if (parts.length === 1) return driver;
  return `${parts[0][0]}. ${parts.slice(1).join(" ")}`;
};

const getTeamColor = (teamName) => TEAM_COLORS[teamName] || "#8A8F98";

const getTyreColor = (compound) =>
  TYRE_COLORS[formatTyreCompound(compound)] || "#FFFFFF";

const formatRaceControlMessage = (message) => {
  if (!message) return "-";
  return message.replace(/_/g, " ");
};

const formatLapTime = (lapTime) => {
  if (!lapTime || Number.isNaN(lapTime)) return "-";
  const minutes = Math.floor(lapTime / 60);
  const seconds = (lapTime % 60).toFixed(3).padStart(6, "0");
  return `${minutes}:${seconds}`;
};

export {
  TEAM_COLORS,
  TYRE_COLORS,
  formatGap,
  formatTyreCompound,
  formatDriverName,
  getTeamColor,
  getTyreColor,
  formatRaceControlMessage,
  formatLapTime
};
