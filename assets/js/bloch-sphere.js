(() => {
  const figure = document.querySelector('.bloch');
  if (!figure) return;

  const surface = figure.querySelector('.bloch-surface');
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
  const azimuth = Math.PI / 6;
  const degrees = 180 / Math.PI;

  function format(value) {
    return (Math.abs(value) < 0.005 ? 0 : value).toFixed(2);
  }

  function update(u, v, farSide) {
    // Invert the orthographic projection. SVG's vertical axis points down.
    const depth = (farSide ? -1 : 1) * Math.sqrt(Math.max(0, 1 - u * u - v * v));
    const radial = depth * cosTilt + v * sinTilt;
    const x = radial * Math.cos(azimuth) - u * Math.sin(azimuth);
    const y = radial * Math.sin(azimuth) + u * Math.cos(azimuth);
    const z = depth * sinTilt - v * cosTilt;

    const px = u * radius;
    const py = v * radius;
    point.setAttribute('cx', px);
    point.setAttribute('cy', py);
    vector.setAttribute('x2', px);
    vector.setAttribute('y2', py);
    vector.setAttribute('stroke-dasharray', farSide ? '6 4' : 'none');
    projection.setAttribute('d', `M0 0 L${px} ${radial * sinTilt * radius} V${py}`);

    const equatorial = Math.hypot(x, y);
    theta.textContent = (Math.atan2(equatorial, z) * degrees).toFixed(1) + '°';
    const longitude = Math.round(Math.atan2(y, x) * degrees * 10) / 10;
    // The azimuth is undefined at either pole.
    phi.textContent = equatorial < 1e-6 ? '—' : ((longitude + 360) % 360).toFixed(1) + '°';
    xValue.textContent = format(x);
    yValue.textContent = format(y);
    zValue.textContent = format(z);
  }

  function follow(event) {
    if (!event.isPrimary) return;
    const rect = surface.getBoundingClientRect();
    const u = 2 * (event.clientX - rect.left) / rect.width - 1;
    const v = 2 * (event.clientY - rect.top) / rect.height - 1;
    if (u * u + v * v <= 1) update(u, v, event.shiftKey);
  }

  surface.addEventListener('pointerdown', follow);
  surface.addEventListener('pointermove', follow);

  figure.querySelector('svg').addEventListener('keydown', event => {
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
    const scale = Math.max(1, Math.hypot(u, v));
    update(u / scale, v / scale, event.shiftKey && event.key !== 'Home');
  });
})();
