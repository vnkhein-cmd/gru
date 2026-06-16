(function () {
    function isModernFetch() {
        return typeof window.fetch === "function";
    }

    async function fetchText(path) {
        if (isModernFetch()) {
            var response = await window.fetch(path);
            if (!response.ok) {
                throw new Error("Failed to load component: " + path);
            }
            return response.text();
        }

        return new Promise(function (resolve, reject) {
            var request = new XMLHttpRequest();
            request.open("GET", path, true);
            request.onload = function () {
                if (request.status >= 200 && request.status < 300) {
                    resolve(request.responseText);
                } else {
                    reject(new Error("Failed to load component: " + path));
                }
            };
            request.onerror = function () {
                reject(new Error("Network error loading component: " + path));
            };
            request.send();
        });
    }

    window.loadComponent = function (selector, path) {
        var element = document.querySelector(selector);
        if (!element) {
            return Promise.resolve();
        }

        return fetchText(path)
            .then(function (html) {
                element.innerHTML = html;
            })
            .catch(function (error) {
                console.error(error);
            });
    };

    window.initLayout = function () {
        return Promise.all([
            window.loadComponent("#navbar", "components/navbar.html"),
            window.loadComponent("#sidebar", "components/sidebar.html"),
            window.loadComponent("#footer", "components/footer.html"),
        ]);
    };
})();
