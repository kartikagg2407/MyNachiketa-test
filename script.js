// Fetch User Profile
async function getProfile() {
  const username = document.getElementById("username").value.trim();
  const profileDiv = document.getElementById("profile");
  profileDiv.innerHTML = "Loading...";
  if (!username) return profileDiv.innerHTML = "Please enter a username.";

  try {
    const res = await fetch(`https://lichess.org/api/user/${username}`);
    if (!res.ok) throw new Error("User not found");
    const data = await res.json();
    profileDiv.innerHTML = `
      <div class="item"><b>Name:</b> ${data.username}</div>
      <div class="item"><b>Followers:</b> ${data.nbFollowers}</div>
      <div class="item"><b>Games Played:</b> ${data.count.all}</div>
      <div class="item"><b>Blitz Rating:</b> ${data.perfs?.blitz?.rating || "N/A"}</div>
    `;
  } catch (err) {
    profileDiv.innerHTML = "Error fetching profile.";
  }
}

// Fetch Leaderboard
async function getLeaderboard() {
  const boardDiv = document.getElementById("leaderboard");
  boardDiv.innerHTML = "Loading...";
  try {
    const res = await fetch(`https://lichess.org/api/player/top/10/blitz`);
    const data = await res.json();
    boardDiv.innerHTML = data.users.map((u, i) =>
      `<div class="item">#${i + 1} ${u.username} - ${u.perfs.blitz.rating} rating</div>`
    ).join("");
  } catch (err) {
    boardDiv.innerHTML = "Error loading leaderboard.";
  }
}

// Fetch Tournaments
async function getTournaments() {
  const tourDiv = document.getElementById("tournaments");
  tourDiv.innerHTML = "Loading...";
  try {
    const res = await fetch(`https://lichess.org/api/tournament`);
    const data = await res.json();
    const list = data.created || [];
    tourDiv.innerHTML = list.slice(0, 10).map(t =>
      `<div class="item"><b>${t.fullName}</b> - Starts: ${new Date(t.startsAt).toLocaleString()}</div>`
    ).join("");
  } catch (err) {
    tourDiv.innerHTML = "Error loading tournaments.";
  }
}
