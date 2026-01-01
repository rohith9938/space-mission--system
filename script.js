function goToDashboard() {
  window.location.href = "dashboard.html";
}

/* ===== MISSION CRUD SYSTEM WITH DATE, TIME, PLACE ===== */

let missions = JSON.parse(localStorage.getItem("missions")) || [];

function addMission() {
  let name = document.getElementById("missionName").value;
  let date = document.getElementById("missionDate").value;
  let time = document.getElementById("missionTime").value;
  let place = document.getElementById("missionPlace").value;

  if (name === "" || date === "" || time === "" || place === "") {
    alert("Please fill all mission details!");
    return;
  }

  let mission = {
    name: name,
    date: date,
    time: time,
    place: place
  };

  missions.push(mission);

  localStorage.setItem("missions", JSON.stringify(missions));

  document.getElementById("missionName").value = "";
  document.getElementById("missionDate").value = "";
  document.getElementById("missionTime").value = "";
  document.getElementById("missionPlace").value = "";

  displayMissions();
}

function deleteMission(index) {
  missions.splice(index, 1);
  localStorage.setItem("missions", JSON.stringify(missions));
  displayMissions();
}

function updateMission(index) {
  let newName = prompt("Enter new mission name:", missions[index].name);
  let newDate = prompt("Enter new mission date:", missions[index].date);
  let newTime = prompt("Enter new mission time:", missions[index].time);
  let newPlace = prompt("Enter new mission place:", missions[index].place);

  if (newName && newDate && newTime && newPlace) {
    missions[index].name = newName;
    missions[index].date = newDate;
    missions[index].time = newTime;
    missions[index].place = newPlace;

    localStorage.setItem("missions", JSON.stringify(missions));
    displayMissions();
  }
}

function displayMissions() {
  let list = document.getElementById("missionList");
  if (!list) return;

  list.innerHTML = "";

  missions.forEach((mission, index) => {
    list.innerHTML += `
      <li>
        <b>${mission.name}</b><br>
        📅 Date: ${mission.date} |
        ⏰ Time: ${mission.time} |
        📍 Place: ${mission.place} <br>
        <button onclick="updateMission(${index})">Update</button>
        <button onclick="deleteMission(${index})">Delete</button>
      </li>
    `;
  });
}

displayMissions();
