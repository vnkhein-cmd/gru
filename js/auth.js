window.auth = {
    login: function (email, password) {
        return window.api.post("/auth/login", { email: email, password: password });
    },
};
