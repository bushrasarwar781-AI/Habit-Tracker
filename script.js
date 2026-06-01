let habits = JSON.parse(localStorage.getItem("habits")) || [];
let completions = JSON.parse(localStorage.getItem("completions")) || {};

let currentDate = new Date();

function saveData() {
    localStorage.setItem("habits", JSON.stringify(habits));
    localStorage.setItem("completions", JSON.stringify(completions));
}

function getMonday(date) {

    let d = new Date(date);

    let day = d.getDay();

    let diff = d.getDate() - day + (day === 0 ? -6 : 1);

    return new Date(d.setDate(diff));
}

function formatDate(date) {

    return date.toISOString().split("T")[0];
}

function addHabit() {

    let input = document.getElementById("habitInput");

    let name = input.value.trim();

    if (!name) return;

    habits.push({
        id: Date.now(),
        name: name
    });

    input.value = "";

    saveData();

    renderTable();
}

function deleteHabit(id) {

    habits = habits.filter(h => h.id !== id);

    saveData();

    renderTable();
}

function renameHabit(id) {

    let habit = habits.find(h => h.id === id);

    let newName = prompt("Rename habit:", habit.name);

    if (!newName) return;

    habit.name = newName;

    saveData();

    renderTable();
}

function toggleHabit(id, date) {

    if (!completions[date]) {
        completions[date] = [];
    }

    let index = completions[date].indexOf(id);

    if (index === -1) {
        completions[date].push(id);
    }
    else {
        completions[date].splice(index, 1);
    }

    saveData();

    renderTable();
}

function calculateStreak(habitId) {

    let streak = 0;

    let date = new Date();

    while (true) {

        let key = formatDate(date);

        if (
            completions[key] &&
            completions[key].includes(habitId)
        ) {
            streak++;
        }
        else {
            break;
        }

        date.setDate(date.getDate() - 1);
    }

    return streak;
}

function renderTable() {

    let table = document.getElementById("habitTable");

    let emptyState = document.getElementById("emptyState");

    if (habits.length === 0) {

        table.innerHTML = "";

        emptyState.style.display = "block";

        return;
    }

    emptyState.style.display = "none";

    let monday = getMonday(currentDate);

    let html = "<tr><th>Habit</th>";

    let weekDates = [];

    for (let i = 0; i < 7; i++) {

        let day = new Date(monday);

        day.setDate(monday.getDate() + i);

        weekDates.push(day);

        html += `<th>${day.toLocaleDateString("en-US",{weekday:"short"})}</th>`;
    }

    html += "<th>Streak</th><th>Actions</th></tr>";

    let today = formatDate(new Date());

    habits.forEach(habit => {

        html += `<tr>`;

        html += `<td>${habit.name}</td>`;

        weekDates.forEach(day => {

            let dateString = formatDate(day);

            let checked =
                completions[dateString] &&
                completions[dateString].includes(habit.id);

            let classes = "";

            if (checked) classes += "checked ";

            if (dateString === today) classes += "today";

            html += `
            <td
            class="${classes}"
            onclick="toggleHabit(${habit.id},'${dateString}')">
            ${checked ? "✓" : ""}
            </td>`;
        });

        html += `<td>${calculateStreak(habit.id)}</td>`;

        html += `
        <td>
            <button class="action-btn"
            onclick="renameHabit(${habit.id})">
            Rename
            </button>

            <button class="action-btn"
            onclick="deleteHabit(${habit.id})">
            Delete
            </button>
        </td>`;

        html += "</tr>";
    });

    table.innerHTML = html;

    document.getElementById("weekLabel").innerText =
        "Week Starting: " +
        monday.toDateString();
}

function changeWeek(value) {

    currentDate.setDate(
        currentDate.getDate() + value * 7
    );

    renderTable();
}

function goToCurrentWeek() {

    currentDate = new Date();

    renderTable();
}

renderTable();