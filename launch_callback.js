function verifyFuel(rocketId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(`[🚀 Rocket ${rocketId}] ⛽ Fuel levels verified at 100%.`);
      resolve({ fuelReady: true });
    }, 1000);
  });
}

function checkWeather(fuelStatus) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("[🚀 Rocket] 🌤️ Weather radar is green for launch.");
      resolve({ weatherReady: true });
    }, 1000);
  });
}

function igniteThrusters(weatherStatus) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("[🚀 Rocket] 🔥 Main engines ignited! Lift off!");
      resolve("LAUNCH SUCCESSFUL");
    }, 1000);
  });
}

console.log("--- Starting Launch Sequence (Promise Version) ---");

verifyFuel("Falcon-X")
  .then((fuelStatus) => checkWeather(fuelStatus))
  .then((weatherStatus) => igniteThrusters(weatherStatus))
  .then((launchResult) => {
    console.log(`Mission Control: ${launchResult}\n`);
  })
  .catch((err) => {
    console.error("Abort:", err);
  });
