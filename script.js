function updateClock() {
  const now = new Date();

  const hours = now.getHours();               
  const ampm = hours >= 12 ? "PM" : "AM";
  const displayHours = ((hours + 11) % 12) + 1; 

  const hoursStr = String(displayHours).padStart(2, "0");
  const minutesStr = String(now.getMinutes()).padStart(2, "0");
  const secondsStr = String(now.getSeconds()).padStart(2, "0");

  document.getElementById("hours").textContent   = hoursStr;
  document.getElementById("minutes").textContent = minutesStr;
  document.getElementById("seconds").textContent = secondsStr;
  document.getElementById("ampm").textContent    = ampm;

  const options = { weekday: "short", month: "short", day: "numeric" };
  document.getElementById("date").textContent = now.toLocaleDateString("en-US", options);
}

document.getElementById("toggleMode")?.addEventListener("click", () => {
  document.body.classList.toggle("light");
});



updateClock();
setInterval(updateClock, 1000);
