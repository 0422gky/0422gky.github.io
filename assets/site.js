/* The hero trajectory field draws itself once, then stays still.
   CSS already holds the finished state, so without JS — or with reduced
   motion — the field is simply there, fully drawn. */
(function () {
  "use strict";

  var field = document.querySelector(".field");
  if (!field || !("getTotalLength" in SVGPathElement.prototype)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var traces = [].slice.call(field.querySelectorAll(".trace"));
  var marks = [].slice.call(field.querySelectorAll(".mark"));
  if (!traces.length) return;

  // Stagger each dot by where it sits in time, which here is its x position.
  var xs = marks.map(function (m) { return +m.getAttribute("cx"); });
  var x0 = Math.min.apply(null, xs);
  var span = Math.max.apply(null, xs) - x0 || 1;

  traces.forEach(function (path) {
    var len = path.getTotalLength();
    path.style.strokeDasharray = len + " " + len;
    path.style.strokeDashoffset = len;
  });
  marks.forEach(function (dot) { dot.style.opacity = "0"; });

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      traces.forEach(function (path, i) {
        path.style.transition =
          "stroke-dashoffset 1.2s cubic-bezier(.22,.61,.36,1) " + (160 + i * 34) + "ms";
        path.style.strokeDashoffset = "0";
      });
      marks.forEach(function (dot, i) {
        var t = (xs[i] - x0) / span;
        dot.style.transition = "opacity .36s ease " + (120 + t * 1180) + "ms";
        dot.style.opacity = "1";
      });
    });
  });
})();
