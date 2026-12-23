(() => {
  const figure = document.querySelector('.bloch');
  if (!figure) return;

  const svg = figure.querySelector('svg');
  const surface = svg.querySelector('.bloch-surface');
  const state = svg.querySelector('.bloch-state');
  const point = state.querySelector('.bloch-point');
  const vector = state.querySelector('line');
  const [theta, phi, xValue, yValue, zValue] = figure.querySelectorAll('figcaption span');
  const radius = surface.r.baseVal.value;
  // Look down 30° from halfway between +x and +y. SVG y increases downward.
  const sinTilt = 0.5;
  const cosTilt = Math.sqrt(1 - sinTilt ** 2);
  const degrees = 180 / Math.PI;

  function project(x, y, z) {
    const radial = (x + y) * Math.SQRT1_2;
    return {
      x, y, z,
      u: (y - x) * Math.SQRT1_2,
      v: radial * sinTilt - z * cosTilt,
      farSide: radial * cosTilt + z * sinTilt < 0
    };
  }

  function position(line, dot, u, v) {
    line.setAttribute('x2', u * radius);
    line.setAttribute('y2', v * radius);
    dot.setAttribute('cx', u * radius);
    dot.setAttribute('cy', v * radius);
  }

  // Project the equator and all six unit vectors in the same frame.
  svg.querySelectorAll('.bloch-equator').forEach((arc, i) => {
    arc.setAttribute('d', `M${-radius} 0 A${radius} ${radius * sinTilt} 0 0 ${1 - i} ${radius} 0`);
  });
  const axes = Array.from(svg.querySelectorAll('[data-axis]'), group => {
    const axis = project(...group.dataset.axis.split(' ').map(Number));
    position(group.querySelector('line'), group.querySelector('circle'), axis.u, axis.v);
    group.classList.toggle('far-side', axis.farSide);
    return { ...axis, group };
  });
  let snapped = null;

  function display(element, text) {
    if (element.firstChild.data !== text) element.firstChild.data = text;
  }

  function component(value) {
    return (Math.abs(value) < 0.0005 ? 0 : value).toFixed(3);
  }

  function draw({ x, y, z, u, v, farSide }) {
    position(vector, point, u, v);
    if (farSide !== vector.hasAttribute('stroke-dasharray')) {
      if (farSide) vector.setAttribute('stroke-dasharray', '6 4');
      else vector.removeAttribute('stroke-dasharray');
    }

    const equatorial = Math.hypot(x, y);
    display(theta, (Math.atan2(equatorial, z) * degrees).toFixed(2) + '°');
    const longitude = Math.round(Math.atan2(y, x) * degrees * 100) / 100;
    // The azimuth is undefined at either pole.
    display(phi, equatorial < 1e-6 ? '—' : ((longitude + 360) % 360).toFixed(2) + '°');
    display(xValue, component(x));
    display(yValue, component(y));
    display(zValue, component(z));
  }

  // Initial state: θ = 45°, φ = 75°.
  const initial = project(
    Math.SQRT1_2 * Math.cos(75 / degrees),
    Math.SQRT1_2 * Math.sin(75 / degrees),
    Math.SQRT1_2
  );
  draw(initial);

  function snapTo(target) {
    if (target === snapped) return;
    snapped?.group.classList.remove('snapped');
    snapped = target;
    snapped?.group.classList.add('snapped');
    state.classList.toggle('snapped', !!snapped);
    // Both hemispheres project onto one disk. Use the exact unit vector
    // here so rear endpoints are also selectable without Shift.
    if (target) draw(target);
  }

  function update(u, v, farSide) {
    snapTo(null);
    const depth = (farSide ? -1 : 1) * Math.sqrt(Math.max(0, 1 - u * u - v * v));
    const radial = depth * cosTilt + v * sinTilt;
    draw({
      u, v, farSide,
      x: (radial - u) * Math.SQRT1_2,
      y: (radial + u) * Math.SQRT1_2,
      z: depth * sinTilt - v * cosTilt
    });
  }

  // Consume only the newest sample for each paint. Read geometry before any writes.
  let latest;
  let frame = null;

  function renderPointer() {
    frame = null;
    const rect = surface.getBoundingClientRect();
    const u = 2 * (latest.clientX - rect.left) / rect.width - 1;
    const v = 2 * (latest.clientY - rect.top) / rect.height - 1;
    // A wider release zone prevents flicker at the edge of a snap.
    const reach = latest.pointerType === 'touch' ? 12 : 8;
    const target = !latest.altKey && axes.find(axis =>
      Math.hypot(u - axis.u, v - axis.v) * rect.width / 2 <= reach + (axis === snapped ? 4 : 0)
    );
    if (target) return snapTo(target);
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
      case 'Home':       u = initial.u; v = initial.v; break;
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
