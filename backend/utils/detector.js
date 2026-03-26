const patterns = {
    email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
    phone: /\b\d{10}\b/g,
    api_key: /sk-[a-zA-Z0-9]+/g,
    password: /password\s*=\s*\S+/gi,
    token: /token\s*=\s*\S+/gi,
    ip: /\b\d{1,3}(\.\d{1,3}){3}\b/g,
};

const riskLevels = {
    email: "low",
    phone: "low",
    api_key: "high",
    password: "critical",
};

function detectSensitiveData(text) {
    let findings = [];

    Object.keys(patterns).forEach((type) => {
        const matches = text.match(patterns[type]);

        if (matches) {
            matches.forEach((match) => {
                findings.push({
                    type,
                    value: match,
                    risk: riskLevels[type],
                });
            });
        }
    });

    return findings;
}

module.exports = { detectSensitiveData };