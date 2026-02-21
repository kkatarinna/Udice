export const authRules = [
  {
    name: "SPF Fail",
    severity: "high",
    check: (email) => {
      const auth = email.authentication || "";
      if (auth.includes("spf=fail") || auth.includes("spf=softfail")) {
        return {
          triggered: true,
          message: "SPF failed."
        };
      }
      return { triggered: false };
    }
  },

  {
    name: "DKIM Fail",
    severity: "high",
    check: (email) => {
      const auth = email.authentication || "";
      if (auth.includes("dkim=fail")) {
        return {
          triggered: true,
          message: "DKIM validation failed."
        };
      }
      return { triggered: false };
    }
  },

  {
    name: "DMARC Fail",
    severity: "critical",
    check: (email) => {
      const auth = email.authentication || "";
      if (auth.includes("dmarc=fail")) {
        return {
          triggered: true,
          message: "DMARC validation failed."
        };
      }
      return { triggered: false };
    }
  }
];