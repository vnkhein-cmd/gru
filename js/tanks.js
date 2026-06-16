window.tanksPage = {
    init: function () {
        var content = document.querySelector(".content");
        if (!content) {
            return;
        }

        var list = document.createElement("div");
        list.className = "data-list";

        function loadTanks() {
            list.innerHTML = '';
            window.api.get("/tanks?limit=10").then(function (data) {
                if (!Array.isArray(data)) {
                    throw new Error("Invalid tank data");
                }
                if (data.length === 0) {
                    list.innerHTML = '<p>No tank records found.</p>';
                    return;
                }
                data.forEach(function (tank) {
                    var item = document.createElement("div");
                    item.className = "data-card";
                    item.innerHTML = '<h2>' + tank.name + '</h2>' +
                        '<p>Level: ' + tank.level + '%</p>' +
                        '<p>Status: ' + tank.status + '</p>' +
                        '<p>Last updated: ' + tank.last_updated + '</p>';
                    list.appendChild(item);
                });
            }).catch(function () {
                list.innerHTML = '<p>Unable to load tanks.</p>';
            });
        }

        var manualForm = document.createElement("form");
        manualForm.className = "manual-ingestion-form";
        manualForm.innerHTML = '<h2>Manual Tank Reading</h2>' +
            '<label>Tank ID:<input type="number" name="tankId" min="1" required></label>' +
            '<label>Level (%):<input type="number" name="level" step="0.1" min="0" max="100" required></label>' +
            '<label>Status:<select name="status">' +
            '<option value="normal">normal</option>' +
            '<option value="warning">warning</option>' +
            '<option value="critical">critical</option>' +
            '</select></label>' +
            '<button type="submit">Submit Reading</button>' +
            '<div class="form-message" aria-live="polite"></div>';

        manualForm.addEventListener("submit", function (event) {
            event.preventDefault();
            var tankId = manualForm.elements.tankId.value;
            var level = parseFloat(manualForm.elements.level.value);
            var status = manualForm.elements.status.value;
            var message = manualForm.querySelector(".form-message");
            message.textContent = 'Sending...';

            window.api.post("/tanks/" + tankId + "/reading", {
                level: level,
                status: status,
            }).then(function (result) {
                message.textContent = 'Reading saved for tank ' + tankId + '. Timestamp: ' + result.timestamp;
                loadTanks();
            }).catch(function (error) {
                message.textContent = error.detail || error.message || 'Unable to submit reading.';
            });
        });

        content.appendChild(manualForm);
        content.appendChild(list);
        loadTanks();
    },
};
