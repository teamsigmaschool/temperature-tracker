// Step 3: Select DOM elements
const tempDisplay = document.getElementById('tempValue');
const statusText = document.getElementById('status');
const thermometer = document.getElementById('thermometer');
const increment = document.getElementById('increment');
const decrement = document.getElementById('decrement');
const reset = document.getElementById('reset');

let temperature = 25; // Default temperature

// Step 4: Update the display based on temperature
function updateTemperature() {
  tempDisplay.innerHTML = temperature + '°C';

  if (temperature >= 35) {
    thermometer.style.background = 'linear-gradient(180deg, red, orange)';
    statusText.innerHTML = '🔥 Too Hot!';
  } else if (temperature <= 15) {
    thermometer.style.background = 'linear-gradient(180deg, lightblue, blue)';
    statusText.innerHTML = '❄️ Too Cold!';
  } else {
    thermometer.style.background =
      'linear-gradient(180deg, lightgreen, yellow)';
    statusText.innerHTML = '😊 Comfortable';
  }
}

// Step 5: Add event listeners (the app reacts to clicks)
increment.addEventListener('click', () => {
  temperature++;
  updateTemperature();
});

decrement.addEventListener('click', () => {
  temperature--;
  updateTemperature();
});

reset.addEventListener('click', () => {
  temperature = 25;
  updateTemperature();
});

// Step 6: Show DOM navigation example (parent-child-sibling)
console.log(thermometer.parentNode); // <body> - parent
console.log(thermometer.childNodes); // children: <h2>, <p>
console.log(increaseBtn.nextSibling); // next sibling node (e.g., decrease button)
