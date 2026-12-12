var STORAGE_KEY = "clinicTokens";

function esc(value) {
  var div = document.createElement("div");
  div.textContent = String(value);
  return div.innerHTML;
}

function loadTokens() {
  var saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return [];
  }
  try {
    var tokens = JSON.parse(saved);
    return Array.isArray(tokens) ? tokens : [];
  } catch (error) {
    return [];
  }
}

var clinic = createClinic({ limit: 20, tokens: loadTokens() });

function saveTokens() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clinic.getTokens()));
}

function showMessage(result) {
  var message = document.getElementById("message");
  if (result.ok) {
    message.textContent = "Success." + (result.token !== undefined ? " Token " + result.token + "." : "");
  } else {
    message.textContent = result.error;
  }
}

function renderTokens() {
  var list = document.getElementById("token-list");
  list.innerHTML = "";
  var tokens = clinic.getTokens();
  for (var i = 0; i < tokens.length; i++) {
    var row = document.createElement("tr");
    row.innerHTML =
      "<td>" + tokens[i].token + "</td>" +
      "<td>" + esc(tokens[i].name) + "</td>" +
      "<td>" + esc(tokens[i].phone) + "</td>" +
      '<td><span class="status ' + esc(tokens[i].status) + '">' + esc(tokens[i].status) + "</span></td>";
    list.appendChild(row);
  }
}

document.getElementById("booking-form").addEventListener("submit", function (event) {
  event.preventDefault();
  var result = clinic.book({
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value
  });
  showMessage(result);
  if (result.ok) {
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    saveTokens();
  }
  renderTokens();
});

document.getElementById("cancel-button").addEventListener("click", function () {
  var tokenInput = document.getElementById("cancel-token");
  var token = Number(tokenInput.value);
  var result = clinic.cancel(token);
  showMessage(result);
  if (result.ok) {
    tokenInput.value = "";
    saveTokens();
  }
  renderTokens();
});

document.getElementById("call-next").addEventListener("click", function () {
  var result = clinic.callNext();
  showMessage(result);
  if (result.ok) {
    saveTokens();
  }
  renderTokens();
});

renderTokens();
