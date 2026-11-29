const minutes = document.querySelector('#minutes');
function updateEstimate() {
  const duration = Number(minutes.value);
  document.querySelector('#duration').textContent = duration + (duration === 1 ? ' minute' : ' minutes');
  const movements = Math.round(duration * 60 / 31.6);
  document.querySelector('#estimated').textContent = 'About ' + movements + ' aircraft movements at the 2024 average.';
}
minutes.addEventListener('input', updateEstimate);
updateEstimate();
