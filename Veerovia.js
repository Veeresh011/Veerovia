(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav = document.getElementById('nav'), menu = document.getElementById('menu');
  function setMenu(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); }
  menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

  // Animate sections as they scroll into view
  if ('IntersectionObserver' in window && !still) {
    var seen = new IntersectionObserver(function (list) {
      list.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        var r = en.target.querySelector('.receipt');
        if (r) r.classList.add('printing');
        seen.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (el) { seen.observe(el); });
    // let hover effects work again after the entrance animation
    document.addEventListener('animationend', function (e) { if (e.target.classList.contains('reveal')) e.target.classList.remove('in'); });
  }

  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      function fail() { b.textContent = 'Select the text to copy'; }
      if (!navigator.clipboard) return fail();
      navigator.clipboard.writeText(b.dataset.copy).then(function () {
        b.textContent = 'Copied';
        setTimeout(function () { b.textContent = 'Copy'; }, 1800);
      }, fail);
    });
  });

  // "Ask for a demo" fills in the WhatsApp message
  document.querySelectorAll('[data-product]').forEach(function (a) {
    a.addEventListener('click', function () {
      var p = a.dataset.product;
      document.getElementById('ask').textContent = 'Ask us for a demo of ' + p + '.';
      document.getElementById('wa').href = 'https://wa.me/916362381090?text=' + encodeURIComponent('Hello Veerovia, I would like a demo of ' + p + '.');
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  if (still) return;

  // Hero mark follows the pointer
  var stage = document.getElementById('stage');
  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    stage.style.transform = 'translate(' + (e.clientX / innerWidth - 0.5) * 20 + 'px,' + (e.clientY / innerHeight - 0.5) * 20 + 'px)';
  });

  // Floating gold dust
  var c = document.getElementById('dust'), x = c.getContext('2d'), dots = [];
  function size() {
    c.width = c.offsetWidth; c.height = c.offsetHeight;
    dots = Array.from({ length: Math.min(70, c.width / 18) }, function () {
      return { x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.8 + 0.4, s: Math.random() * 0.35 + 0.1 };
    });
  }
  function draw() {
    x.clearRect(0, 0, c.width, c.height);
    x.fillStyle = 'rgba(196,165,116,.55)';
    dots.forEach(function (d) {
      d.y -= d.s; if (d.y < 0) d.y = c.height;
      x.beginPath(); x.arc(d.x, d.y, d.r, 0, 7); x.fill();
    });
    requestAnimationFrame(draw);
  }
  addEventListener('resize', size); size(); draw();
})();
