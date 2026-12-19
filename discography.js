"use strict";

const kindNames = {
  single: "シングル",
  album: "アルバム",
  ep: "EP・ミニアルバム",
  video: "映像作品",
  other: "その他"
};

const form = document.getElementById("release-filters");
const selectGroup = document.getElementById("release-group");
const search = document.getElementById("release-query");
const selectKind = document.getElementById("release-kind");
const selectYear = document.getElementById("release-year");
const selectSort = document.getElementById("release-sort");
const list = document.getElementById("release-list");
const count = document.getElementById("release-count");
const totalRecords = discography.reduce((total, group) => total + group.releases.length, 0);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function sourceLink(label, href) {
  const link = element("a", "", label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

function normalize(text) {
  return text.normalize("NFKC").toLowerCase().replace(/[\p{P}\p{Z}\s]/gu, "");
}

function renderPlayer(title, appleId) {
  const player = element("details", "release-player");
  const url = "https://music.apple.com/us/album/" + appleId;
  player.append(element("summary", "", "ジャケット・試聴（Apple Music）"));
  player.addEventListener("toggle", () => {
    if (!player.open || player.querySelector("iframe")) return;
    const frame = element("iframe");
    frame.src = "https://embed.music.apple.com/us/album/" + appleId;
    frame.title = title + "のApple Musicプレーヤー";
    frame.allow = "autoplay; encrypted-media";
    frame.loading = "lazy";
    const fallback = element("p", "release-meta");
    fallback.append(sourceLink("Apple Musicで開く", url));
    player.append(frame, fallback);
  });
  return player;
}

function renderRelease([date, kind, title, format, source, comment, detail = {}]) {
  const row = element("li", "release-item");
  const dateColumn = element("div", "release-date");
  const dateLabel = element("time", "", date.replaceAll("-", "/"));
  dateLabel.dateTime = date;
  dateColumn.append(dateLabel, element("span", "release-kind " + kind, kindNames[kind]));

  const work = element("div");
  work.append(element("h4", "release-title", title));
  work.append(element("p", "release-meta", [format, detail.catalog].filter(Boolean).join(" · ")));
  if (comment) work.append(element("p", "release-comment", comment));
  const links = element("ul", "release-links");
  const sourceItem = element("li");
  sourceItem.append(sourceLink("作品情報・出典", source));
  links.append(sourceItem);
  work.append(links);

  const sales = element("ul", "release-sales");
  for (const [amount, basis, sourceUrl] of detail.sales ?? []) {
    const metric = element("li");
    metric.append(element("strong", "", amount), element("span", "release-sales-label", basis));
    metric.append(sourceLink("集計の出典", sourceUrl));
    sales.append(metric);
  }
  if (!sales.children.length) sales.append(element("li", "", "販売枚数 未掲載"));
  row.append(dateColumn, work, sales);
  if (detail.apple) row.append(renderPlayer(title, detail.apple));
  return row;
}

function renderGroups() {
  const groupId = selectGroup.value;
  const query = normalize(search.value);
  const kind = selectKind.value;
  const year = selectYear.value;
  const oldest = selectSort.value === "old";
  let visibleCount = 0;
  let visibleGroups = 0;
  const fragment = document.createDocumentFragment();

  for (const group of discography) {
    if (groupId && groupId !== group.id) continue;
    const matches = group.releases.filter(([date, type, title, format, , , detail]) =>
      (!kind || kind === type) &&
      (!year || date.startsWith(year)) &&
      (!query || normalize([title, format, detail?.catalog ?? ""].join(" ")).includes(query))
    );
    if (!matches.length) continue;
    matches.sort((a, b) => oldest ? a[0].localeCompare(b[0]) : b[0].localeCompare(a[0]));
    visibleCount += matches.length;
    visibleGroups++;
    const section = element("section", "release-group " + (group.family ?? "planet"));
    const header = element("header", "release-group-heading");
    header.append(element("h3", "", group.name));
    header.append(element("span", "release-group-info", (group.family ? "EBiDAN" : "スタープラネット") + " · " + matches.length + "件"));
    if (group.source) header.append(sourceLink("作品一覧の出典", group.source));
    const items = element("ol", "release-items");
    for (const release of matches) items.append(renderRelease(release));
    section.append(header, items);
    fragment.append(section);
  }

  if (!visibleCount) fragment.append(element("p", "release-empty", "条件に一致する作品はありません。絞り込みを変えてください。"));
  list.replaceChildren(fragment);
  count.textContent = visibleGroups + "グループ・" + visibleCount + "件 ／ 登録" + totalRecords + "件";
}

for (const [family, label] of [["planet", "スタープラネット"], ["ebidan", "EBiDAN"]]) {
  const optionGroup = element("optgroup");
  optionGroup.label = label;
  for (const group of discography) {
    if ((group.family ?? "planet") !== family) continue;
    const option = element("option", "", group.name);
    option.value = group.id;
    optionGroup.append(option);
  }
  selectGroup.append(optionGroup);
}

const years = new Set(discography.flatMap(group => group.releases.map(release => release[0].slice(0, 4))));
for (const year of [...years].sort().reverse()) {
  const option = element("option", "", year + "年");
  option.value = year;
  selectYear.append(option);
}

const params = new URLSearchParams(location.search);
for (const field of [selectGroup, selectKind, selectYear, selectSort]) {
  const value = params.get(field.name);
  if (value !== null && [...field.options].some(option => option.value === value)) field.value = value;
}
search.value = params.get(search.name) ?? "";

function update() {
  const state = new URLSearchParams();
  for (const field of [selectGroup, search, selectKind, selectYear, selectSort]) {
    if (field.value && !(field === selectSort && field.value === "new")) state.set(field.name, field.value);
  }
  const query = state.toString();
  history.replaceState(null, "", location.pathname + (query ? "?" + query : ""));
  renderGroups();
}

form.addEventListener("input", update);
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("reset", () => setTimeout(update, 0));
renderGroups();
