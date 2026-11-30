const scenarios = {
  patrol: {
    label: 'Safe patrol',
    color: '#4fa673',
    sensor: 'No smoke, flame, or floor hazard',
    action: 'Green status lights · Steady patrol · Steers around pallets and obstacles',
    explanation: 'T.O.E.S. continuously checks aisles and blind spots while keeping operations moving.'
  },
  smoke: {
    label: 'Smoke warning',
    color: '#e6a73b',
    sensor: 'Early haze or airborne smoke signal',
    action: 'Amber warning lights · Headlights on · Slows down to verify',
    explanation: 'T.O.E.S. slows down and illuminates the area to confirm whether a real hazard is developing.'
  },
  fire: {
    label: 'Fire alarm',
    color: '#e45f4c',
    sensor: 'Active flame detected ahead',
    action: 'Immediate stop · Flashing red lights · Safe standoff · Saves alert photo',
    explanation: 'T.O.E.S. halts at a safe distance, alerts nearby staff, and captures visual proof for responders.'
  },
  floor: {
    label: 'Floor hazard',
    color: '#ad423b',
    sensor: 'Red safety boundary or dark floor hazard',
    action: 'Reverses away immediately · Comes to a safe stop',
    explanation: 'Floor boundaries take top priority so T.O.E.S. never drives into a restricted or dangerous zone.'
  }
};
const buttons = document.querySelectorAll('[data-scenario]');
const display = document.querySelector('#scenario-result');
function selectScenario(key) {
  const item = scenarios[key];
  if (!item || !display) return;
  buttons.forEach(button => {
    const active = button.dataset.scenario === key;
    button.setAttribute('aria-pressed', String(active));
    button.classList.toggle('selected', active);
  });
  display.style.setProperty('--scenario-color', item.color);
  display.innerHTML = `<span class="scenario-label">SELECTED RESPONSE</span><h3>${item.label}</h3><dl><div><dt>Situation</dt><dd>${item.sensor}</dd></div><div><dt>Robot response</dt><dd>${item.action}</dd></div></dl><p>${item.explanation}</p>`;
}
buttons.forEach(button => button.addEventListener('click', () => selectScenario(button.dataset.scenario)));
selectScenario('patrol');
