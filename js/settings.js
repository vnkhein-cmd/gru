window.settingsPage = {
    init: function () {
        window.api.get("/settings").then(function (data) {
            var container = document.querySelector(".content");
            if (!container) {
                return;
            }
            var settingsBlock = document.createElement("div");
            settingsBlock.className = "data-card";
            settingsBlock.innerHTML = '<h2>Current Settings</h2>' +
                '<p>Refresh interval: ' + data.refresh_interval + ' seconds</p>' +
                '<p>Units: ' + data.units + '</p>' +
                '<p>Notifications: ' + (data.notifications ? 'Enabled' : 'Disabled') + '</p>' +
                '<h3>Third Party API</h3>' +
                '<p>API URL: ' + data.third_party_api_url + '</p>' +
                '<p>User: ' + data.third_party_user + '</p>' +
                '<p>Scope: ' + data.third_party_scope + '</p>' +
                '<p>Enabled: ' + (data.third_party_enabled ? 'Yes' : 'No') + '</p>';
            container.appendChild(settingsBlock);
        }).catch(function () {
            var container = document.querySelector(".content");
            if (container) {
                var errorNode = document.createElement("p");
                errorNode.textContent = "Unable to load settings.";
                container.appendChild(errorNode);
            }
        });
    },
};
