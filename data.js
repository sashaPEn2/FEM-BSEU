const DEFAULT_DATA = {
  departments: {
    national_economy: {
      name: "Кафедра национальной экономики и государственного регулирования",
      achievements: { publications: 37, olympiads: 18, conferences: 22, grants: 6 }
    },
    industrial_economy: {
      name: "Кафедра экономики промышленных предприятий",
      achievements: { publications: 41, olympiads: 13, conferences: 27, grants: 9 }
    },
    management: {
      name: "Кафедра организации и управления",
      achievements: { publications: 33, olympiads: 25, conferences: 20, grants: 4 }
    },
    agro: {
      name: "Кафедра экономики АПК и природопользования",
      achievements: { publications: 29, olympiads: 16, conferences: 19, grants: 7 }
    }
  },
  snils: [
    { id: "ne-analitika", name: "СНИЛ «Макроаналитика»", department: "national_economy", achievements: { publications: 14, olympiads: 6, conferences: 9, grants: 2 } },
    { id: "ne-regulation", name: "СНИЛ «Госрегулирование»", department: "national_economy", achievements: { publications: 11, olympiads: 4, conferences: 7, grants: 3 } },
    { id: "ind-tech", name: "СНИЛ «Промышленная эффективность»", department: "industrial_economy", achievements: { publications: 17, olympiads: 5, conferences: 12, grants: 4 } },
    { id: "ind-digital", name: "СНИЛ «Цифровая фабрика»", department: "industrial_economy", achievements: { publications: 12, olympiads: 3, conferences: 8, grants: 2 } },
    { id: "man-leader", name: "СНИЛ «Лидерство и процессы»", department: "management", achievements: { publications: 13, olympiads: 9, conferences: 8, grants: 1 } },
    { id: "man-hr", name: "СНИЛ «Управление персоналом»", department: "management", achievements: { publications: 10, olympiads: 7, conferences: 6, grants: 1 } },
    { id: "agro-res", name: "СНИЛ «Устойчивое природопользование»", department: "agro", achievements: { publications: 12, olympiads: 5, conferences: 7, grants: 3 } },
    { id: "agro-econ", name: "СНИЛ «Экономика АПК будущего»", department: "agro", achievements: { publications: 9, olympiads: 4, conferences: 6, grants: 2 } }
  ],
  individuals: [
    { student: "Иванова Мария", department: "national_economy", achievements: { publications: 2, olympiads: 1, conferences: 1, grants: 0 }, note: "Вне СНИЛ" },
    { student: "Петров Артём", department: "industrial_economy", achievements: { publications: 1, olympiads: 2, conferences: 1, grants: 0 }, note: "Индивидуальный трек" },
    { student: "Сидорова Алина", department: "management", achievements: { publications: 2, olympiads: 1, conferences: 0, grants: 1 }, note: "Вне СНИЛ" },
    { student: "Журавлёв Олег", department: "agro", achievements: { publications: 1, olympiads: 1, conferences: 2, grants: 0 }, note: "Индивидуальный трек" }
  ]
};

const STORAGE_KEY = "femExpoCMS";

function getData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(DEFAULT_DATA);
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetData() {
  localStorage.removeItem(STORAGE_KEY);
}

function total(achievements) {
  return Object.values(achievements).reduce((acc, n) => acc + Number(n || 0), 0);
}

function metricCards(achievements) {
  return [
    ["Публикации", achievements.publications || 0],
    ["Олимпиады", achievements.olympiads || 0],
    ["Конференции", achievements.conferences || 0],
    ["Гранты", achievements.grants || 0]
  ];
}

function renderMetricGrid(target, achievements) {
  target.innerHTML = metricCards(achievements)
    .map(([title, value]) => `<article class="card"><h3>${title}</h3><div class="big-number">${value}</div></article>`)
    .join("");
}
