(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(min-width: 960px)").matches;
  var root = document.getElementById("conteudo");
  if (!root) return;

  var header = root.querySelector(".gx-bar");
  var lenis = null;

  function markScrolled() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  if (!reduce && window.Lenis && !document.body.classList.contains("gx-lojas")) {
    lenis = new window.Lenis({
      lerp: fine ? 0.085 : 0.12,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: !window.gsap
    });
    lenis.on("scroll", markScrolled);
    if (window.gsap) {
      window.gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    }
    document.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) return;
      var id = link.getAttribute("href").slice(1);
      var target = id && document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -12 });
    });
  }

  if (!reduce && window.gsap && window.ScrollTrigger) {
    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);
    if (lenis) lenis.on("scroll", window.ScrollTrigger.update);

    var reveal = root.querySelectorAll(".gx-section, .gx-brandwall article, .gx-tech-card, .gx-territory article");
    if (reveal.length) {
      document.documentElement.classList.add("gx-motion");
      gsap.set(reveal, { autoAlpha: 0, y: 28 });
      window.ScrollTrigger.batch(reveal, {
        start: "top 90%",
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.06,
            ease: "power3.out",
            overwrite: true
          });
        }
      });
    }

    var heroImg = root.querySelector(".gx-cinema-shot img");
    if (heroImg && fine) {
      gsap.to(heroImg, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: ".gx-cinema",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }

    window.addEventListener("load", function () {
      window.ScrollTrigger.refresh();
    });
  }

  var canvas = document.getElementById("gx-particles");
  if (canvas && !reduce) mountParticles(canvas);

  function mountParticles(surface) {
    var mobile = window.matchMedia("(max-width: 860px)").matches;
    import("/assets/vendor/three.module.min.js").then(function (THREE) {
      var renderer = new THREE.WebGLRenderer({
        canvas: surface,
        alpha: true,
        antialias: false,
        powerPreference: "low-power"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5));
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(55, 1, 0.1, 30);
      camera.position.z = 5;
      var count = mobile ? 70 : 180;
      var positions = new Float32Array(count * 3);
      var index = 0;
      for (index = 0; index < count; index += 1) {
        positions[index * 3] = (Math.random() - 0.5) * 9;
        positions[index * 3 + 1] = (Math.random() - 0.5) * 5;
        positions[index * 3 + 2] = (Math.random() - 0.5) * 4;
      }
      var geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      var material = new THREE.PointsMaterial({
        color: 0xffc2a1,
        size: mobile ? 0.03 : 0.02,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
      });
      var points = new THREE.Points(geometry, material);
      scene.add(points);
      var visible = true;
      if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
        }, { threshold: 0.02 });
        observer.observe(surface);
      }
      function resize() {
        var width = surface.clientWidth || window.innerWidth;
        var height = surface.clientHeight || window.innerHeight;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener("resize", resize);
      var started = performance.now();
      function frame(now) {
        requestAnimationFrame(frame);
        if (!visible || document.hidden) return;
        var elapsed = now - started;
        points.rotation.y = elapsed * 0.00004;
        points.rotation.x = Math.sin(elapsed * 0.00012) * 0.06;
        renderer.render(scene, camera);
      }
      requestAnimationFrame(frame);
    }).catch(function () {});
  }
})();
