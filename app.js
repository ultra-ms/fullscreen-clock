'use strict';

const time = document.getElementById('time');

function updateTime() {
  time.textContent = new Date().toLocaleTimeString();
}

updateTime();
setInterval(updateTime, 1000);
