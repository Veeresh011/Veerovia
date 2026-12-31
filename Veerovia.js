(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav = document.getElementById('nav'), menu = document.getElementById('menu');
  function setMenu(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); }
  menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

  
// Repeat scroll animations in both directions
if ('IntersectionObserver' in window && !still) {

    document.documentElement.classList.add('js-enabled');

    var scrollObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            var element = entry.target;

            if (entry.isIntersecting) {

                // Element enters the screen
                element.classList.add('in');

                // Restart receipt animation when applicable
                var receipt = element.querySelector('.receipt');

                if (receipt) {
                    receipt.classList.remove('printing');
                    void receipt.offsetWidth;
                    receipt.classList.add('printing');
                }

            } else {

                // Element leaves the screen
                element.classList.remove('in');

            }

        });

    }, {
        threshold: 0.10
    });

    document.querySelectorAll('.reveal').forEach(function (element) {
        scrollObserver.observe(element);
    });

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


// Seamless infinite marquee
var ticker = document.querySelector('.ticker');
var tickerTrack = document.querySelector('.ticker-track');

if (ticker && tickerTrack) {
    var firstGroup = tickerTrack.querySelector('.ticker-group');

    function setupMarquee() {
        var distance = firstGroup.getBoundingClientRect().width;

        tickerTrack.style.setProperty(
            '--ticker-distance',
            distance + 'px'
        );

        while (tickerTrack.scrollWidth < ticker.clientWidth + distance) {
            var clone = firstGroup.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            tickerTrack.appendChild(clone);
        }
    }

    setupMarquee();

    window.addEventListener('resize', setupMarquee);
}