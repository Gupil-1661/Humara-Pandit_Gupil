let clients = JSON.parse(localStorage.getItem("clients")) || [];

function saveClients() {
  localStorage.setItem("clients", JSON.stringify(clients));
}

function updateDashboard() {
  const totalClientsElement = document.getElementById("totalClients");
  const pendingCountElement = document.getElementById("pendingCount");
  const completedCountElement = document.getElementById("completedCount");

  if (!totalClientsElement) {
    return;
  }

  const totalClients = clients.length;

  const pendingCount = clients.filter(function(client) {
    return client.status === "Pending";
  }).length;

  const completedCount = clients.filter(function(client) {
    return client.status === "Completed";
  }).length;

  totalClientsElement.innerText = totalClients;
  pendingCountElement.innerText = pendingCount;
  completedCountElement.innerText = completedCount;
}

const clientForm = document.getElementById("clientForm");

if (clientForm) {
  clientForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const client = {
      id: Date.now(),
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      dob: document.getElementById("dob").value,
      service: document.getElementById("service").value,
      status: document.getElementById("status").value,
      notes: document.getElementById("notes").value
    };

    clients.push(client);
    saveClients();

    alert("Client added successfully");

    window.location.href = "manage-clients.html";
  });
}

function displayClients(data) {
  const clientTable = document.getElementById("clientTable");

  if (!clientTable) {
    return;
  }

  clientTable.innerHTML = "";

  if (data.length === 0) {
    clientTable.innerHTML = `
      <tr>
        <td colspan="5">No client records found</td>
      </tr>
    `;
    return;
  }

  data.forEach(function(client) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${client.name}</td>
      <td>${client.phone}</td>
      <td>${client.service}</td>
      <td>${client.status}</td>
      <td>
        <button class="view-btn" onclick="viewClient(${client.id})">View</button>
        <button class="status-btn" onclick="changeStatus(${client.id})">Change Status</button>
        <button class="delete-btn" onclick="deleteClient(${client.id})">Delete</button>
      </td>
    `;

    clientTable.appendChild(row);
  });
}

function viewClient(id) {
  localStorage.setItem("selectedClientId", id);
  window.location.href = "client-details.html";
}

function changeStatus(id) {
  clients = clients.map(function(client) {
    if (client.id === id) {
      if (client.status === "Pending") {
        client.status = "Completed";
      } else {
        client.status = "Pending";
      }
    }

    return client;
  });

  saveClients();
  displayClients(clients);
  updateDashboard();
}

function deleteClient(id) {
  const confirmDelete = confirm("Are you sure you want to delete this client?");

  if (!confirmDelete) {
    return;
  }

  clients = clients.filter(function(client) {
    return client.id !== id;
  });

  saveClients();
  displayClients(clients);
  updateDashboard();
}

const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", function() {
    const searchValue = searchInput.value.toLowerCase();

    const filteredClients = clients.filter(function(client) {
      return (
        client.name.toLowerCase().includes(searchValue) ||
        client.phone.includes(searchValue)
      );
    });

    displayClients(filteredClients);
  });
}

function displayClientDetails() {
  const clientDetails = document.getElementById("clientDetails");

  if (!clientDetails) {
    return;
  }

  const selectedClientId = Number(localStorage.getItem("selectedClientId"));

  const client = clients.find(function(item) {
    return item.id === selectedClientId;
  });

  if (!client) {
    clientDetails.innerHTML = `
      <h2>No Client Found</h2>
      <p>Please go back and select a client from manage clients page.</p>
      <a href="manage-clients.html">Back to Manage Clients</a>
    `;
    return;
  }

  clientDetails.innerHTML = `
    <h2>${client.name}</h2>

    <p><strong>Phone:</strong> ${client.phone}</p>
    <p><strong>Email:</strong> ${client.email || "Not provided"}</p>
    <p><strong>Date of Birth:</strong> ${client.dob}</p>
    <p><strong>Service:</strong> ${client.service}</p>
    <p><strong>Status:</strong> ${client.status}</p>
    <p><strong>Notes:</strong> ${client.notes || "No notes added"}</p>

    <br>

    <button onclick="changeStatus(${client.id})">Change Status</button>
    <button class="delete-btn" onclick="deleteAndGoBack(${client.id})">Delete Client</button>

    <br><br>

    <a href="manage-clients.html">Back to Manage Clients</a>
  `;
}

function deleteAndGoBack(id) {
  const confirmDelete = confirm("Are you sure you want to delete this client?");

  if (!confirmDelete) {
    return;
  }

  clients = clients.filter(function(client) {
    return client.id !== id;
  });

  saveClients();

  window.location.href = "manage-clients.html";
}

updateDashboard();
displayClients(clients);
displayClientDetails();