(function renderSnilPage() {
  const data = getData();
  const snilId = document.body.dataset.snil;
  const snil = data.snils.find((s) => s.id === snilId);
  if (!snil) return;

  const dept = data.departments[snil.department];
  document.getElementById("snil-name").textContent = snil.name;
  document.getElementById("snil-department").textContent = dept?.name || "Неизвестная кафедра";
  document.getElementById("snil-total").textContent = total(snil.achievements);
  renderMetricGrid(document.getElementById("snil-metrics"), snil.achievements);
})();
