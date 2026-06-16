window.historyPage = {
    init: function () {
        var list = document.createElement("div");
        list.className = "data-list";

        window.api.get("/history").then(function (data) {
            if (!Array.isArray(data)) {
                throw new Error("Invalid history data");
            }
            data.forEach(function (record) {
                var item = document.createElement("div");
                item.className = "data-card";
                item.innerHTML = '<h2>Tank ' + record.tank_id + '</h2>' +
                    '<p>Timestamp: ' + record.timestamp + '</p>' +
                    '<p>Level: ' + record.level + '%</p>';
                list.appendChild(item);
            });
        }).catch(function () {
            list.innerHTML = '<p>Unable to load history.</p>';
        });

        var content = document.querySelector(".content");
        if (content) {
            content.appendChild(list);
        }
    },
};
