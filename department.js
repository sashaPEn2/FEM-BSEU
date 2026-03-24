(function renderDepartment() {
  const data = getData();
  const id = document.body.dataset.department;
  const dept = data.departments[id];
  if (!dept) return;

  document.getElementById("dept-name").textContent = dept.name;
  document.getElementById("dept-total").textContent = total(dept.achievements);
  renderMetricGrid(document.getElementById("dept-metrics"), dept.achievements);

  const snils = data.snils.filter((s) => s.department === id);
  const snilSelect = document.getElementById("snil-select");
  snilSelect.innerHTML = `<option value="">Выберите СНИЛ</option>` +
    snils.map((s) => `<option value="${s.id}">${s.name}</option>`).join("");

  snilSelect.addEventListener("change", () => {
    const selected = snils.find((s) => s.id === snilSelect.value);
    const box = document.getElementById("snil-view");
    if (!selected) {
      box.innerHTML = `<p class="note">Выберите СНИЛ, чтобы увидеть достижения по типам.</p>`;
      return;
    }
    box.innerHTML = `
      <div class="card">
        <h3>${selected.name}</h3>
        <p>Суммарно: <strong>${total(selected.achievements)}</strong></p>
      </div>
      <div id="snil-metrics" class="grid" style="margin-top:10px;"></div>
    `;
    renderMetricGrid(document.getElementById("snil-metrics"), selected.achievements);
  });

  const snilLinks = document.getElementById("snil-links");
  snilLinks.innerHTML = snils.map((s) => `<li><a href="../snils/${s.id}.html">${s.name}</a></li>`).join("");

  const indiv = data.individuals.filter((i) => i.department === id);
  const indivRoot = document.getElementById("individual-list");
  indivRoot.innerHTML = indiv.map((i) => `
    <li>
      <strong>${i.student}</strong> <span class="badge">${i.note}</span><br>
      Публикации: ${i.achievements.publications}, Олимпиады: ${i.achievements.olympiads},
      Конференции: ${i.achievements.conferences}, Гранты: ${i.achievements.grants}.
      <strong>Итого: ${total(i.achievements)}</strong>
    </li>
  `).join("") || "<li>Нет индивидуальных достижений.</li>";
})();
