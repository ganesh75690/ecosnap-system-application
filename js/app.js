// ================== SAMPLE DATA ==================
const reports = [
  { id: "#001", photo: "https://via.placeholder.com/50", location: "Downtown Plaza", description: "Overflowing bin near park", reporter: "Alice", date: "2025-09-01", status: "Pending" },
  { id: "#002", photo: "https://via.placeholder.com/50", location: "Residential Zone", description: "Improper household dumping", reporter: "Bob", date: "2025-09-02", status: "Assigned" },
  { id: "#003", photo: "https://via.placeholder.com/50", location: "Industrial Area", description: "Spilled toxic waste", reporter: "Charlie", date: "2025-09-03", status: "Completed" },
  { id: "#004", photo: "https://via.placeholder.com/50", location: "Highway Exit", description: "Illegal dumping site", reporter: "Diana", date: "2025-09-04", status: "Escalated" },
  { id: "#005", photo: "https://via.placeholder.com/50", location: "City Park", description: "Litter after weekend event", reporter: "Emma", date: "2025-09-05", status: "Pending" },
  { id: "#006", photo: "https://via.placeholder.com/50", location: "Market District", description: "Multiple overflowing bins", reporter: "Carlos", date: "2025-09-06", status: "Pending" }
];

const trucks = [
  { id: "WG-001", driver: "John Smith", route: "Downtown", status: "Active" },
  { id: "WG-002", driver: "Maria Garcia", route: "Residential", status: "Active" },
  { id: "WG-003", driver: "Ali Khan", route: "Industrial", status: "Under Maintenance" },
  { id: "WG-004", driver: "Lisa Brown", route: "Industrial", status: "Active" },
  { id: "WG-005", driver: "Robert Johnson", route: "Depot", status: "Inactive" },
  { id: "WG-006", driver: "Jennifer Lee", route: "City Center", status: "Active" }
];

const routes = [
  { date: "2025-09-01", truck: "WG-001", driver: "John Smith", stops: 8, completed: 5 },
  { date: "2025-09-01", truck: "WG-002", driver: "Maria Garcia", stops: 6, completed: 6 },
  { date: "2025-09-01", truck: "WG-003", driver: "Ali Khan", stops: 10, completed: 2 },
  { date: "2025-09-01", truck: "WG-004", driver: "Lisa Brown", stops: 10, completed: 3 },
  { date: "2025-09-01", truck: "WG-005", driver: "Robert Johnson", stops: 9, completed: 8 },
  { date: "2025-09-01", truck: "WG-006", driver: "Jennifer Lee", stops: 10, completed: 7 }
];

const events = [
  { name: "Beach Cleanup", date: "2025-09-10", location: "Sunny Beach" },
  { name: "Tree Plantation Drive", date: "2025-09-15", location: "Green Park" },
  { name: "Community Recycling Workshop", date: "2025-09-20", location: "Town Hall" }
];

const volunteers = [
  { name: "Emma Johnson", event: "Beach Cleanup", status: "Confirmed" },
  { name: "Liam Brown", event: "Tree Plantation Drive", status: "Pending" },
  { name: "Olivia Davis", event: "Community Recycling Workshop", status: "Cancelled" }
];

const training = [
  { title: "Safety Guidelines", type: "PDF" },
  { title: "Truck Maintenance Training", type: "Video" },
  { title: "Waste Sorting Checklist", type: "Checklist" }
];

const driverStops = [
  { stop: "Stop 1", location: "Central Park Bin #5" },
  { stop: "Stop 2", location: "5th Avenue Bin #2" },
  { stop: "Stop 3", location: "Library Street Bin #8" }
];

// ================== COMPONENT LOADER ==================
async function loadComponent(sectionId, file) {
  const res = await fetch(`components/${file}`);
  const html = await res.text();
  document.getElementById(sectionId).innerHTML = html;

  // Populate after loading
  if (file === "reports.html") renderReports();
  if (file === "trucks.html") populateTrucks();
  if (file === "routes.html") populateRoutes();
  if (file === "community.html") populateCommunity();
  if (file === "training.html") populateTraining();
  if (file === "driver.html") populateDriver();
  if (file === "analytics.html" || file === "dashboard.html") initCharts();
}

function initApp() {
  loadComponent("dashboardSection", "dashboard.html");
  loadComponent("reportsSection", "reports.html");
  loadComponent("trucksSection", "trucks.html");
  loadComponent("routesSection", "routes.html");
  loadComponent("analyticsSection", "analytics.html");
  loadComponent("communitySection", "community.html");
  loadComponent("trainingSection", "training.html");
  loadComponent("driverScreen", "driver.html");
  loadComponent("modalsContainer", "modals.html");
}
document.addEventListener("DOMContentLoaded", initApp);

// ================== LOGIN / LOGOUT ==================
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("loginScreen").classList.add("hidden");
      document.getElementById("mainDashboard").classList.remove("hidden");
      showSection("dashboard");
    });
  }
});

function logout() {
  document.getElementById("mainDashboard").classList.add("hidden");
  document.getElementById("driverScreen").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
}

// ================== SIDEBAR NAVIGATION ==================
function showSection(section, linkEl) {
  ["dashboard", "reports", "trucks", "pickup", "feedback", "analytics", "community", "training"].forEach(id => {
    const el = document.getElementById(`${id}Section`);
    if (el) el.classList.add("hidden");
  });
  const target = document.getElementById(`${section}Section`);
  if (target) target.classList.remove("hidden");

  // Update active link styling
  document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
  if (linkEl) linkEl.classList.add("active");
}

// ================== DRIVER MODE ==================
function switchToDriverMode() {
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("mainDashboard").classList.add("hidden");
  document.getElementById("driverScreen").classList.remove("hidden");
}
function switchToAdminMode() {
  document.getElementById("driverScreen").classList.add("hidden");
  document.getElementById("mainDashboard").classList.remove("hidden");
  showSection("dashboard");
}

// ================== REPORTS ==================
const truckList = ["Truck A", "Truck B", "Truck C"];
let truckIndex = 0;

function autoAssignTruck() {
  const truck = truckList[truckIndex % truckList.length];
  truckIndex++;
  return truck;
}

function renderReports() {
  const tbody = document.getElementById("reportsTableBody");
  if (!tbody) return;
  tbody.innerHTML = "";

  reports.forEach((report) => {
    const assignedTruck = autoAssignTruck();
    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="p-3">${report.id}</td>
      <td class="p-3"><img src="${report.photo}" alt="photo" class="rounded"></td>
      <td class="p-3"><i class="fas fa-map-marker-alt text-red-500 mr-1"></i>${report.location}</td>
      <td class="p-3">${report.description}</td>
      <td class="p-3">${report.reporter}</td>
      <td class="p-3 assigned-truck">${assignedTruck}</td>
      <td class="p-3 status text-blue-600">Assigned</td>
      <td class="p-3 flex items-center gap-2">
        <button onclick="markDone(this)" class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs">Done</button>
        <div class="relative">
          <button onclick="this.nextElementSibling.classList.toggle('hidden')" class="px-2 text-gray-600 hover:text-gray-900">⋮</button>
          <div class="absolute right-0 mt-2 w-32 bg-white border rounded shadow-md z-10 hidden">
            ${truckList.map(t => `
              <button onclick="reassignTruck(this, '${t}')" class="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">${t}</button>
            `).join("")}
          </div>
        </div>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function markDone(button) {
  const row = button.closest("tr");
  const statusCell = row.querySelector(".status");
  statusCell.textContent = "Done";
  statusCell.className = "p-3 status text-green-600";
}

function reassignTruck(button, truckName) {
  const row = button.closest("tr");
  row.querySelector(".assigned-truck").textContent = truckName;
  const statusCell = row.querySelector(".status");
  statusCell.textContent = "Reassigned";
  statusCell.className = "p-3 status text-yellow-600";
}


// ================== TRUCKS ==================
function populateTrucks() {
  const grid = document.getElementById("trucksGrid");
  if (!grid) return;
  grid.innerHTML = "";
  trucks.forEach(t => {
    grid.innerHTML += `
      <div class="bg-white p-6 rounded-xl shadow">
        <h3 class="text-lg font-bold mb-2">Truck ${t.id}</h3>
        <p class="text-gray-700 mb-1"><i class="fas fa-user mr-2"></i>Driver: ${t.driver}</p>
        <p class="text-gray-700 mb-1"><i class="fas fa-map mr-2"></i>Route: ${t.route}</p>
        <p class="text-gray-700 mb-3"><i class="fas fa-cogs mr-2"></i>Status: ${t.status}</p>
      </div>
    `;
  });
}

// ================== COMMUNITY ==================
function populateCommunity() {
  const eventsList = document.getElementById("eventsList");
  const volTable = document.querySelector("#volunteersTable");
  if (eventsList) {
    eventsList.innerHTML = "";
    events.forEach(e => {
      eventsList.innerHTML += `
        <div class="bg-white p-6 rounded-xl shadow">
          <h4 class="text-lg font-bold mb-2">${e.name}</h4>
          <p class="text-gray-600 mb-2"><i class="fas fa-calendar mr-2"></i>${e.date}</p>
          <p class="text-gray-600 mb-4"><i class="fas fa-map-marker-alt mr-2"></i>${e.location}</p>
          <button class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">Register</button>
        </div>
      `;
    });
  }
  if (volTable) {
    volTable.innerHTML = "";
    volunteers.forEach(v => {
      volTable.innerHTML += `
        <tr>
          <td class="p-3">${v.name}</td>
          <td class="p-3">${v.event}</td>
          <td class="p-3 ${v.status === "Confirmed" ? "text-green-600" : v.status === "Pending" ? "text-yellow-600" : "text-red-600"}">${v.status}</td>
        </tr>
      `;
    });
  }
}

// ================== TRAINING ==================
function populateTraining() {
  const grid = document.getElementById("trainingMaterials");
  if (!grid) return;
  grid.innerHTML = "";
  training.forEach(t => {
    const icon = t.type === "PDF" ? "fa-file-pdf" : t.type === "Video" ? "fa-video" : "fa-list-check";
    grid.innerHTML += `
      <div class="bg-white p-6 rounded-xl shadow">
        <h4 class="text-lg font-bold mb-2">${t.title}</h4>
        <p class="text-gray-600 mb-2"><i class="fas ${icon} mr-2"></i>${t.type}</p>
        <button class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">Open</button>
      </div>
    `;
  });
}

// ================== DRIVER ==================
function populateDriver() {
  const container = document.getElementById("driverStops");
  if (!container) return;
  container.innerHTML = "";
  driverStops.forEach(s => {
    container.innerHTML += `
      <div class="bg-white p-4 rounded-lg shadow">
        <p class="font-bold">${s.stop}</p>
        <p class="text-gray-600">${s.location}</p>
      </div>
    `;
  });
}

// ================== MODALS ==================
function showModal(id) {
  document.getElementById(id).classList.add("show");
}
function closeModal(id) {
  document.getElementById(id).classList.remove("show");
}
function assignWork() {
  alert("Reports assigned successfully ✅");
  closeModal("assignModal");
}

// Add Event Form
document.addEventListener("submit", (e) => {
  if (e.target.id === "addEventForm") {
    e.preventDefault();
    alert("New event added 🎉");
    closeModal("addEventModal");
  }
});

// Upload Training Material
document.addEventListener("submit", (e) => {
  if (e.target.id === "uploadTrainingForm") {
    e.preventDefault();
    alert("Training material uploaded 📚");
  }
});

// ================== ANALYTICS (CHARTS) ==================
function initCharts() {
  const ctx1 = document.getElementById("reportsChart");
  if (ctx1) {
    new Chart(ctx1, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Reports",
            data: [5, 9, 7, 6, 8, 4, 10],
            borderColor: "rgb(34,197,94)",
            tension: 0.4,
          },
        ],
      },
    });
  }

  const ctx2 = document.getElementById("completionChart");
  if (ctx2) {
    new Chart(ctx2, {
      type: "doughnut",
      data: {
        labels: ["Completed", "Pending"],
        datasets: [
          {
            data: [75, 25],
            backgroundColor: ["rgb(34,197,94)", "rgb(234,179,8)"],
          },
        ],
      },
    });
  }
}
