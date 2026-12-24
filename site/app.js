const services = [
  { name: "Employee Portal", status: "Operational", update: "Sign-in and navigation are working normally." },
  { name: "Payments API", status: "Degraded", update: "Payment confirmations may take longer than usual." },
  { name: "Notification Service", status: "Outage", update: "Email notifications are temporarily unavailable." }
];
const get = (id) => document.getElementById(id);

function render() {
  const choice = get("filter").value;
  const list = services.filter((s) => choice === "All" || s.status === choice);
  get("rows").innerHTML = list.map((s) =>
    `<tr><td>${s.name}</td><td><span class="badge ${s.status}">${s.status}</span></td><td>${s.update}</td></tr>`
  ).join("");
  get("empty").hidden = list.length > 0;
}

["Operational", "Degraded", "Outage"].forEach((status) => {
  get("count-" + status).textContent = services.filter((s) => s.status === status).length;
});
services.forEach((s) => get("service").add(new Option(s.name, s.name)));
get("filter").addEventListener("change", render);

get("incident-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const service = get("service").value;
  const length = get("summary").value.trim().length;
  const validSummary = length >= 10 && length <= 120;
  get("service-error").textContent = service ? "" : "Please select a service.";
  get("summary-error").textContent = validSummary ? "" : "Summary must be 10-120 characters.";
  get("success").textContent = service && validSummary ? "Demo report accepted for " + service : "";
});
render();
