(function adminCMS() {
  const jsonArea = document.getElementById("json-data");
  const status = document.getElementById("status");

  function refresh() {
    jsonArea.value = JSON.stringify(getData(), null, 2);
  }

  refresh();

  document.getElementById("save-json").addEventListener("click", () => {
    try {
      const parsed = JSON.parse(jsonArea.value);
      saveData(parsed);
      status.textContent = "Сохранено.";
      status.style.color = "green";
    } catch {
      status.textContent = "Ошибка JSON. Проверьте формат.";
      status.style.color = "crimson";
    }
  });

  document.getElementById("reset-data").addEventListener("click", () => {
    resetData();
    refresh();
    status.textContent = "Данные сброшены к значениям по умолчанию.";
    status.style.color = "#6b5315";
  });
})();
