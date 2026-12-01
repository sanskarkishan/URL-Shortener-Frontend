function getApiUrl() {
  const configuredUrl = process.env.REACT_APP_API_URL ||
    (process.env.NODE_ENV === 'development' ? 'http://localhost:8001' : '');

  if (!configuredUrl) {
    throw new Error('Backend URL is not configured. Set REACT_APP_API_URL and rebuild the frontend.');
  }

  let url;
  try {
    url = new URL(configuredUrl);
  } catch {
    throw new Error('REACT_APP_API_URL must be a valid backend URL.');
  }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
      url.pathname !== '/' || url.search || url.hash) {
    throw new Error('REACT_APP_API_URL must be a backend origin, such as https://your-service.onrender.com.');
  }
  return url.origin;
}

export async function shortenUrl(url) {
  const apiUrl = getApiUrl();
  const response = await fetch(`${apiUrl}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    throw new Error(`The server could not shorten the URL (HTTP ${response.status}).`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The server returned an invalid response.');
  }
  if (!data || typeof data.id !== 'string' || !/^[A-Za-z0-9_-]+$/.test(data.id)) {
    throw new Error('The server response did not contain a valid short ID.');
  }
  return `${apiUrl}/${data.id}`;
}
