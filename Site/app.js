const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

const tableBody = document.getElementById("service-table-body");
const filter = document.getElementById("status-filter");
const emptyMessage = document.getElementById("empty-message");

function renderServices(selectedStatus) {

    tableBody.innerHTML = "";

    let filtered = services;

    if (selectedStatus !== "all") {
        filtered = services.filter(
            service => service.status === selectedStatus
        );
    }

    if (filtered.length === 0) {
        emptyMessage.classList.remove("hidden");
    } else {
        emptyMessage.classList.add("hidden");
    }

    filtered.forEach(service => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${service.name}</td>
            <td>
                <span class="badge ${service.status.toLowerCase()}">
                    ${service.status}
                </span>
            </td>
            <td>${service.update}</td>
        `;

        tableBody.appendChild(row);
    });
}

renderServices("all");

filter.addEventListener("change", function () {
    renderServices(this.value);
});

const form = document.getElementById("incident-form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const service = document.getElementById("service-select").value;
    const summary = document.getElementById("summary").value.trim();

    const serviceError =
        document.getElementById("service-error");

    const summaryError =
        document.getElementById("summary-error");

    const successMessage =
        document.getElementById("success-message");

    serviceError.textContent = "";
    summaryError.textContent = "";
    successMessage.textContent = "";

    let valid = true;

    if (service === "") {
        serviceError.textContent =
            "Please select a service.";
        valid = false;
    }

    if (
        summary.length < 10 ||
        summary.length > 120
    ) {
        summaryError.textContent =
            "Summary must contain 10-120 characters.";
        valid = false;
    }

    if (valid) {

        successMessage.textContent =
            `Demo report accepted for ${service}`;

        form.reset();
    }
});