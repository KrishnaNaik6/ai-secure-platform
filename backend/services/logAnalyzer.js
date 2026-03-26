const { detectSensitiveData } = require("../utils/detector");

function analyzeLogs(logText) {
  const lines = logText.split("\n");

  let findings = [];

  lines.forEach((line, index) => {
    const detected = detectSensitiveData(line);

    detected.forEach((item) => {
      findings.push({
        ...item,
        line: index + 1,
      });
    });
  });

  return findings;
}

module.exports = { analyzeLogs };