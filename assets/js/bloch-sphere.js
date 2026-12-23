(() => {
  const figure = document.querySelector('.bloch');
  if (!figure) return;

  const svg = figure.querySelector('svg');
  const surface = svg.querySelector('.bloch-surface');
  const state = svg.querySelector('.bloch-state');
  const point = state.querySelector('.bloch-point');
  const vector = state.querySelector('line');
  const [theta, phi] = figure.querySelectorAll('.bloch-angles span');
  const superposition = figure.querySelector('.bloch-superposition');
  const [alpha, beta] = superposition.querySelectorAll('span');
  const exact = figure.querySelector('.bloch-exact');
  const radius = surface.ry.baseVal.value;
  const degrees = 180 / Math.PI;

  // Cabinet projection: x points right, z up, y recedes at 45° at half scale.
  // The line of sight is parallel to (a, -1, a). SVG y increases downward.
  const a = Math.SQRT1_2 / 2;
  const norm2 = 1 + 2 * a * a;
  function project(x, y, z) {
    return {
      x, y, z,
      u: x + a * y,
      v: -z - a * y,
      farSide: a * (x + z) - y < 0
    };
  }

  // Squared distance from the origin to the viewing ray through (u, v).
  function distance2(u, v) {
    return u * u + v * v - (a * (u - v)) ** 2 / norm2;
  }

  function position(line, dot, u, v) {
    line.setAttribute('x2', u * radius);
    line.setAttribute('y2', v * radius);
    dot.setAttribute('cx', u * radius);
    dot.setAttribute('cy', v * radius);
  }

  // Project the unit circle z = 0. Its visible half ends where y = a*x.
  surface.setAttribute('rx', radius * Math.sqrt(norm2));
  const equator = svg.querySelector('.bloch-equator');
  equator.setAttribute('transform', `matrix(1 0 ${a} ${-a} 0 0)`);
  const edge = radius / Math.hypot(1, a);
  equator.querySelectorAll('path').forEach((arc, sweep) => {
    arc.setAttribute('d', `M${edge} ${a * edge} A${radius} ${radius} 0 0 ${sweep} ${-edge} ${-a * edge}`);
  });
  const axes = Array.from(svg.querySelectorAll('[data-axis]'), group => {
    const axis = project(...group.dataset.axis.split(' ').map(Number));
    position(group.querySelector('line'), group.querySelector('circle'), axis.u, axis.v);
    group.classList.toggle('far-side', axis.farSide);
    const ket = group.querySelector('text').textContent;
    const sign = axis.x + axis.y > 0 ? '+' : '−';
    const formula = axis.z ? `|ψ⟩ = ${ket}`
      : `${ket} = (|0⟩ ${sign} ${axis.y ? 'i' : ''}|1⟩)/√2`;
    return { ...axis, group, formula };
  });
  let snapped = null;

  function display(element, text) {
    if (element.firstChild.data !== text) element.firstChild.data = text;
  }

  function draw({ x, y, z, u, v, farSide, formula }) {
    position(vector, point, u, v);
    if (farSide !== vector.hasAttribute('stroke-dasharray')) {
      if (farSide) vector.setAttribute('stroke-dasharray', '6 4');
      else vector.removeAttribute('stroke-dasharray');
    }

    const equatorial = Math.hypot(x, y);
    const polar = Math.atan2(equatorial, z);
    display(theta, (polar * degrees).toFixed(2) + '°');
    const longitude = Math.round(Math.atan2(y, x) * degrees * 100) / 100;
    // The azimuth is undefined at either pole.
    display(phi, equatorial < 1e-6 ? '—' : ((longitude + 360) % 360).toFixed(2) + '°');
    if (!formula && equatorial < 1e-6) formula = z > 0 ? '|ψ⟩ = |0⟩' : '|ψ⟩ = |1⟩';
    if (formula) {
      exact.textContent = formula;
      exact.hidden = false;
      superposition.hidden = true;
    } else {
      if (!exact.hidden) {
        exact.hidden = true;
        superposition.hidden = false;
      }
      display(alpha, Math.cos(polar / 2).toFixed(3));
      display(beta, Math.sin(polar / 2).toFixed(3));
    }
  }

  // Initial state: θ = 45°, φ = 240°.
  const initial = project(
    Math.SQRT1_2 * Math.cos(240 / degrees),
    Math.SQRT1_2 * Math.sin(240 / degrees),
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
    // Intersect (u - a*y, y, -v - a*y) with the unit sphere.
    const offset = Math.sqrt(Math.max(0, 1 - distance2(u, v)) / norm2);
    const y = a * (u - v) / norm2 + (farSide ? offset : -offset);
    draw({ u, v, farSide, x: u - a * y, y, z: -v - a * y });
  }

  // Consume only the newest sample for each paint. Read geometry before any writes.
  let latest;
  let frame = null;

  function renderPointer() {
    frame = null;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const local = new DOMPoint(latest.clientX, latest.clientY).matrixTransform(matrix.inverse());
    const u = local.x / radius;
    const v = local.y / radius;
    // A wider release zone prevents flicker at the edge of a snap.
    const reach = latest.pointerType === 'touch' ? 12 : 8;
    const target = !latest.altKey && axes.find(axis =>
      Math.hypot(u - axis.u, v - axis.v) * radius * matrix.a <= reach + (axis === snapped ? 4 : 0)
    );
    if (target) return snapTo(target);
    const distance = Math.sqrt(distance2(u, v));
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
    const scale = Math.max(1, Math.sqrt(distance2(u, v)));
    update(u / scale, v / scale, event.shiftKey && event.key !== 'Home');
  });
})();
