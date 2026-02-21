import { parseHeaders, extractBody } from "./utils.js";

async function getToken() {
  return new Promise((resolve, reject) => {
    chrome.identity.getAuthToken({ interactive: true }, token => {
      if (chrome.runtime.lastError) reject(chrome.runtime.lastError);
      else resolve(token);
    });
  });
}

export async function fetchFirstEmail() {
  const token = await getToken();

  const listResponse = await fetch(
    "https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=1",
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  const listData = await listResponse.json();
  const messageId = listData.messages[0].id;

  const messageResponse = await fetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages/${messageId}?format=full`,
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  const message = await messageResponse.json();

  const headers = parseHeaders(message);
  const body = extractBody(message);

  return {
    ...headers,
    body
  };
}