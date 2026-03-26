function generateInsights(findings, logText) {
  let insights = [];

  const hasPassword = findings.some(f => f.type === "password");
  const hasApiKey = findings.some(f => f.type === "api_key");
  const hasEmail = findings.some(f => f.type === "email");

  if (hasPassword && hasApiKey) {
    insights.push("Critical: Credentials and API keys exposed together");
  }

  if (hasPassword) {
    insights.push("Passwords are stored in logs - major security risk");
  }

  if (hasApiKey) {
    insights.push("API keys exposed - can lead to unauthorized access");
  }

  if (hasEmail) {
    insights.push("User email detected - possible privacy concern");
  }

  // Pattern-based anomaly detection
  if ((logText.match(/failed login/gi) || []).length > 3) {
    insights.push("Multiple failed login attempts detected (possible brute force)");
  }

  if (logText.includes("Exception") || logText.includes("stack trace")) {
    insights.push("System error/stack trace detected - internal info leak");
  }

  return insights;
}

module.exports = { generateInsights };