let extensions = [];
let currentFilter = "all";

// Màu nền cho icon từng extension (theo thứ tự hoặc tên)
const iconBgColors = [
  "#CDE7D8", "#D7EAFB", "#F8D7DA", "#F3D9F6", "#E5E2FA", "#D7EAFB",
  "#D7EAFB", "#E5E2FA", "#CDE7D8", "#FCE4D6", "#D7EAFB", "#CDE7D8"
];

function renderExtensions() {
  const list = document.getElementById('extensionsList');
  list.innerHTML = '';
  let filtered = extensions;
  if (currentFilter === "active") filtered = extensions.filter(e => e.isActive);
  if (currentFilter === "inactive") filtered = extensions.filter(e => !e.isActive);

  filtered.forEach((ext, idx) => {
    const card = document.createElement('div');
    card.className = 'extension-card';

    card.innerHTML = `
      <div class="extension-header">
        <span class="icon-circle" style="background:${iconBgColors[idx % iconBgColors.length]}">
          <img src="${ext.logo}" alt="${ext.name} icon" />
        </span>
        <span class="extension-title">${ext.name}</span>
      </div>
      <div class="extension-desc">${ext.description}</div>
      <div class="extension-actions">
        <button class="remove-btn" data-idx="${idx}">Remove</button>
        <label class="toggle-switch">
          <input type="checkbox" ${ext.isActive ? "checked" : ""} data-idx="${idx}">
          <span class="slider"></span>
        </label>
      </div>
    `;
    list.appendChild(card);
  });
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.getAttribute('data-filter');
    renderExtensions();
  }
});

// Remove & toggle actions
document.addEventListener('click', function(e) {
  // Remove
  if (e.target.classList.contains('remove-btn')) {
    const idx = e.target.getAttribute('data-idx');
    extensions.splice(idx, 1);
    renderExtensions();
  }
  // Toggle
  if (e.target.matches('.toggle-switch input')) {
    const idx = e.target.getAttribute('data-idx');
    extensions[idx].isActive = e.target.checked;
    renderExtensions();
  }
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
themeToggle.onclick = function() {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    themeIcon.src = './assets/images/icon-sun.svg';
    themeIcon.alt = 'Light mode';
  } else {
    themeIcon.src = './assets/images/icon-moon.svg';
    themeIcon.alt = 'Dark mode';
  }
};

// Fetch data.json and render
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    extensions = data;
    renderExtensions();
  });