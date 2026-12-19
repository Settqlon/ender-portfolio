(() => {
  const form = document.getElementById("probe-form");
  const input = document.getElementById("endpoint-input");
  const simBtn = document.getElementById("sim-btn");
  const resultsEl = document.getElementById("results");
  const javaOutEl = document.getElementById("java-out");

  let entries = [];

  function render() {
    resultsEl.innerHTML = "";
    entries.slice(0, 6).forEach(({ name, status, ms, ok }) => {
      const li = document.createElement("li");

      const title = document.createElement("span");
      title.textContent = name;

      const meter = document.createElement("div");
      meter.className = "meter";
      const fill = document.createElement("div");
      fill.className = "meter-fill";
      const pct = Math.min(100, Math.max(8, Math.round((ms / 120) * 100)));
      fill.style.width = `${pct}%`;
      if (!ok) fill.style.background = "var(--red)";
      else if (ms > 70) fill.style.background = "var(--amber)";
      meter.appendChild(fill);

      const badge = document.createElement("span");
      badge.className = `badge ${ok ? "ok" : status ? "warn" : "err"}`;
      badge.textContent = status ? `HTTP ${status}` : "ERR";

      const latency = document.createElement("span");
      latency.className = "ms";
      latency.textContent = `${ms} ms`;

      li.append(title, meter, badge, latency);
      resultsEl.appendChild(li);
    });

    const jsonLines = entries.slice(0, 4).map((e) => ({
      url: e.name,
      ok: e.ok,
      status: e.status,
      latency_ms: e.ms
    }));
    javaOutEl.innerHTML = `<strong>$ java ServiceCheck</strong>\n${JSON.stringify(jsonLines, null, 2)}`;
  }

  async function probeUrl(url) {
    const start = performance.now();
    try {
      const resp = await fetch(url, { cache: "no-store" });
      const ms = Math.max(1, Math.round(performance.now() - start));
      entries.unshift({ name: url, status: resp.status, ms, ok: resp.ok });
    } catch {
      const ms = Math.max(1, Math.round(performance.now() - start));
      entries.unshift({ name: url, status: 0, ms, ok: false });
    }
    render();
  }

  function runSimulatedBatch() {
    entries = [
      { name: "GET /api/v1/health", status: 200, ms: 12 + Math.floor(Math.random() * 10), ok: true },
      { name: "GET /api/v1/items (SQL)", status: 200, ms: 28 + Math.floor(Math.random() * 18), ok: true },
      { name: "POST /api/v1/auth/token", status: 201, ms: 46 + Math.floor(Math.random() * 20), ok: true },
      { name: "GET /api/v1/metrics", status: 200, ms: 18 + Math.floor(Math.random() * 12), ok: true }
    ];
    render();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = input.value.trim();
    if (url) probeUrl(url);
  });

  simBtn.addEventListener("click", runSimulatedBatch);
  runSimulatedBatch();
})();
