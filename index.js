/* =========================================================
   ELEMENT REFERENCES
   ---------------------------------------------------------
   All DOM elements are selected at the top so that:
   - They are easy to find
   - Changes in HTML IDs/classes can be handled from one place
   ========================================================= */

// Score display elements
const teamHomeScoreEl = document.getElementById("team-home-score");
const teamGuestScoreEl = document.getElementById("team-guest-score");

// Containers holding score buttons (used for event delegation)
const teamHomeScoreBtns = document.getElementById("team-home-score-btns");
const teamGuestScoreBtns = document.getElementById("team-guest-score-btns");

// Sidebar & menu related elements
const menuBtn = document.getElementById("menu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const resetBtn = document.getElementById("reset-btn");

/* =========================================================
   APPLICATION STATE
   ---------------------------------------------------------
   These variables represent the current state of the match.
   UI always reflects these values.
   ========================================================= */

// LocalStorage key (single source of truth)
const STORAGE_KEY = "cricket-score-app";

// Team Home state
let teamHomeScore = 0;
let teamHomeBalls = 0;

// Team Guest state
let teamGuestScore = 0;
let teamGuestBalls = 0;

/* =========================================================
   INITIAL LOAD
   ---------------------------------------------------------
   Restore saved match data (if available) when page loads
   ========================================================= */

loadMatchFromLocalStorage();

/**
 * Loads match data from localStorage and updates state + UI
 * Runs once when the application starts
 */
function loadMatchFromLocalStorage() {
  const data = localStorage.getItem(STORAGE_KEY);

  // If no data is saved yet, exit safely
  if (data === null) return;

  const match = JSON.parse(data);

  // Restore state
  teamHomeScore = match.teamHomeScore;
  teamHomeBalls = match.teamHomeBalls;
  teamGuestScore = match.teamGuestScore;
  teamGuestBalls = match.teamGuestBalls;

  // Update UI
  teamHomeScoreEl.textContent = teamHomeScore;
  teamGuestScoreEl.textContent = teamGuestScore;

  updateTeamHomeBallsCount();
  updateTeamGuestBallsCount();
}

/**
 * Saves the current match state to localStorage
 * Called after every score update
 */
function saveMatchToLocalStorage() {
  const matchData = {
    teamHomeScore,
    teamHomeBalls,
    teamGuestScore,
    teamGuestBalls,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(matchData));
}

/* =========================================================
   TEAM HOME EVENTS & HELPERS
   ========================================================= */

/**
 * Handles clicks on Team Home score buttons
 * Uses event delegation for better performance
 */
teamHomeScoreBtns.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;

  const score = parseInt(e.target.dataset.score, 10);

  // Update state
  teamHomeScore += score;
  teamHomeBalls += 1;

  // Update UI
  teamHomeScoreEl.textContent = teamHomeScore;
  updateTeamHomeBallsCount();

  // Persist state
  saveMatchToLocalStorage();
});

/**
 * Updates Team Home overs & balls display
 */
function updateTeamHomeBallsCount() {
  const overs = Math.floor(teamHomeBalls / 6);
  const balls = teamHomeBalls % 6;

  document.getElementById("team-home-balls").textContent =
    `Balls : ${overs} Overs ${balls} balls`;
}

/* =========================================================
   TEAM GUEST EVENTS & HELPERS
   ========================================================= */

/**
 * Handles clicks on Team Guest score buttons
 * Uses event delegation for consistency
 */
teamGuestScoreBtns.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;

  const score = parseInt(e.target.dataset.score, 10);

  // Update state
  teamGuestScore += score;
  teamGuestBalls += 1;

  // Update UI
  teamGuestScoreEl.textContent = teamGuestScore;
  updateTeamGuestBallsCount();

  // Persist state
  saveMatchToLocalStorage();
});

/**
 * Updates Team Guest overs & balls display
 */
function updateTeamGuestBallsCount() {
  const overs = Math.floor(teamGuestBalls / 6);
  const balls = teamGuestBalls % 6;

  document.getElementById("team-guest-balls").textContent =
    `Balls : ${overs} Overs ${balls} balls`;
}

/* =========================================================
   SIDEBAR / MENU LOGIC
   ========================================================= */

/**
 * Toggle sidebar visibility when menu button is clicked
 */
menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
});

/**
 * Close sidebar when overlay is clicked
 */
overlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});

/* =========================================================
   RESET MATCH LOGIC
   ---------------------------------------------------------
   Clears:
   - Application state
   - UI
   - LocalStorage
   ========================================================= */

resetBtn.addEventListener("click", () => {
  // Reset state
  teamHomeScore = 0;
  teamHomeBalls = 0;
  teamGuestScore = 0;
  teamGuestBalls = 0;

  // Reset UI
  teamHomeScoreEl.textContent = 0;
  teamGuestScoreEl.textContent = 0;

  document.getElementById("team-home-balls").textContent =
    "Balls : 0 Overs 0 balls";
  document.getElementById("team-guest-balls").textContent =
    "Balls : 0 Overs 0 balls";

  // Clear persisted data
  localStorage.removeItem(STORAGE_KEY);

  // Close sidebar
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});
