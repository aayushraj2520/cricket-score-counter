/* =========================
   ELEMENT REFERENCES
   ========================= */

// Score display elements
const teamHomeScoreEl = document.getElementById("team-home-score");
const teamGuestScoreEl = document.getElementById("team-guest-score");

// Score button containers (event delegation)
const teamHomeScoreBtns = document.getElementById("team-home-score-btns");
const teamGuestScoreBtns = document.getElementById("team-guest-score-btns");

// Sidebar related elements
const menuBtn = document.getElementById("menu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const resetBtn = document.getElementById("reset-btn");

/* =========================
   APPLICATION STATE
   ========================= */

// Team Home state
let teamHomeScore = 0;
let teamHomeBalls = 0;

// Team Guest state
let teamGuestScore = 0;
let teamGuestBalls = 0;

/* =========================
   INITIAL UI SETUP
   ========================= */

// Initialize scores on UI
teamHomeScoreEl.textContent = teamHomeScore;
teamGuestScoreEl.textContent = teamGuestScore;

/* =========================
   TEAM HOME EVENTS
   ========================= */

// Handle clicks on Team Home score buttons using event delegation
teamHomeScoreBtns.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const score = parseInt(e.target.dataset.score);

    teamHomeScore += score;
    teamHomeBalls += 1;

    teamHomeScoreEl.textContent = teamHomeScore;
    updateTeamHomeBallsCount();
  }
});

// Update Team Home overs and balls display
function updateTeamHomeBallsCount() {
  let overs = parseInt(teamHomeBalls / 6);
  let balls = teamHomeBalls % 6;

  let ballsString = `Balls : ${overs} Overs ${balls} balls`;
  document.getElementById("team-home-balls").textContent = ballsString;
}

/* =========================
   TEAM GUEST EVENTS
   ========================= */

// Handle clicks on Team Guest score buttons using event delegation
teamGuestScoreBtns.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const score = parseInt(e.target.dataset.score);

    teamGuestScore += score;
    teamGuestBalls += 1;

    teamGuestScoreEl.textContent = teamGuestScore;
    updateTeamGuestBallsCount();
  }
});

// Update Team Guest overs and balls display
function updateTeamGuestBallsCount() {
  let overs = parseInt(teamGuestBalls / 6);
  let balls = teamGuestBalls % 6;

  let ballsString = `Balls : ${overs} Overs ${balls} balls`;
  document.getElementById("team-guest-balls").textContent = ballsString;
}

/* =========================
   SIDEBAR / MENU LOGIC
   ========================= */

// Toggle sidebar open/close when menu button is clicked
menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
});

// Close sidebar when overlay is clicked
overlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});

/* =========================
   RESET MATCH LOGIC
   ========================= */

// Reset all scores and balls when reset button is clicked
resetBtn.addEventListener("click", () => {
  // Reset state values
  teamHomeScore = 0;
  teamHomeBalls = 0;
  teamGuestScore = 0;
  teamGuestBalls = 0;

  // Update UI
  teamHomeScoreEl.textContent = teamHomeScore;
  teamGuestScoreEl.textContent = teamGuestScore;

  document.getElementById("team-home-balls").textContent =
    "Balls : 0 Overs 0 balls";
  document.getElementById("team-guest-balls").textContent =
    "Balls : 0 Overs 0 balls";

  // Close sidebar after reset
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});
