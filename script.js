let requests = [];
let totalBill = 0;

// ADD REQUEST
function addRequest(){

  const customer =
  document.getElementById("customerName").value;

  const vehicle =
  document.getElementById("vehicleName").value;

  const service =
  document.getElementById("serviceType").value;

  if(customer === "" || vehicle === "" || service === ""){
    alert("Please fill all fields");
    return;
  }

  requests.push({
    customer,
    vehicle,
    service,
    technician:"Not Assigned",
    status:"Pending"
  });

  displayRequests();
  updateSelect();
  updateStats();

  document.getElementById("customerName").value = "";
  document.getElementById("vehicleName").value = "";
  document.getElementById("serviceType").value = "";
}

// DISPLAY REQUESTS
function displayRequests(){

  const table =
  document.getElementById("requestTable");

  table.innerHTML = "";

  requests.forEach((req,index)=>{

    let statusClass = "pending";

    if(req.status === "In Progress"){
      statusClass = "progress";
    }

    if(req.status === "Completed"){
      statusClass = "complete";
    }

    table.innerHTML += `
      <tr>
        <td>${req.customer}</td>
        <td>${req.vehicle}</td>
        <td>${req.service}</td>
        <td>${req.technician}</td>

        <td>
          <span class="status ${statusClass}">
            ${req.status}
          </span>
        </td>
      </tr>
    `;
  });
}

// UPDATE SELECT
function updateSelect(){

  const select =
  document.getElementById("requestSelect");

  select.innerHTML = "";

  requests.forEach((req,index)=>{

    select.innerHTML += `
      <option value="${index}">
      ${req.customer} - ${req.vehicle}
      </option>
    `;
  });
}

// ASSIGN TECHNICIAN
function assignTechnician(){

  const index =
  document.getElementById("requestSelect").value;

  const tech =
  document.getElementById("technician").value;

  if(requests[index]){

    requests[index].technician = tech;
    requests[index].status = "In Progress";

    displayRequests();
    updateStats();

    alert("Technician Assigned!");
  }
}

// ADD PART
function addPart(){

  const part =
  document.getElementById("partName").value;

  const price =
  parseFloat(document.getElementById("partPrice").value);

  if(part === "" || isNaN(price)){
    alert("Enter valid details");
    return;
  }

  const table =
  document.getElementById("partsTable");

  table.innerHTML += `
    <tr>
      <td>${part}</td>
      <td>₹${price}</td>
    </tr>
  `;

  totalBill += price;

  document.getElementById("totalBill").innerText =
  totalBill;

  updateStats();

  document.getElementById("partName").value = "";
  document.getElementById("partPrice").value = "";
}

// STATS
function updateStats(){

  document.getElementById("totalRequests").innerText =
  requests.length;

  const active =
  requests.filter(r => r.status === "In Progress").length;

  document.getElementById("activeServices").innerText =
  active;

  document.getElementById("revenue").innerText =
  "₹" + totalBill;
}

// SEARCH
function searchCustomer(){

  const input =
  document.getElementById("searchBox").value.toLowerCase();

  const rows =
  document.querySelectorAll("#requestTable tr");

  rows.forEach(row => {

    const text = row.innerText.toLowerCase();

    row.style.display =
    text.includes(input) ? "" : "none";
  });
}