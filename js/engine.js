/* Shared Three.js Engine for Landing Pages */
class Scene3D {
  constructor(canvasId, options = {}) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.options = {
      bgColor: 0x0a0a0f,
      fog: true,
      mouseFollow: true,
      ...options
    };

    this.mouse = { x: 0, y: 0 };
    this.targetMouse = { x: 0, y: 0 };
    this.clock = new THREE.Clock();
    this.objects = [];

    this.init();
    this.setupEvents();
    this.animate();
  }

  init() {
    this.scene = new THREE.Scene();
    if (this.options.fog) {
      this.scene.fog = new THREE.FogExp2(this.options.bgColor, 0.015);
    }

    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.z = 8;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(this.options.bgColor, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    this.setupLights();
  }

  setupLights() {
    const ambient = new THREE.AmbientLight(0xffffff, 0.3);
    this.scene.add(ambient);

    this.mainLight = new THREE.DirectionalLight(0xffffff, 1);
    this.mainLight.position.set(5, 5, 5);
    this.scene.add(this.mainLight);

    this.pointLight1 = new THREE.PointLight(this.options.accentColor || 0x6366f1, 2, 20);
    this.pointLight1.position.set(-3, 2, 3);
    this.scene.add(this.pointLight1);

    this.pointLight2 = new THREE.PointLight(this.options.accentColor2 || 0xec4899, 1.5, 20);
    this.pointLight2.position.set(3, -2, 2);
    this.scene.add(this.pointLight2);
  }

  setupEvents() {
    window.addEventListener('resize', () => this.onResize());
    if (this.options.mouseFollow) {
      window.addEventListener('mousemove', (e) => {
        this.targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        this.targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
      });
    }
  }

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  addObject(obj, animateFn) {
    this.scene.add(obj);
    this.objects.push({ mesh: obj, animate: animateFn });
    return obj;
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const elapsed = this.clock.getElapsedTime();
    const delta = this.clock.getDelta();

    this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
    this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;

    if (this.options.mouseFollow) {
      this.camera.position.x = this.mouse.x * 0.5;
      this.camera.position.y = -this.mouse.y * 0.3;
      this.camera.lookAt(0, 0, 0);
    }

    this.objects.forEach(({ mesh, animate }) => {
      if (animate) animate(mesh, elapsed, delta);
    });

    if (this.pointLight1) {
      this.pointLight1.position.x = Math.sin(elapsed * 0.5) * 4;
      this.pointLight1.position.z = Math.cos(elapsed * 0.5) * 4;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

/* Scroll Reveal */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}

/* Nav scroll effect */
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

/* Counter animation */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
        }, 20);
        observer.unobserve(el);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initNavScroll();
  animateCounters();
});
