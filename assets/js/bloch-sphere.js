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
  const [expression, denominator] = exact.children;
  const radius = surface.r.baseVal.value;
  const degrees = 180 / Math.PI;

  // Diagram coordinates: +Y right, +Z up, +X towards us and down-left.
  // Normalize after the shear to keep the outline circular and the YZ rim fixed.
  const flattening = 0.29;
  const left = 0.37;
  const down = flattening * Math.sqrt(1 - left * left);
  const depth = Math.sqrt(1 - left * left - down * down);
  function project(x, y, z) {
    const u = y - left * x;
    const v = down * x - z;
    const length = Math.hypot(u, v, depth * x);
    return { x, y, z, u: u / length, v: v / length, farSide: x < 0 };
  }

  function position(line, dot, u, v) {
    line.setAttribute('x2', u * radius);
    line.setAttribute('y2', v * radius);
    dot.setAttribute('cx', u * radius);
    dot.setAttribute('cy', v * radius);
  }

  // On z = 0 the projection satisfies u² + (v / flattening)² = 1.
  svg.querySelectorAll('.bloch-equator path').forEach((arc, sweep) => {
    arc.setAttribute('d', `M${-radius} 0 A${radius} ${radius * flattening} 0 0 ${sweep} ${radius} 0`);
  });
  const axes = Array.from(svg.querySelectorAll('[data-axis]'), group => {
    const axis = project(...group.dataset.axis.split(' ').map(Number));
    const [line, arrow] = group.querySelectorAll('line');
    position(line, group.querySelector('circle'), axis.u, axis.v);
    // Keep the state target on the sphere, separate from the direction arrow.
    const tip = axis.farSide ? 0.6 : 1.14;
    const scale = tip * radius / Math.hypot(axis.u, axis.v);
    arrow.setAttribute('x1', axis.u * radius);
    arrow.setAttribute('y1', axis.v * radius);
    arrow.setAttribute('x2', axis.u * scale);
    arrow.setAttribute('y2', axis.v * scale);
    group.classList.toggle('negative', axis.x + axis.y + axis.z < 0);
    const ket = group.querySelector('text').textContent;
    const sign = axis.x + axis.y > 0 ? '+' : '−';
    const formula = axis.z ? null : `${ket} = (|0⟩ ${sign} ${axis.y ? 'i' : ''}|1⟩)`;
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
    // At either pole the azimuth is arbitrary. Choose zero for display.
    const pole = equatorial < 1e-6;
    const longitude = pole ? 0 : Math.round(Math.atan2(y, x) * degrees * 100) / 100;
    display(phi, ((longitude + 360) % 360).toFixed(2) + '°');
    if (pole) formula = z > 0 ? '|ψ⟩ = |0⟩' : '|ψ⟩ = |1⟩';
    if (formula) {
      expression.textContent = formula;
      denominator.hidden = pole;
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

  // Initial state: θ = 45°, φ = 330°.
  const initial = project(
    Math.SQRT1_2 * Math.cos(330 / degrees),
    Math.SQRT1_2 * Math.sin(330 / degrees),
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
    // Lift the pointer onto the selected hemisphere and undo the shear.
    const x = (farSide ? -1 : 1) * Math.sqrt(Math.max(0, 1 - u * u - v * v)) / depth;
    const y = u + left * x;
    const z = down * x - v;
    const length = Math.hypot(x, y, z);
    draw({ u, v, farSide: x < 0, x: x / length, y: y / length, z: z / length });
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
