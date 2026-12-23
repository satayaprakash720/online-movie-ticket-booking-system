/* ==========================================================================
   Cinema - Generative Design backdrop
   A deterministic flow-field drawn to a fixed, non-interactive canvas.
   Seeded so every visit produces the same composition; animates slowly
   unless the visitor prefers reduced motion, in which case a single
   static frame is rendered. No dependencies, no console noise.
   ========================================================================== */
(function () {
    "use strict";

    var canvas = document.getElementById("gen-field");
    if (!canvas || typeof canvas.getContext !== "function") return;

    var ctx;
    try {
        ctx = canvas.getContext("2d");
    } catch (err) {
        return;
    }
    if (!ctx) return;

    var reduceMotion = false;
    try {
        reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (err) {
        reduceMotion = false;
    }

    var PALETTE = [
        [200, 255, 61],   /* signal lime */
        [75, 231, 255],   /* electric cyan */
        [154, 139, 255],  /* ultraviolet */
        [255, 122, 160]   /* coral */
    ];

    var SEED = 0x5eedc1a;
    var width = 0;
    var height = 0;
    var dpr = 1;
    var rafId = 0;
    var lastFrame = 0;
    var running = false;
    var startTime = 0;

    /* Small deterministic PRNG (mulberry32). */
    function mulberry32(seed) {
        var a = seed >>> 0;
        return function () {
            a = (a + 0x6d2b79f5) >>> 0;
            var t = a;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    /* Flow angle derived from a smooth trigonometric field. */
    function flowAngle(x, y, w, h, phase) {
        var nx = x / Math.max(w, 1);
        var ny = y / Math.max(h, 1);
        var a = Math.sin(nx * 4.6 + phase) * 1.35;
        var b = Math.cos(ny * 5.2 - phase * 0.8) * 1.25;
        var c = Math.sin((nx + ny) * 2.8 + phase * 1.4) * 0.9;
        return a + b + c;
    }

    function rgba(color, alpha) {
        return "rgba(" + color[0] + "," + color[1] + "," + color[2] + "," + alpha + ")";
    }

    function drawField(time) {
        if (!ctx || width <= 0 || height <= 0) return;

        var phase = reduceMotion ? 0 : (time / 1000) * 0.28;
        var rand = mulberry32(SEED);
        var scale = Math.min(width, height);
        var trails = width < 720 ? 42 : 84;
        var steps = width < 720 ? 30 : 44;

        ctx.clearRect(0, 0, width, height);
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        /* Soft diagonal plotter grid backdrop */
        ctx.strokeStyle = "rgba(150, 180, 255, 0.045)";
        ctx.lineWidth = 1;
        var gridStep = width < 720 ? 56 : 84;
        ctx.beginPath();
        for (var gx = -height; gx < width + height; gx += gridStep) {
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx + height * 0.6, height);
        }
        ctx.stroke();

        /* Flow-field trails */
        for (var i = 0; i < trails; i++) {
            var sx = rand() * width;
            var sy = rand() * height;
            var color = PALETTE[(i + Math.floor(rand() * 2)) % PALETTE.length];
            var alpha = 0.1 + rand() * 0.2;
            var lineWidth = 0.7 + rand() * 1.1;
            var length = (steps * (0.55 + rand() * 0.55));

            var x = sx;
            var y = sy;
            var angle = flowAngle(x, y, width, height, phase + rand() * 0.6);

            ctx.beginPath();
            ctx.moveTo(x, y);
            for (var s = 0; s < length; s++) {
                angle = flowAngle(x, y, width, height, phase) * 0.82 + angle * 0.18;
                x += Math.cos(angle) * 7.5;
                y += Math.sin(angle) * 7.5;
                if (x < -40 || y < -40 || x > width + 40 || y > height + 40) break;
                ctx.lineTo(x, y);
            }
            ctx.strokeStyle = rgba(color, alpha);
            ctx.lineWidth = lineWidth;
            ctx.stroke();

            /* Bright seed point for a few trails */
            if (i % 7 === 0) {
                ctx.beginPath();
                ctx.arc(sx, sy, 1.7, 0, Math.PI * 2);
                ctx.fillStyle = rgba(color, 0.55);
                ctx.fill();
            }
        }

        /* Concentric registration rings */
        var ringRand = mulberry32(SEED ^ 0x99);
        for (var r = 0; r < 3; r++) {
            var cx = width * (0.12 + ringRand() * 0.76);
            var cy = height * (0.12 + ringRand() * 0.76);
            var radius = scale * (0.08 + ringRand() * 0.12);
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.strokeStyle = rgba(PALETTE[r % PALETTE.length], 0.13);
            ctx.lineWidth = 1;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx - 9, cy);
            ctx.lineTo(cx + 9, cy);
            ctx.moveTo(cx, cy - 9);
            ctx.lineTo(cx, cy + 9);
            ctx.strokeStyle = rgba(PALETTE[r % PALETTE.length], 0.4);
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        /* Sparse dust particles drifting with the field */
        var dustRand = mulberry32(SEED ^ 0x51a7);
        var dust = width < 720 ? 26 : 52;
        for (var p = 0; p < dust; p++) {
            var px = dustRand() * width;
            var py = dustRand() * height;
            var drift = reduceMotion ? 0 : (time / 1000) * (4 + dustRand() * 8);
            px = (px + Math.cos(flowAngle(px, py, width, height, phase)) * drift + width) % width;
            py = (py + Math.sin(flowAngle(px, py, width, height, phase)) * drift + height) % height;
            var dotColor = PALETTE[p % PALETTE.length];
            ctx.beginPath();
            ctx.arc(px, py, 0.8 + dustRand() * 1.1, 0, Math.PI * 2);
            ctx.fillStyle = rgba(dotColor, 0.22 + dustRand() * 0.24);
            ctx.fill();
        }

        ctx.restore();
    }

    function resize() {
        var vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
        var vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
        if (vw <= 0 || vh <= 0) return;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = vw;
        height = vh;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawField(reduceMotion ? 0 : (running ? performance.now() - startTime : 0));
    }

    function frame(now) {
        if (!running) return;
        rafId = window.requestAnimationFrame(frame);
        /* Cap the heartbeat around 24fps to stay light on CPU */
        if (now - lastFrame < 41) return;
        lastFrame = now;
        drawField(now - startTime);
    }

    function start() {
        if (reduceMotion || running) return;
        running = true;
        startTime = performance.now();
        lastFrame = 0;
        rafId = window.requestAnimationFrame(frame);
    }

    function stop() {
        running = false;
        if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
        }
    }

    var resizeTimer = 0;
    window.addEventListener("resize", function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 120);
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            stop();
        } else {
            start();
        }
    });

    resize();
    if (reduceMotion) {
        /* Static frame only; still redraw on resize */
        return;
    }
    start();
})();
