/**
 * Site navigation, mobile menu, tabs, modals, scroll reveal
 */
(function () {
  'use strict';

  function initMobileNav() {
    document.querySelectorAll('[data-mobile-nav]').forEach((nav) => {
      const toggle = nav.querySelector('.hamburger');
      const drawer = document.querySelector(nav.dataset.mobileNav);
      if (!toggle || !drawer) return;

      const panel = drawer.querySelector('.mobile-drawer-panel');
      const links = drawer.querySelectorAll('a[href^="#"]');

      const close = () => {
        toggle.classList.remove('open');
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      };

      toggle.addEventListener('click', () => {
        const open = !drawer.classList.contains('open');
        toggle.classList.toggle('open', open);
        drawer.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
      });

      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) close();
      });

      links.forEach((a) => a.addEventListener('click', close));
    });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const offset = parseInt(document.body.dataset.scrollOffset || '80', 10);
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  function initScrollSpy() {
    const sections = [...document.querySelectorAll('section[id], div[id].panel-section')];
    const links = [...document.querySelectorAll('nav a[href^="#"], .mobile-drawer-panel a[href^="#"]')];
    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((l) => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach((s) => observer.observe(s));
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach((root) => {
      const tabs = root.querySelectorAll('[data-tab]');
      const panels = root.querySelectorAll('[data-panel]');
      if (!tabs.length) return;

      tabs.forEach((tab) => {
        tab.addEventListener('click', (e) => {
          e.preventDefault();
          const name = tab.dataset.tab;
          tabs.forEach((t) => t.classList.toggle('active-tab', t.dataset.tab === name));
          tabs.forEach((t) => t.classList.toggle('active', t.dataset.tab === name));
          panels.forEach((p) => p.classList.toggle('active', p.dataset.panel === name));
        });
      });
    });
  }

  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
  }

  function initModals() {
    document.querySelectorAll('[data-modal]').forEach((trigger) => {
      const modal = document.querySelector(trigger.dataset.modal);
      if (!modal) return;
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    document.querySelectorAll('.modal-overlay').forEach((modal) => {
      const close = () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      };
      modal.querySelectorAll('[data-modal-close]').forEach((b) => b.addEventListener('click', close));
      modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    });
  }

  function initCounters() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const isDecimal = el.dataset.decimal === 'true';
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        let current = 0;
        const steps = 50;
        const inc = target / steps;
        const timer = setInterval(() => {
          current += inc;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
        }, 25);
        io.unobserve(el);
      }, { threshold: 0.5 });
      io.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initSmoothScroll();
    initScrollSpy();
    initTabs();
    initReveal();
    initModals();
    initCounters();
  });
})();
