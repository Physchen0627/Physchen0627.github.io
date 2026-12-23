(() => {
  const figure = document.querySelector('.bloch');
  if (!figure) return;

  const svg = figure.querySelector('svg');
  const surface = svg.querySelector('.bloch-surface');
  const point = figure.querySelector('.bloch-point');
  const vector = figure.querySelector('.bloch-state line');
  const projection = figure.querySelector('.bloch-state path');
  const [theta, phi, xValue, yValue, zValue] = figure.querySelectorAll('figcaption span');
  const radius = surface.r.baseVal.value;
  const initialX = point.cx.baseVal.value / radius;
  const initialY = point.cy.baseVal.value / radius;

  // The view is 30° from +x, tilted so the equator has a 1:3 aspect ratio.
  const sinTilt = 1 / 3;
  const cosTilt = Math.sqrt(1 - sinTilt ** 2);
  const cosAzimuth = Math.sqrt(3) / 2;
  const sinAzimuth = 0.5;
  const degrees = 180 / Math.PI;

  function display(element, text) {
    if (element.firstChild.data !== text) element.firstChild.data = text;
  }

  function component(value) {
    return (Math.abs(value) < 0.0005 ? 0 : value).toFixed(3);
  }

  function update(u, v, farSide) {
    // Invert the orthographic projection. SVG's vertical axis points down.
    const depth = (farSide ? -1 : 1) * Math.sqrt(Math.max(0, 1 - u * u - v * v));
    const radial = depth * cosTilt + v * sinTilt;
    const x = radial * cosAzimuth - u * sinAzimuth;
    const y = radial * sinAzimuth + u * cosAzimuth;
    const z = depth * sinTilt - v * cosTilt;

    const px = u * radius;
    const py = v * radius;
    point.setAttribute('cx', px);
    point.setAttribute('cy', py);
    vector.setAttribute('x2', px);
    vector.setAttribute('y2', py);
    if (farSide !== vector.hasAttribute('stroke-dasharray')) {
      if (farSide) vector.setAttribute('stroke-dasharray', '6 4');
      else vector.removeAttribute('stroke-dasharray');
    }
    projection.setAttribute('d', `M0 0 L${px} ${radial * sinTilt * radius} V${py}`);

    const equatorial = Math.hypot(x, y);
    display(theta, (Math.atan2(equatorial, z) * degrees).toFixed(2) + '°');
    const longitude = Math.round(Math.atan2(y, x) * degrees * 100) / 100;
    // The azimuth is undefined at either pole.
    display(phi, equatorial < 1e-6 ? '—' : ((longitude + 360) % 360).toFixed(2) + '°');
    display(xValue, component(x));
    display(yValue, component(y));
    display(zValue, component(z));
  }

  // Consume only the newest sample for each paint. Read geometry before any writes.
  let latest;
  let frame = null;

  function renderPointer() {
    frame = null;
    const rect = surface.getBoundingClientRect();
    const u = 2 * (latest.clientX - rect.left) / rect.width - 1;
    const v = 2 * (latest.clientY - rect.top) / rect.height - 1;
    const distance = Math.hypot(u, v);
    if (distance > 1 + 1e-6) return;
    const scale = Math.max(1, distance);
    update(u / scale, v / scale, latest.shiftKey);
  }

  function follow(event) {
    if (!event.isPrimary) return;
    latest = event;
    if (frame === null) frame = requestAnimationFrame(renderPointer);
  }

  // SVG hit-testing can select the outline instead of the fill at the rim.
  svg.addEventListener('pointerdown', follow);
  svg.addEventListener('pointermove', follow);

  svg.addEventListener('keydown', event => {
    let u = point.cx.baseVal.value / radius;
    let v = point.cy.baseVal.value / radius;
    switch (event.key) {
      case 'ArrowLeft':  u -= 0.05; break;
      case 'ArrowRight': u += 0.05; break;
      case 'ArrowUp':    v -= 0.05; break;
      case 'ArrowDown':  v += 0.05; break;
      case 'Home':       u = initialX; v = initialY; break;
      default: return;
    }
    event.preventDefault();
    if (frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
    const scale = Math.max(1, Math.hypot(u, v));
    update(u / scale, v / scale, event.shiftKey && event.key !== 'Home');
  });
})();
