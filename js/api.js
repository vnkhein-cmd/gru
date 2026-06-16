(function () {
    var API_BASE_URL = "/api";

    function fetchJson(path, options) {
        options = options || {};
        options.headers = options.headers || {};
        options.headers["Content-Type"] = "application/json";

        if (typeof window.fetch === "function") {
            return window.fetch(API_BASE_URL + path, options).then(function (response) {
                if (!response.ok) {
                    return response.json().then(function (error) {
                        throw error;
                    });
                }
                return response.json();
            });
        }

        return new Promise(function (resolve, reject) {
            var request = new XMLHttpRequest();
            request.open(options.method || "GET", API_BASE_URL + path, true);
            request.setRequestHeader("Content-Type", "application/json");
            request.onreadystatechange = function () {
                if (request.readyState !== 4) {
                    return;
                }
                if (request.status >= 200 && request.status < 300) {
                    resolve(JSON.parse(request.responseText || "null"));
                } else {
                    try {
                        reject(JSON.parse(request.responseText || "{}"));
                    } catch (e) {
                        reject({ message: "Request failed" });
                    }
                }
            };
            request.onerror = function () {
                reject({ message: "Network error" });
            };
            request.send(options.body || null);
        });
    }

    window.api = {
        get: function (path) {
            return fetchJson(path, { method: "GET" });
        },
        post: function (path, payload) {
            return fetchJson(path, { method: "POST", body: JSON.stringify(payload) });
        },
    };
})();
