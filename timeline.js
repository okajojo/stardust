"use strict";

const firstYear = 2008;
const lastYear = 2026;
const categoryLabels = {
  start: "結成・始動",
  event: "重要イベント",
  member: "メンバー変遷",
  end: "解散・活動終了",
  plan: "予定"
};

function element(tag, className, label) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (label) result.textContent = label;
  return result;
}

function link(label, href, className) {
  const result = element("a", className, label);
  result.href = href;
  return result;
}

function eventYear([date]) {
  return Number(date.slice(0, 4));
}

function eventCard([date, category, description, sourceLabel, sourceUrl, lineup, lineupSource], related) {
  const card = element("details", "history-card history-card--" + category);
  const summary = element("summary", "history-summary");
  summary.append(element("span", "history-text", description));
  const detail = element("div", "history-detail");
  detail.append(element("p", "history-meta", date + " · " + categoryLabels[category]));
  if (lineup) {
    const [label, names] = lineup;
    const roster = element("p", "history-meta");
    roster.append(element("strong", "", label + "："), names);
    detail.append(roster);
  }
  detail.append(link(sourceLabel, sourceUrl, "history-source"));
  if (lineupSource) {
    const reference = element("p", "history-meta");
    reference.append(link(...lineupSource, "history-source"));
    detail.append(reference);
  }
  if (related.length) {
    const list = element("ul", "history-relations");
    for (const relation of related) {
      const item = element("li", "", relation.label + " ");
      item.append(link("関係の出典", relation.source));
      list.append(item);
    }
    detail.append(list);
  }
  card.append(summary, detail);
  return card;
}

function activityPeriod(group) {
  const start = group.from ?? eventYear(group.events[0]);
  const ended = group.events.find(event => event[1] === "end");
  const end = group.through ?? (ended ? eventYear(ended) : lastYear);
  const continues = !group.through && !ended;
  return {
    start,
    end,
    continues,
    label: start + "〜" + (continues ? "（継続）" : end) + (group.periodNote ? " " + group.periodNote : "")
  };
}

function place(item, column, row) {
  item.style.gridColumn = String(column);
  item.style.gridRow = String(row);
  chart.append(item);
}

function yearRow(year) {
  return year - firstYear + 2;
}

function render(visibleGroups) {
  chart.replaceChildren();
  chart.style.setProperty("--group-count", visibleGroups.length);
  const columnByGroup = new Map(visibleGroups.map((group, index) => [group.id, index + 2]));
  place(element("div", "history-heading history-corner", "年"), 1, 1);
  for (let year = firstYear; year <= lastYear; year++) {
    const row = yearRow(year);
    place(element("div", "history-year", String(year)), 1, row);
    place(element("div", "history-row" + (year % 2 ? " alternate" : "")), "2 / -1", row);
  }

  const relationTracks = new Map();
  for (const relation of timelineRelations) {
    const from = columnByGroup.get(relation.from);
    const to = columnByGroup.get(relation.to);
    if (!from || !to) continue;
    const track = relationTracks.get(relation.year) ?? 0;
    relationTracks.set(relation.year, track + 1);
    const connector = element("div", "history-connector" + (from > to ? " reverse" : ""));
    connector.setAttribute("aria-hidden", "true");
    connector.style.setProperty("--track", track);
    place(connector, Math.min(from, to) + " / " + Math.max(from, to), yearRow(relation.year));
  }

  futureList.replaceChildren();
  for (const group of visibleGroups) {
    const column = columnByGroup.get(group.id);
    const period = activityPeriod(group);
    const heading = element("div", "history-heading");
    heading.id = group.id;
    heading.append(element("h2", "", group.name), element("p", "history-period", period.label));
    if (group.status) heading.append(element("p", "history-status", group.status));
    if (group.setlist) heading.append(link("公演を探す", "setlists.html#group=" + encodeURIComponent(group.setlist)));
    place(heading, column, 1);

    const bar = element("div", "history-bar" + (period.continues ? " continues" : ""));
    bar.setAttribute("aria-hidden", "true");
    place(bar, column, yearRow(Math.max(period.start, firstYear)) + " / " + (yearRow(Math.min(period.end, lastYear)) + 1));

    const cellByYear = new Map();
    const relationsByYear = new Map();
    for (const relation of timelineRelations) {
      if (relation.to !== group.id) continue;
      if (!relationsByYear.has(relation.year)) relationsByYear.set(relation.year, []);
      relationsByYear.get(relation.year).push(relation);
    }
    for (const event of group.events) {
      const year = eventYear(event);
      if (year > lastYear) {
        const item = element("li");
        item.append(element("strong", "", group.name), eventCard(event, []));
        futureList.append(item);
        continue;
      }
      if (year < firstYear) continue;
      if (!cellByYear.has(year)) {
        const trackCount = relationTracks.get(year) ?? 0;
        const cell = element("div", "history-cell" + (trackCount ? " has-connectors" : ""));
        cell.style.setProperty("--tracks", trackCount);
        place(cell, column, yearRow(year));
        cellByYear.set(year, cell);
      }
      const relations = event[1] === "start" ? relationsByYear.get(year) ?? [] : [];
      cellByYear.get(year).append(eventCard(event, relations));
    }
  }
  future.hidden = futureList.children.length === 0;
  viewport.scrollLeft = 0;
  viewport.scrollTop = 0;
  displayCount.textContent = visibleGroups.length + "グループを表示";
}

const timeline = document.getElementById("timeline");
const comparison = element("details", "history-comparison");
const comparisonSummary = element("summary", "", "表示するグループを選ぶ");
const options = element("fieldset", "history-options");
options.append(element("legend", "history-visually-hidden", "比較するグループ"));
const actions = element("div", "history-actions");
const apply = element("button", "history-primary", "選んだグループを表示");
const reset = element("button", "history-secondary", "全グループを表示");
apply.type = reset.type = "button";
apply.disabled = true;
actions.append(apply, reset);
comparison.append(comparisonSummary, options, actions);

const groupOrder = new Map(timelineOrder.map((id, index) => [id, index]));
const orderedGroups = [...timelineGroups].sort((a, b) =>
  (groupOrder.get(a.id) ?? groupOrder.size) - (groupOrder.get(b.id) ?? groupOrder.size)
);
const checkboxes = new Map();
for (const group of orderedGroups) {
  const label = element("label", "history-option");
  const input = element("input");
  input.type = "checkbox";
  input.value = group.id;
  checkboxes.set(group.id, input);
  label.append(input, element("span", "", group.name));
  options.append(label);
}

const toolbar = element("div", "history-toolbar");
const displayCount = element("p", "history-count");
displayCount.setAttribute("role", "status");
toolbar.append(comparison, displayCount);
const guide = element("p", "history-guide", "横にスクロールしてグループを表示。コメントを開くと、その年の欄に日付と出典が表示されます。");
const legend = element("ul", "history-legend");
for (const [symbol, text] of [["┃", "活動期間"], ["◆", "2026年以降も活動継続"], ["┄▶", "派生・合流"]]) {
  const key = element("span", "history-key", symbol);
  key.setAttribute("aria-hidden", "true");
  const item = element("li");
  item.append(key, document.createTextNode(" " + text));
  legend.append(item);
}
const viewport = element("div", "history-viewport");
viewport.tabIndex = 0;
viewport.setAttribute("role", "region");
viewport.setAttribute("aria-label", "2008年から2026年までのグループ活動年表");
const chart = element("div", "history-chart");
viewport.append(chart);

const future = element("section", "history-future");
const futureList = element("ul", "history-future-list");
future.append(element("h2", "", "2027年以降の予定"), futureList);
const note = element("p", "history-guide", "確認できた主な出来事を掲載しています。活動期間の起点が結成と異なる場合や、終了日が未確認の場合はグループ名の下に補足を表示しています。");
timeline.append(toolbar, guide, legend, viewport, future, note);

const viewportSize = new ResizeObserver(() => {
  chart.style.setProperty("--scrollport-width", viewport.clientWidth + "px");
});
viewportSize.observe(viewport);

function selectedGroups() {
  return orderedGroups.filter(group => checkboxes.get(group.id).checked);
}

options.addEventListener("change", () => {
  apply.disabled = selectedGroups().length === 0;
});
apply.addEventListener("click", () => {
  const selected = selectedGroups();
  if (!selected.length) return;
  render(selected);
  comparison.open = false;
  comparisonSummary.focus();
});
reset.addEventListener("click", () => {
  for (const input of checkboxes.values()) input.checked = false;
  apply.disabled = true;
  render(orderedGroups);
  comparison.open = false;
  comparisonSummary.focus();
});

function revealLinkedGroup() {
  const id = location.hash.slice(1);
  if (!checkboxes.has(id)) return;
  let heading = document.getElementById(id);
  if (!heading) {
    for (const input of checkboxes.values()) input.checked = false;
    apply.disabled = true;
    render(orderedGroups);
    heading = document.getElementById(id);
  }
  const axisWidth = chart.querySelector(".history-corner").offsetWidth;
  viewport.scrollLeft += heading.getBoundingClientRect().left - viewport.getBoundingClientRect().left - axisWidth - viewport.clientLeft;
}

render(orderedGroups);
revealLinkedGroup();
window.addEventListener("hashchange", revealLinkedGroup);
