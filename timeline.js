"use strict";

const categoryLabels = {
  start: "結成・始動",
  event: "重要イベント",
  member: "メンバー変遷",
  end: "解散・活動終了",
  plan: "予定"
};

function element(tag, className, text) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (text) result.textContent = text;
  return result;
}

function link(label, href, className) {
  const result = element("a", className, label);
  result.href = href;
  return result;
}

const timeline = document.getElementById("timeline");
const directory = element("nav", "directory");
directory.setAttribute("aria-label", "グループ目次");
directory.append(element("h2", "", "グループから探す"));
const groups = element("ul", "group-links");
directory.append(groups);
timeline.append(directory);

for (const { id, name, status, setlist, events } of timelineGroups) {
  const directoryItem = document.createElement("li");
  directoryItem.append(link(name, "#" + id));
  groups.append(directoryItem);

  const group = element("section", "group");
  group.id = id;
  group.setAttribute("aria-labelledby", id + "-title");
  const header = element("header", "group-heading");
  const heading = element("h2", "", name);
  heading.id = id + "-title";
  header.append(heading);
  if (status) header.append(element("span", "group-status", status));
  if (setlist) {
    header.append(link("公演を探す ↗", "setlists.html#group=" + encodeURIComponent(setlist), "show-link"));
  }
  group.append(header);

  const list = element("ol", "events");
  for (const [date, category, description, sourceLabel, sourceUrl] of events) {
    const item = element("li", "event " + category);
    item.append(element("span", "event-date", date));
    const content = element("div", "event-content");
    content.append(element("span", "event-kind", categoryLabels[category]));
    content.append(element("p", "", description));
    content.append(link(sourceLabel, sourceUrl, "source"));
    item.append(content);
    list.append(item);
  }
  group.append(list);
  timeline.append(group);
}

timeline.append(element("p", "timeline-note", "確認できた主な出来事を掲載しています。年月のみの項目は、出典で確認できた単位で記載しています。"));
