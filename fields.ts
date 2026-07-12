@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap");

:root {
  --ink: #1b2417;
  --field-green: #23422f;
  --field-green-deep: #16281c;
  --wheat: #d3a541;
  --wheat-soft: #ecd9a3;
  --paper: #f4f1e6;
  --line: #cdc4a6;
  --muted: #5c6153;
  --white: #fffdf7;
}

* {
  box-sizing: border-box;
}

html,
body {
  padding: 0;
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: "Inter", system-ui, sans-serif;
}

a {
  color: inherit;
}

.wrap {
  max-width: 1040px;
  margin: 0 auto;
  padding: 0 20px 80px;
}

.masthead {
  background: var(--field-green-deep);
  color: var(--wheat-soft);
  padding: 40px 0 28px;
  border-bottom: 6px solid var(--wheat);
}

.masthead-inner {
  max-width: 1040px;
  margin: 0 auto;
  padding: 0 20px;
}

.eyebrow {
  font-family: "IBM Plex Mono", monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--wheat);
  margin: 0 0 10px;
}

.title {
  font-family: "Fraunces", serif;
  font-weight: 600;
  font-size: clamp(30px, 5vw, 46px);
  line-height: 1.05;
  margin: 0 0 14px;
  max-width: 760px;
}

.subtitle {
  font-size: 15px;
  color: #cdd9c8;
  max-width: 620px;
  line-height: 1.6;
  margin: 0;
}

.stat-strip {
  display: flex;
  gap: 28px;
  margin-top: 26px;
  flex-wrap: wrap;
}

.stat {
  font-family: "IBM Plex Mono", monospace;
}

.stat .n {
  font-size: 22px;
  color: var(--wheat);
  display: block;
}

.stat .l {
  font-size: 11px;
  color: #9fb096;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 32px 0 8px;
}

.chip {
  font-family: "IBM Plex Mono", monospace;
  font-size: 12.5px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--white);
  color: var(--field-green);
  text-decoration: none;
  transition: all 0.15s ease;
}

.chip:hover {
  border-color: var(--field-green);
}

.chip.active {
  background: var(--field-green);
  border-color: var(--field-green);
  color: var(--wheat-soft);
}

.search-row {
  margin: 18px 0 34px;
}

.search-input {
  width: 100%;
  padding: 13px 16px;
  font-size: 15px;
  border: 1px solid var(--line);
  background: var(--white);
  border-radius: 8px;
  font-family: "Inter", sans-serif;
}

.search-input:focus {
  outline: 2px solid var(--field-green);
  outline-offset: 1px;
}

.job-list {
  display: flex;
  flex-direction: column;
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
}

.job-card {
  background: var(--white);
  padding: 20px 22px;
  text-decoration: none;
  color: var(--ink);
  display: block;
  transition: background 0.12s ease;
}

.job-card:hover {
  background: #fbf7ea;
}

.job-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}

.job-title {
  font-family: "Fraunces", serif;
  font-weight: 600;
  font-size: 19px;
  margin: 0;
}

.job-meta {
  font-family: "IBM Plex Mono", monospace;
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;
}

.job-sub {
  font-size: 13.5px;
  color: var(--muted);
  margin-top: 4px;
}

.job-excerpt {
  font-size: 14px;
  color: #3d4436;
  margin-top: 10px;
  line-height: 1.55;
}

.field-tags {
  margin-top: 12px;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.field-tag {
  font-family: "IBM Plex Mono", monospace;
  font-size: 10.5px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 9px;
  border-radius: 4px;
  background: var(--wheat-soft);
  color: var(--field-green-deep);
}

.empty {
  padding: 60px 20px;
  text-align: center;
  color: var(--muted);
  font-family: "IBM Plex Mono", monospace;
  font-size: 13px;
}

footer.note {
  margin-top: 40px;
  font-size: 12px;
  color: var(--muted);
  font-family: "IBM Plex Mono", monospace;
  line-height: 1.7;
}
