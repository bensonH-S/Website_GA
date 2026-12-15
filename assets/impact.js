(function () {
  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function mount() {
    var hero = document.getElementById("inicio");
    if (!hero || hero.querySelector(".ga-stage")) return !!hero;
    var slides = hero.querySelectorAll(":scope > div.absolute img");
    if (!slides.length) return false;

    var stage = document.createElement("div");
    stage.className = "ga-stage";
    stage.innerHTML =
      '<span class="ga-stage-kicker">Central GA</span>' +
      '<span class="ga-stage-index"><b data-now>01</b><i></i><span data-all></span></span>';
    stage.querySelector("[data-all]").textContent = pad(slides.length);
    hero.appendChild(stage);

    var now = stage.querySelector("[data-now]");

    function tick() {
      var active = 0;
      for (var i = 0; i < slides.length; i++) {
        var parent = slides[i].parentElement;
        var opacity = parent ? parseFloat(parent.style.opacity || "0") : 0;
        if (opacity >= 0.5) active = i;
      }
      now.textContent = pad(active + 1);
    }

    tick();
    window.setInterval(tick, 500);
    return true;
  }

  function wait() {
    if (mount()) return;
    var root = document.getElementById("root");
    if (!root) return;
    var obs = new MutationObserver(function () {
      if (mount()) obs.disconnect();
    });
    obs.observe(root, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wait);
  } else {
    wait();
  }
})();
