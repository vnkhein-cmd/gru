window.dashboard = {
    init: function () {
        var tankPanel = document.getElementById("tank-summary-panel");
        var statusPanel = document.getElementById("status-panel");
        var settingsPanel = document.getElementById("settings-panel");

        function renderTankSummary(tanks) {
            if (!tankPanel) {
                return;
            }
            var count = tanks.length;
            tankPanel.innerHTML = '<h2>Tank Summary</h2>' +
                '<p>Total tanks loaded: ' + count + ' / 10</p>' +
                '<p>Showing up to 10 tanks from the backend.</p>' +
                '<p>Most recent tank: ' + (count ? tanks[count - 1].name : 'N/A') + '</p>';
        }

        function renderStatus(data) {
            if (!statusPanel) {
                return;
            }
            statusPanel.innerHTML = '<h2>Backend Status</h2>' +
                '<p>API status: ' + (data.status || 'unknown') + '</p>' +
                '<p>Message: ' + (data.message || 'No message') + '</p>';
        }

        function renderSettings(data) {
            if (!settingsPanel) {
                return;
            }
            settingsPanel.innerHTML = '<h2>Third Party API Settings</h2>' +
                '<p>API URL: ' + data.third_party_api_url + '</p>' +
                '<p>User: ' + data.third_party_user + '</p>' +
                '<p>Scope: ' + data.third_party_scope + '</p>' +
                '<p>Enabled: ' + (data.third_party_enabled ? 'Yes' : 'No') + '</p>';
        }

        window.api.get("/tanks?limit=10").then(function (tanks) {
            if (!Array.isArray(tanks)) {
                throw new Error("Invalid tank data");
            }
            renderTankSummary(tanks);
        }).catch(function () {
            if (tankPanel) {
                tankPanel.innerHTML = '<h2>Tank Summary</h2><p>Unable to load tank list.</p>';
            }
        });

        window.api.get("/status").then(renderStatus).catch(function () {
            if (statusPanel) {
                statusPanel.innerHTML = '<h2>Backend Status</h2><p>Unable to reach backend API.</p>';
            }
        });

        window.api.get("/settings").then(renderSettings).catch(function () {
            if (settingsPanel) {
                settingsPanel.innerHTML = '<h2>Third Party API Settings</h2><p>Unable to load settings.</p>';
            }
        });
    },
};
