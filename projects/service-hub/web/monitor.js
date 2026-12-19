(() => {
  const form = document.getElementById("probe-form");
  const input = document.getElementById("endpoint-input");
  const simBtn = document.getElementById("sim-btn");
  const resultsEl = document.getElementById("results");

  function renderRow({ name, status, ms, ok }) {
    const li = document.createElement("li");

    const title = document.createElement("span");
    title.textContent = name;

    const badge = document.createElement("span");
    badge.className = `badge ${ok ? "ok" : status ? "warn" : "err"}`;
    badge.textContent = status ? `HTTP ${status}` : "ERR";

    const latency = document.createElement("span");
    latency.className = "ms";
    latency.textContent = `${ms} ms`;

    li.append(title, badge, latency);
    resultsEl.prepend(li);
  }

  async function probeUrl(url) {
    const start = performance.now();
    try {
      const resp = await fetch(url, { cache: "no-store" });
      const ms = Math.max(1, Math.round(performance.now() - start));
      renderRow({ name: url, status: resp.status, ms, ok: resp.ok });
    } catch {
      const ms = Math.max(1, Math.round(performance.now() - start));
      renderRow({ name: url, status: 0, ms, ok: false });
    }
  }

  function runSimulatedBatch() {
    resultsEl.innerHTML = "";
    const samples = [
      { name: "GET /api/v1/health", status: 200, ms: 14, ok: true },
      { name: "GET /api/v1/items (SQL)", status: 200, ms: 38, ok: true },
      { name: "POST /api/v1/auth/token", status: 201, ms: 52, ok: true },
      { name: "GET /api/v1/metrics", status: 200, ms: 21, ok: true }
    ];
    samples.forEach((entry) => renderRow(entry));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = input.value.trim();
    if (url) probeUrl(url);
  });

  simBtn.addEventListener("click", runSimulatedBatch);
  runSimulatedBatch();
})();
