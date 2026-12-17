let unauthorizedHandler = null;

const TIMEOUT_MS = 10000;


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


function friendlyMessage(err) {
    if (err.name === 'AbortError') {
        return 'O servidor demorou demasiado a responder';
    }
    if (err.message === 'Network request failed') {
        return 'Não foi possível ligar ao servidor';
    }
    return err.message;
}

export function makeHTTPRequest(url, request, success, failure) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    fetch(url, { ...request, signal: controller.signal })
        .then(async (res) => {
            if (!res.ok) {

                if (res.status === 401 && request.headers && request.headers.Authorization && unauthorizedHandler) {
                    unauthorizedHandler();
                }

                let message = `Erro HTTP: ${res.status}`;
                try {
                    const body = await res.json();
                    if (body && body.error) {
                        message = body.error;
                    }
                } catch (e) {

                }
                throw new Error(message);
            }
            if (res.status === 204) {
                return null;
            }
            return res.json();
        })
        .then((res) => success(res))
        .catch((err) => failure(friendlyMessage(err)))
        .finally(() => clearTimeout(timer));
}