var root = document.documentElement;
var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme: night is the default, the button overrides it
var theme = document.querySelector('.theme');

function scheme() {
    return root.style.colorScheme || 'dark';
}

// CSS can't read an overridden color-scheme, so the icon swap rides on this attribute
function syncIcon() {
    theme.dataset.scheme = scheme();
}

syncIcon();

theme.addEventListener('click', function () {
    root.style.colorScheme = scheme() === 'dark' ? 'light' : 'dark';
    try { localStorage.theme = root.style.colorScheme; } catch (e) {}
    syncIcon();
});

// Mobile menu
var toggle = document.querySelector('.nav-toggle');
var panel = document.getElementById('nav-panel');

toggle.addEventListener('click', function () {
    toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') toggle.setAttribute('aria-expanded', 'false');
});

document.addEventListener('click', function (e) {
    if (e.target.closest('.nav-panel a') || (!panel.contains(e.target) && !toggle.contains(e.target))) {
        toggle.setAttribute('aria-expanded', 'false');
    }
});

// Experience durations, months inclusive of both endpoints
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
var now = new Date();

function ym(s) {
    var p = s.split('-');
    return { y: +p[0], m: +p[1] - 1 };
}

function label(d) {
    return MONTHS[d.m] + ' ' + d.y;
}

document.querySelectorAll('.when[data-start]').forEach(function (el) {
    var start = ym(el.dataset.start);
    var end = el.dataset.end ? ym(el.dataset.end) : { y: now.getFullYear(), m: now.getMonth() };
    var months = (end.y - start.y) * 12 + end.m - start.m + 1;

    el.textContent = label(start) + ' \u2013 ' + (el.dataset.end ? label(end) : 'Present') +
        ' (' + months + (months === 1 ? ' month)' : ' months)');
});

// Lightbox: native <dialog>; the link's href is the no-JS fallback
var lightbox = document.getElementById('lightbox');
var lightboxImg = lightbox.querySelector('img');

document.querySelectorAll('.cert').forEach(function (a) {
    a.addEventListener('click', function (e) {
        e.preventDefault();
        lightboxImg.src = a.href;
        lightboxImg.alt = a.querySelector('img').alt;
        lightbox.showModal();
        document.body.classList.add('no-scroll');
    });
});

lightbox.addEventListener('click', function () {
    lightbox.close();
});

// Also fires on Escape, which never reaches the click handler
lightbox.addEventListener('close', function () {
    document.body.classList.remove('no-scroll');
});

// Snowfall
var GLYPHS = ['\u2744\uFE0E', '\u2746\uFE0E', '\u273B\uFE0E', '\u2022', '\u2022'];

function rand(min, max) {
    return Math.random() * (max - min) + min;
}

if (!still) {
    var batch = document.createDocumentFragment();

    for (var f = innerWidth < 760 ? 26 : 60; f > 0; f--) {
        var flake = document.createElement('span');
        var duration = rand(8, 18);

        flake.className = 'snowflake';
        flake.textContent = GLYPHS[Math.floor(rand(0, GLYPHS.length))];
        flake.style.cssText =
            '--left:' + rand(-10, 98).toFixed(2) + '%;' +
            '--size:' + rand(7, 17).toFixed(1) + 'px;' +
            '--duration:' + duration.toFixed(2) + 's;' +
            '--delay:-' + rand(0, duration).toFixed(2) + 's;' +
            '--drift:' + rand(2, 14).toFixed(1) + 'cqw;' +
            '--opacity:' + rand(0.4, 0.95).toFixed(2) + ';';

        batch.appendChild(flake);
    }

    document.querySelector('.snow').appendChild(batch);
}

// Cat
var cat = document.querySelector('.cat');
var pupils = cat.querySelector('.pupils');
var bubble = document.querySelector('.bubble');
var LINES = ['Mrrp. 200 OK.', 'Segfault? Wasn\u2019t me.', 'I guard the servers.', 'Purr, purr, pwn.', 'My paws are cold.'];
var line = 0;
var hush;

if (!still) {
    addEventListener('pointermove', function (e) {
        var box = cat.getBoundingClientRect();
        if (box.bottom < 0) return;
        // The eyes sit about a third of the way down the drawing
        var dx = e.clientX - (box.left + box.width / 2);
        var dy = e.clientY - (box.top + box.height * 0.31);
        var reach = Math.min(1, Math.hypot(dx, dy) / 160);
        var angle = Math.atan2(dy, dx);

        pupils.style.transform = 'translate(' + (Math.cos(angle) * reach * 6).toFixed(1) + 'px,' +
            (Math.sin(angle) * reach * 3.5).toFixed(1) + 'px)';
    });
}

cat.addEventListener('click', function () {
    bubble.textContent = LINES[line++ % LINES.length];
    cat.classList.add('petted');
    clearTimeout(hush);
    hush = setTimeout(function () {
        bubble.textContent = '';
        cat.classList.remove('petted');
    }, 2600);
});
