import { authRules } from "./authRules.js";
import { contentRules } from "./contentRules.js";

export function runAllRules(emailData) {
  const results = [];

  const allRules = [
    ...authRules,
    ...contentRules
  ];

  for (const rule of allRules) {
    const result = rule.check(emailData);
    if (result.triggered) {
      results.push({
        rule: rule.name,
        severity: rule.severity,
        message: result.message
      });
    }
  }

  return results;
}