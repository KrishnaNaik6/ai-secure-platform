function calculateRisk(findings) {
  let score = 0;

  findings.forEach((f) => {
    switch (f.type) {
      case "password": score += 5; break;
      case "api_key": score += 4; break;
      case "token": score += 4; break;
      case "ip": score += 2; break;
      case "email": score += 1; break;
      default: score += 1;
    }
  });

  let level = "low";

  if (score >= 10) level = "critical";
  else if (score >= 6) level = "high";
  else if (score >= 3) level = "medium";

  return { score, level };
}

module.exports = { calculateRisk };