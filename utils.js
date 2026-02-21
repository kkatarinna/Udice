export function parseHeaders(message) {
  const headers = message.payload.headers;

  const getHeader = (name) =>
    headers.find(h => h.name === name)?.value || "";

  const authentication = getHeader("Authentication-Results");

  let spf = "";
  if (authentication) {
    const spfMatch = authentication.match(/spf=\w+/);
    if (spfMatch) spf = spfMatch[0];
  }

  return {
    from: getHeader("From"),
    subject: getHeader("Subject"),
    authentication,
    dkim: getHeader("DKIM-Signature"),
    received: headers.filter(h => h.name === "Received").map(h => h.value),
    spf
  };
}

export function extractBody(message) {
  const parts = message.payload.parts;

  if (!parts) {
    return decodeBase64(message.payload.body?.data || "");
  }

  const textPart = parts.find(p => p.mimeType === "text/plain");

  if (!textPart) return "";

  return decodeBase64(textPart.body.data);
}

function decodeBase64(data) {
  if (!data) return "";
  data = data.replace(/-/g, "+").replace(/_/g, "/");
  return decodeURIComponent(
    atob(data)
      .split("")
      .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
}