// Mesmo estilo do TP13: callbacks success/failure. O failure recebe SEMPRE a mensagem (string).
export function buildRequest(method, token, body) {
  const request = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }
  if (body !== undefined) {
    request.body = JSON.stringify(body);
  }
  return request;
}

export function makeHTTPRequest(url, request, success, failure) {
  fetch(url, request)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Erro HTTP: ${res.status}`);
      }
      if (res.status === 204) {
        return null;
      }
      return res.json();
    })
    .then((res) => success(res))
    .catch((err) => failure(err.message));
}
