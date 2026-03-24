(function renderHome() {
  const data = getData();
  const root = document.getElementById("department-list");
  const links = {
    national_economy: "departments/national-economy.html",
    industrial_economy: "departments/industrial-economy.html",
    management: "departments/management.html",
    agro: "departments/agro.html"
  };

  root.innerHTML = Object.entries(data.departments)
    .map(([id, dept]) => `
      <article class="card">
        <h3>${dept.name}</h3>
        <p>Всего достижений: <strong>${total(dept.achievements)}</strong></p>
        <div style="margin-top: 12px;"><a href="${links[id]}">Открыть страницу кафедры →</a></div>
      </article>
    `)
    .join("");
})();
