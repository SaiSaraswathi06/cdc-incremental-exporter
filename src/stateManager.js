const fs = require("fs");
const path = "./lastExport.json";

function getLastExportTime() {
  if (!fs.existsSync(path)) return null;
  const data = JSON.parse(fs.readFileSync(path));
  return data.lastExportTime;
}

function updateLastExportTime(time) {
  fs.writeFileSync(path, JSON.stringify({ lastExportTime: time }));
}

module.exports = { getLastExportTime, updateLastExportTime };
