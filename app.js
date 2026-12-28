(function () {
  "use strict";

  // Field entries, newest first. Each one is something I checked myself.
  var entries = [
    {
      when: "Card swap, trail cam",
      tag: "pale path",
      text: "Swapped the trail cam card and checked the shadow timing on the pale path. The sun sat low enough that the trunks threw long lines across the sand by late afternoon."
    },
    {
      when: "Treetop drift",
      tag: "from above",
      text: "Watched the wind push the treetops east from the ridge. Seen from above, the whole canopy leans like grass in a slow tide."
    },
    {
      when: "Gust timing",
      tag: "from the path",
      text: "Timed gusts moving through the treetops from the path. Matched each one to the cloud drift overhead. They were moving together, mostly. The clouds were a little slower."
    },
    {
      when: "Cloud shadows",
      tag: "camp chair",
      text: "Timed cloud shadows crossing the grass from the camp chair. A shadow takes a good while to cross a whole field. Bring a snack."
    },
    {
      when: "Track sketch",
      tag: "marsh edge",
      text: "Sketched a faint track with a toe count and heel shape. Four clear toes, a fifth barely there. The heel sits low and wide. I drew it twice to be sure."
    }
  ];

  var list = document.getElementById("entries");
  entries.forEach(function (e) {
    var li = document.createElement("li");
    var when = document.createElement("span");
    when.className = "when";
    when.textContent = e.when;
    var tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = "[" + e.tag + "]";
    when.appendChild(tag);
    var body = document.createElement("span");
    body.textContent = e.text;
    li.appendChild(when);
    li.appendChild(body);
    list.appendChild(li);
  });

  // Gust timer
  var startBtn = document.getElementById("startBtn");
  var logBtn = document.getElementById("logBtn");
  var clearBtn = document.getElementById("clearBtn");
  var readout = document.getElementById("readout");
  var gustList = document.getElementById("gusts");

  var startedAt = null;
  var rafId = null;
  var lastDuration = 0;
  var gusts = [];

  function fmt(ms) {
    return (ms / 1000).toFixed(2) + " s";
  }

  function tick() {
    readout.textContent = fmt(performance.now() - startedAt);
    rafId = requestAnimationFrame(tick);
  }

  startBtn.addEventListener("click", function () {
    if (startedAt === null) {
      startedAt = performance.now();
      startBtn.textContent = "STOP";
      logBtn.disabled = true;
      rafId = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(rafId);
      lastDuration = performance.now() - startedAt;
      readout.textContent = fmt(lastDuration);
      startedAt = null;
      startBtn.textContent = "START";
      logBtn.disabled = false;
    }
  });

  logBtn.addEventListener("click", function () {
    if (lastDuration <= 0) return;
    gusts.push(lastDuration);
    renderGusts();
    lastDuration = 0;
    logBtn.disabled = true;
    readout.textContent = "0.00 s";
  });

  clearBtn.addEventListener("click", function () {
    gusts = [];
    renderGusts();
    readout.textContent = "0.00 s";
    lastDuration = 0;
    logBtn.disabled = true;
  });

  function renderGusts() {
    gustList.innerHTML = "";
    if (gusts.length === 0) {
      var empty = document.createElement("li");
      empty.textContent = "No gusts logged yet.";
      gustList.appendChild(empty);
      return;
    }
    var total = 0;
    gusts.forEach(function (ms, i) {
      total += ms;
      var li = document.createElement("li");
      li.innerHTML = "Gust " + (i + 1) + ": <span>" + fmt(ms) + "</span>";
      gustList.appendChild(li);
    });
    var avg = document.createElement("li");
    avg.innerHTML = "Average: <span>" + fmt(total / gusts.length) + "</span>";
    gustList.appendChild(avg);
  }

  renderGusts();

  // Shadow speed
  var form = document.getElementById("shadowForm");
  var result = document.getElementById("shadowResult");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var d = parseFloat(document.getElementById("distance").value);
    var s = parseFloat(document.getElementById("seconds").value);
    if (!isFinite(d) || !isFinite(s) || d <= 0 || s <= 0) {
      result.textContent = "Give me a distance and a time above zero.";
      return;
    }
    var mps = d / s;
    var kmh = mps * 3.6;
    result.textContent =
      "About " + mps.toFixed(2) + " m/s (" + kmh.toFixed(1) +
      " km/h). A lazy cloud, honestly.";
  });
})();
