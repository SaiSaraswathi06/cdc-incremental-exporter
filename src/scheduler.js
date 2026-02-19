const cron = require("node-cron");
const exportChanges = require("./exporter");

function startScheduler() {
  cron.schedule(process.env.EXPORT_INTERVAL, () => {
    console.log("Running scheduled export...");
    exportChanges();
  });
}

module.exports = startScheduler;
