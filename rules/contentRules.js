const suspiciousWordsLatin = [
  "hitno",
  "odmah",
  "kliknite",
  "kliknite",
  "verifikacija",
  "verifikaciju",
  "potvrdili",
  "blokiran",
  "blokirana",
  "račun je suspendovan",
  "potvrdite identitet",
  "lozinka",
  "ažurirajte podatke",
  "nagrada",
  "osvojili ste",
  "uplata",
  "dug",
  "kazna",
  "pretnja"
];

const suspiciousWordsCyrilic = [
  "хитно",
  "одмах",
  "кликните",
  "верификација",
  "блокиран",
  "рачун је суспендован",
  "потврдите идентитет",
  "лозинка",
  "ажурирајте податке",
  "награда",
  "освојили сте",
  "уплата",
  "дуг",
  "казна",
  "претња"
];

export const contentRules = [
  {
    name: "Serbian Suspicious Language",
    severity: "medium",
    check: (email) => {
      const body = (email.body || "").toLowerCase();

      
      const matched = [...suspiciousWordsLatin, ...suspiciousWordsCyrilic].filter(word =>
        body.includes(word)
      );

      if (matched.length > 0) {
        return {
          triggered: true,
          message: `Suspicious words detected: ${matched.join(", ")}`
        };
      }

      return { triggered: false };
    }
  }
];