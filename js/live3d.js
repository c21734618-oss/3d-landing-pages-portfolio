/**
 * Live Hero 3D — prominent interactive scenes (not background-only)
 */
window.Live3D = {
  instances: [],

  create(containerId, config = {}) {
    const container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
    if (!container || typeof THREE === 'undefined') return null;

    const opts = {
      bgColor: null,
      fov: 50,
      cameraZ: 6,
      autoRotate: 0.004,
      mouseStrength: 1.2,
      floatIntensity: 0.15,
      ...config
    };

    const canvas = document.createElement('canvas');
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    if (opts.fogColor) scene.fog = new THREE.FogExp2(opts.fogColor, opts.fogDensity || 0.035);

    const camera = new THREE.PerspectiveCamera(opts.fov, 1, 0.1, 200);
    camera.position.z = opts.cameraZ;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    if (opts.bgColor !== null) renderer.setClearColor(opts.bgColor, 1);

    const group = new THREE.Group();
    scene.add(group);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, opts.ambient || 0.45));
    const dirLight = new THREE.DirectionalLight(0xffffff, opts.dirLight || 1.1);
    dirLight.position.set(5, 8, 6);
    scene.add(dirLight);

    const accentLight = new THREE.PointLight(opts.accentColor || 0x6366f1, opts.pointIntensity || 2.5, 25);
    accentLight.position.set(-4, 2, 4);
    scene.add(accentLight);

    const accentLight2 = new THREE.PointLight(opts.accentColor2 || 0xec4899, 1.8, 20);
    accentLight2.position.set(4, -2, 3);
    scene.add(accentLight2);

    if (typeof opts.build === 'function') opts.build(group, scene, THREE);

    const state = {
      container,
      scene,
      camera,
      renderer,
      group,
      accentLight,
      accentLight2,
      mouse: { x: 0, y: 0, tx: 0, ty: 0 },
      drag: { active: false, startX: 0, startY: 0, rotX: 0, rotY: 0 },
      time: 0,
      opts,
      raf: null
    };

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(container);
    else window.addEventListener('resize', resize);

    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      state.mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      state.mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    container.addEventListener('mouseleave', () => {
      state.mouse.tx = 0;
      state.mouse.ty = 0;
    });

    container.addEventListener('mousedown', (e) => {
      state.drag.active = true;
      state.drag.startX = e.clientX;
      state.drag.startY = e.clientY;
      container.style.cursor = 'grabbing';
    });
    window.addEventListener('mouseup', () => {
      state.drag.active = false;
      if (container) container.style.cursor = 'grab';
    });
    window.addEventListener('mousemove', (e) => {
      if (!state.drag.active) return;
      state.drag.rotY += (e.clientX - state.drag.startX) * 0.008;
      state.drag.rotX += (e.clientY - state.drag.startY) * 0.008;
      state.drag.startX = e.clientX;
      state.drag.startY = e.clientY;
    });

    // Touch drag rotation
    container.addEventListener('touchstart', (e) => {
      state.drag.active = true;
      state.drag.startX = e.touches[0].clientX;
      state.drag.startY = e.touches[0].clientY;
    }, { passive: true });

    container.addEventListener('touchmove', (e) => {
      if (!state.drag.active) return;
      const dx = e.touches[0].clientX - state.drag.startX;
      const dy = e.touches[0].clientY - state.drag.startY;
      state.drag.rotY += dx * 0.008;
      state.drag.rotX += dy * 0.008;
      state.drag.startX = e.touches[0].clientX;
      state.drag.startY = e.touches[0].clientY;
    }, { passive: true });

    container.addEventListener('touchend', () => { state.drag.active = false; });

    const animate = () => {
      state.raf = requestAnimationFrame(animate);
      state.time += 0.016;

      state.mouse.x += (state.mouse.tx - state.mouse.x) * 0.08;
      state.mouse.y += (state.mouse.ty - state.mouse.y) * 0.08;

      group.rotation.y += opts.autoRotate + state.mouse.x * 0.008;
      group.rotation.x = Math.sin(state.time * 0.5) * opts.floatIntensity + state.mouse.y * 0.15 + state.drag.rotX;
      group.rotation.y += state.drag.rotY * 0.05;
      state.drag.rotX *= 0.95;
      state.drag.rotY *= 0.95;

      group.position.y = Math.sin(state.time * 1.2) * 0.12;

      camera.position.x += (state.mouse.x * opts.mouseStrength * 0.3 - camera.position.x) * 0.06;
      camera.position.y += (-state.mouse.y * opts.mouseStrength * 0.2 - camera.position.y) * 0.06;
      camera.lookAt(0, 0, 0);

      accentLight.position.x = Math.sin(state.time * 0.7) * 5;
      accentLight.position.z = Math.cos(state.time * 0.7) * 5;
      accentLight2.position.x = Math.cos(state.time * 0.5) * 4;
      accentLight2.position.z = Math.sin(state.time * 0.5) * 4;

      if (typeof opts.onFrame === 'function') opts.onFrame(group, state.time, state);

      renderer.render(scene, camera);
    };

    animate();
    this.instances.push(state);
    return state;
  },

  addParticles(group, THREE, count = 400, color = 0x6366f1, spread = 8) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * spread;
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({
      color, size: 0.04, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending
    }));
    group.add(pts);
    return pts;
  }
};
