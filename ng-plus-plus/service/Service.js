// Mesmo estilo do TP13: callbacks success/failure. O failure recebe SEMPRE a mensagem (string).
let unauthorizedHandler = null;

// Chamado quando um pedido COM token recebe 401 (token expirado/inválido) -> a app faz logout.
export function setUnauthorizedHandler(handler) {
    unauthorizedHandler = handler;
}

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
                // o login com password errada também dá 401, mas não leva token, por isso não conta
                if (res.status === 401 && request.headers && request.headers.Authorization && unauthorizedHandler) {
                    unauthorizedHandler();
                }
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