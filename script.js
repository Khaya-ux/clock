function updateClock() {
  const now = new Date();

  // Format time
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;

  // Format date
  const options = { weekday: "short", month: "short", day: "numeric" };
  document.getElementById("date").textContent = now.toLocaleDateString("en-US", options);
}

updateClock();
setInterval(updateClock, 1000);
