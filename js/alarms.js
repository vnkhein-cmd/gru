window.alarmsPage = {
    init: function () {
        var list = document.createElement("div");
        list.className = "data-list";

        window.api.get("/alarms").then(function (data) {
            if (!Array.isArray(data)) {
                throw new Error("Invalid alarms data");
            }
            data.forEach(function (alarm) {
                var item = document.createElement("div");
                item.className = "data-card";
                item.innerHTML = '<h2>' + alarm.message + '</h2>' +
                    '<p>Severity: ' + alarm.severity + '</p>' +
                    '<p>Active: ' + (alarm.active ? 'Yes' : 'No') + '</p>';
                list.appendChild(item);
            });
        }).catch(function () {
            list.innerHTML = '<p>Unable to load alarms.</p>';
        });

        var content = document.querySelector(".content");
        if (content) {
            content.appendChild(list);
        }
    },
};
