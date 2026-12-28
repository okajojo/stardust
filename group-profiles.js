"use strict";

const container = document.getElementById("group-profiles");
const byId = new Map(timelineGroups.map(group => [group.id, group]));
const extraGroups = profilePage.extraGroups ?? [];
for (const group of extraGroups) byId.set(group.id, group);
const requested = new URLSearchParams(location.search).get("group");

function profileNode(tag, text, className = "") {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function profileLink(label, href, className = "") {
  const element = profileNode("a", label, className);
  element.href = href;
  return element;
}

function activityLabel(group) {
  const first = group.events[0];
  if (!first) return group.status;
  const joined = profilePage.startingYears?.[group.id] ?? first[0].slice(0, 4);
  const ended = group.events.find(([, kind]) => kind === "end");
  const last = group.through ?? ended?.[0].slice(0, 4);
  const note = group.through && group.periodNote ? "（" + group.periodNote + "）" : "";
  return joined + "年〜" + (last ? last + "年" : "") + note;
}

function renderDirectory() {
  const list = profileNode("nav", "", "destinations profile-directory");
  list.setAttribute("aria-label", "グループ一覧");
  for (const id of [...timelineOrder, ...extraGroups.map(group => group.id)]) {
    const group = byId.get(id);
    const card = profileLink("", "?group=" + id, "destination");
    const meta = [activityLabel(group), group.events.length ? group.status : ""].filter(Boolean).join(" · ");
    const arrow = profileNode("span", "↗", "arrow");
    arrow.setAttribute("aria-hidden", "true");
    card.append(profileNode("strong", group.name), profileNode("span", meta), profileNode("span", profiles[id][0]), arrow);
    list.append(card);
  }
  container.append(list);
}

function renderProfile(group) {
  const [summary, official] = profiles[group.id];
  document.title = group.name + " | " + profilePage.title;
  document.getElementById("profile-title").textContent = group.name;
  document.getElementById("profile-summary").textContent = summary;

  const content = profileNode("article", "", "group");
  const nav = profileNode("nav", "", "profile-links");
  nav.setAttribute("aria-label", "グループ関連ページ");
  nav.append(profileLink("グループ一覧へ", profilePage.path));
  if (group.events.length) {
    nav.append(profileLink("年表", profilePage.timelinePath + "#" + group.id));
    nav.append(profileLink("ディスコグラフィー", "discography.html?group=" + group.id));
  }
  if (group.setlist) nav.append(profileLink("セットリスト", "setlists.html#group=" + group.setlist));
  if (official) nav.append(profileLink("公式情報", official));
  content.append(nav);

  if (group.events.length) {
    const [date, , description, sourceLabel, source, lineup, lineupSource] = group.events[0];
    const start = profileNode("section", "", "profile-start");
    const status = [activityLabel(group), group.status].filter(Boolean).join(" · ");
    start.append(profileNode("h2", "結成・始動"), profileNode("p", status, "profile-status"), profileNode("p", date + "　" + description));
    if (lineup) {
      const names = profileNode("p");
      names.append(profileNode("strong", lineup[0] + "："), lineup[1]);
      start.append(names);
    }
    const references = profileNode("p", "", "profile-links");
    references.append(profileLink(sourceLabel, source));
    if (lineupSource) references.append(profileLink(...lineupSource));
    start.append(references);
    content.append(start);

    const milestones = profileNode("section", "", "profile-milestones");
    milestones.append(profileNode("h2", "主な出来事"));
    const events = profileNode("ul", "", "events");
    for (const [when, kind, description, label, href] of group.events.slice(1)) {
      const row = profileNode("li", "", "event");
      const detail = profileNode("div", "", "event-content");
      detail.append(profileNode("p", description), profileLink(label, href, "source"));
      row.append(profileNode("span", kind === "plan" ? when + "（予定）" : when, "event-date"), detail);
      events.append(row);
    }
    milestones.append(events);
    content.append(milestones);
  }
  container.append(content);
}

const group = byId.get(requested);
if (group) renderProfile(group);
else {
  if (requested) container.append(profileNode("p", "指定されたグループが見つかりませんでした。"));
  renderDirectory();
}
