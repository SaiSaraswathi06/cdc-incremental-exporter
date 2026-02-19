const fs = require("fs-extra");
const path = require("path");
const { getLastExportTime, updateLastExportTime } = require("./stateManager");
const logger = require("./logger");

async function exportChanges() {
  const dataPath = path.join(__dirname, "../data/data.json");
  const data = await fs.readJson(dataPath);

  const lastExport = getLastExportTime();
  let filteredData = data;

  if (lastExport) {
    filteredData = data.filter(
      item => new Date(item.updatedAt) > new Date(lastExport)
    );
  }

  if (filteredData.length === 0) {
    logger.info("No new records found.");
    return;
  }

  const timestamp = new Date().toISOString().replace(/:/g, "-");
  const exportPath = `./output/export-${timestamp}.json`;

  await fs.writeJson(exportPath, filteredData, { spaces: 2 });

  updateLastExportTime(new Date());
  logger.info(`Exported ${filteredData.length} records`);
}

module.exports = exportChanges;
