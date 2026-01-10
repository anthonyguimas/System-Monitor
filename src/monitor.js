const os = require("node:os");
const fs = require("node:fs");
const path = require("node:path");

const systemPlatformMap = {
  win32: "Windows",
  linux: "Linux",
  darwin: "macOS",
  freebsb: "FreeBSD",
};

function getSystemInfo() {
  const system = systemPlatformMap[os.platform()];
  const arch = os.arch();
  const cpu = os.cpus()[0].model;

  const uptimeDays = Math.floor(os.uptime() / 60 / 60 / 24);
  const uptimeDaysInSeconds = uptimeDays * 24 * 60 * 60;
  const uptimeHours = Math.floor((os.uptime() - uptimeDaysInSeconds) / 60 / 60);
  const uptimeHoursInSeconds = uptimeHours * 60 * 60;
  const uptimeMins = Math.floor(
    (os.uptime() - uptimeDaysInSeconds - uptimeHoursInSeconds) / 60
  );
  const uptimeMinsInSeconds = uptimeMins * 60;
  const uptimeSecs = Math.floor(
    os.uptime() -
      uptimeDaysInSeconds -
      uptimeHoursInSeconds -
      uptimeMinsInSeconds
  );
  const uptime = `${uptimeDays}d ${uptimeHours}h ${uptimeMins}m ${uptimeSecs}s`;

  const ramTotal = os.totalmem() / 1024 / 1024 / 1024;
  const ramUsage = (os.totalmem() - os.freemem()) / 1024 / 1024 / 1024;
  const ramUsagePercent = Math.round((ramUsage / ramTotal) * 100);

  return { system, arch, cpu, uptime, ramTotal, ramUsage, ramUsagePercent };
}

function printLog({
  system,
  arch,
  cpu,
  uptime,
  ramTotal,
  ramUsage,
  ramUsagePercent,
}) {
  console.clear();
  console.log("SYSTEM DETAILS");
  console.log(`Operation System: ${system}`);
  console.log(`Architecture: ${arch}`);
  console.log(`CPU: ${cpu}`);
  console.log(`System Uptime: ${uptime}`);
  console.log(
    `Memory Usage: ${ramUsage.toFixed(2)} GB (xx %) / (${ramTotal.toFixed(
      2
    )} GB ${ramUsagePercent} %)`
  );
}

function saveLog({
  system,
  arch,
  cpu,
  uptime,
  ramTotal,
  ramUsage,
  ramUsagePercent,
}) {
  const log = `SYSTEM DETAILS | Operation System: ${system} | Architecture: ${arch} | CPU: ${cpu} | System Uptime: ${uptime} | Memory Usage: ${ramUsage.toFixed(
    2
  )} GB (xx %) / (${ramTotal.toFixed(2)} GB ${ramUsagePercent} %) \n ---\n`;

  const logFilePath = path.join("/", "log");

  if (!fs.existsSync(logFilePath)) {
    fs.mkdirSync(logFilePath);
  }

  const logFile = path.join(logFilePath, "system_log.txt");
  fs.appendFileSync(logFile, log + "\n");
}

setInterval(() => {
  const systemInfo = getSystemInfo();
  printLog(systemInfo);
  saveLog(systemInfo);
}, 1000);
