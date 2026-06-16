window.usersPage = {
    init: function () {
        var list = document.createElement("div");
        list.className = "data-list";

        window.api.get("/users").then(function (data) {
            if (!Array.isArray(data)) {
                throw new Error("Invalid users data");
            }
            data.forEach(function (user) {
                var item = document.createElement("div");
                item.className = "data-card";
                item.innerHTML = '<h2>' + user.name + '</h2>' +
                    '<p>Email: ' + user.email + '</p>' +
                    '<p>Role: ' + user.role + '</p>';
                list.appendChild(item);
            });
        }).catch(function () {
            list.innerHTML = '<p>Unable to load users.</p>';
        });

        var content = document.querySelector(".content");
        if (content) {
            content.appendChild(list);
        }
    },
};
