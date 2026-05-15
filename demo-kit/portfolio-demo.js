(function () {
  const projectId = document.body.dataset.project;
  const data = (window.PORTFOLIO_DEMOS || []).find((item) => item.id === projectId);
  const root = document.getElementById("demo-root");

  if (!root || !data) {
    document.body.innerHTML = "<main style='padding:2rem;font-family:sans-serif'>Demo data not found.</main>";
    return;
  }

  const metricMarkup = data.metrics
    .map(([label, value]) => "<div class='metric'><span class='metric-value'>" + value + "</span><span class='metric-label'>" + label + "</span></div>")
    .join("");

  const stepsMarkup = data.steps
    .map((step, index) => "<div class='pipeline-step'><span class='step-index'>" + String(index + 1).padStart(2, "0") + "</span><strong>" + step + "</strong></div>")
    .join("");

  const evidenceMarkup = data.evidence
    .map((item) => "<span class='chip'>" + item + "</span>")
    .join("");

  root.innerHTML = `
    <div class="demo-shell">
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand"><span class="mark" aria-hidden="true"></span><span>Onyx AI Studio</span></div>
          <div class="topbar-meta">Portfolio demo / Project ${data.id}</div>
        </div>
      </header>

      <section class="hero">
        <div class="section-inner hero-grid">
          <div>
            <div class="eyebrow">${data.eyebrow}</div>
            <h1>${data.name}</h1>
            <p class="promise">${data.promise}</p>
          </div>
          <aside class="hero-panel" aria-label="System transformation diagram">
            <div class="eyebrow">Messy input to operating system</div>
            <div class="system-map">
              <div class="map-node"><strong>Input</strong><span>${data.scenario}</span></div>
              <span class="map-arrow" aria-hidden="true"></span>
              <div class="map-node"><strong>Demo output</strong><span>${data.outputTitle}</span></div>
            </div>
            <div class="metrics">${metricMarkup}</div>
          </aside>
        </div>
      </section>

      <section class="workbench">
        <div class="section-inner workbench-grid">
          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">Demo controls</h2>
              <span class="eyebrow">Mock data</span>
            </div>
            <div class="panel-body">
              <label class="field-label" for="demo-input">${data.inputLabel}</label>
              <textarea id="demo-input">${data.inputValue}</textarea>
              <div class="actions">
                <button class="button" id="run-demo">${data.primaryAction}</button>
                <button class="button secondary" id="show-empty">Empty</button>
                <button class="button secondary" id="show-error">Error</button>
              </div>
              <p class="state-copy" id="state-copy">${data.states.empty}</p>
            </div>
          </div>

          <div class="panel result">
            <div class="panel-header">
              <h2 class="panel-title">${data.outputTitle}</h2>
              <span class="eyebrow">Verified demo path</span>
            </div>
            <div class="panel-body">
              <div class="result-output" id="result-output">${data.output}</div>
              <div class="evidence-list" aria-label="Evidence sources">${evidenceMarkup}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="workbench" aria-label="Pipeline">
        <div class="section-inner">
          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">System pipeline</h2>
              <span class="eyebrow">How the demo works</span>
            </div>
            <div class="panel-body pipeline">${stepsMarkup}</div>
          </div>
        </div>
      </section>

      <footer class="footer-band">
        <div class="section-inner">Demo-ready portfolio surface. Live backend/API modes are optional and documented per project when available.</div>
      </footer>
    </div>
  `;

  const stateCopy = document.getElementById("state-copy");
  const resultOutput = document.getElementById("result-output");
  document.getElementById("run-demo").addEventListener("click", () => {
    stateCopy.textContent = data.states.loading;
    resultOutput.textContent = "Processing...";
    window.setTimeout(() => {
      stateCopy.textContent = "Complete. Output generated from the local mock data trace.";
      resultOutput.textContent = data.output;
    }, 450);
  });
  document.getElementById("show-empty").addEventListener("click", () => {
    stateCopy.textContent = data.states.empty;
    resultOutput.textContent = "No output yet. The empty state keeps the demo understandable before a run.";
  });
  document.getElementById("show-error").addEventListener("click", () => {
    stateCopy.textContent = data.states.error;
    resultOutput.textContent = data.states.error;
  });
})();
