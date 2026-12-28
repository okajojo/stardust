"use strict";

const { groups, shows } = archiveData;
const groupById = new Map(groups.map(group => [group.id, group]));
const showById = new Map(shows.map(show => [show.id, show]));
const get = id => document.getElementById(id);
const groupInput = get("group-query");
const songInput = get("song-query");
const sortInput = get("sort");
const yearInput = get("year");
const years = [...new Set(shows.map(show => show.date.slice(0, 4)))].sort().reverse();
const directory = get("groups");
const list = get("shows");
let state = {};

function node(tag, className, label) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (label !== undefined) element.textContent = label;
  return element;
}

function normalize(value) {
  return value.normalize("NFKC").toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, kana => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .replace(/[\p{P}\p{Z}\s]/gu, "");
}

function readState() {
  const query = new URLSearchParams(location.hash.slice(1));
  const group = query.get("group") || "";
  const year = query.get("year") || "";
  return {
    group: groupById.has(group) ? group : "",
    name: query.get("name") || "",
    song: query.get("song") || "",
    year: years.includes(year) ? year : "",
    sort: query.get("sort") === "old" ? "old" : "new",
    live: query.get("live") || ""
  };
}

function route(values) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value && !(key === "sort" && value === "new")) params.set(key, value);
  }
  return "#" + params.toString();
}

function change(patch, replace = false) {
  state = { ...state, ...patch };
  history[replace ? "replaceState" : "pushState"](null, "", route(state));
  render();
}

function matchingTracks(show, query) {
  if (!query) return [];
  return show.sections.flatMap(section => section.items).filter(title => normalize(title).includes(query));
}

function listedShows() {
  const name = normalize(state.name);
  const song = normalize(state.song);
  const matches = shows.flatMap(show => {
    const group = groupById.get(show.group);
    if (state.group && state.group !== group.id) return [];
    if (state.year && !show.date.startsWith(state.year)) return [];
    if (name && ![group.name, ...group.aliases, show.title, venueLabel(show), show.date].some(alias => normalize(alias).includes(name))) return [];
    const tracks = matchingTracks(show, song);
    if (song && !tracks.length) return [];
    return [{ show, tracks }];
  });
  return matches.sort((a, b) => {
    const byDate = a.show.date.localeCompare(b.show.date);
    const byTime = (a.show.time || "").localeCompare(b.show.time || "");
    return (state.sort === "old" ? byDate : -byDate) || byTime || a.show.id.localeCompare(b.show.id);
  });
}

function artistLabel(group) {
  return node("span", "artist " + group.color, group.name);
}

function addGroupButton(parent, group) {
  const id = group?.id || "";
  const button = node("button", "group-button");
  button.type = "button";
  button.dataset.group = id;
  const label = node("span", "group-name");
  label.append(group ? artistLabel(group) : node("span", "", "すべてのグループ"));
  if (group?.status === "解散") {
    const mark = node("small", "group-mark", "※");
    mark.setAttribute("aria-label", "解散済み");
    label.append(mark);
  }
  const concerts = group ? shows.filter(show => show.group === id) : shows;
  const unknown = concerts.filter(show => !show.sections.length).length;
  const counts = node("span", "group-counts");
  counts.append(node("small", "", concerts.length + "公演"), node("small", "unknown-count", "未確認 " + unknown + "件"));
  button.append(label, counts);
  button.addEventListener("click", () => change({ group: id, name: "", live: "" }));
  parent.append(button);
}

addGroupButton(directory);
for (const category of new Set(groups.map(group => group.category))) {
  const section = node("section", "group-section");
  section.append(node("h3", "", category));
  for (const group of groups.filter(item => item.category === category)) addGroupButton(section, group);
  directory.append(section);
}
if (groups.some(group => group.status === "解散")) directory.append(node("p", "group-legend", "※解散済み"));
for (const year of years) {
  const option = node("option", "", year + "年");
  option.value = year;
  yearInput.append(option);
}

function venueLabel(show) {
  return show.region ? show.venue + "（" + show.region + "）" : show.venue;
}

function showCard(show, tracks) {
  const group = groupById.get(show.group);
  const card = node("details", "show");
  card.id = "concert-" + show.id;
  card.open = state.live === show.id;
  const summary = node("summary", "show-summary");
  const date = node("time", "show-date");
  date.dateTime = show.date;
  date.append(node("span", "", show.date.slice(0, 4)), node("strong", "", show.date.slice(5).replace("-", ".")));
  const body = node("span", "show-body");
  const header = node("span", "show-top");
  header.append(artistLabel(group));
  if (show.session) header.append(node("span", "pill", show.session));
  const title = node("strong", "show-title", show.title);
  if (show.video) title.append(node("span", "video-badge", "【映像化】"));
  body.append(header, title);
  const meta = node("span", "show-meta");
  meta.append(node("span", "", venueLabel(show)));
  if (!show.sections.length) meta.append(node("span", "pill", "セットリスト未確認"));
  body.append(meta);
  if (tracks.length) body.append(node("span", "match-summary", "該当曲 " + [...new Set(tracks)].join(" ／ ")));
  const indicator = node("span", "show-indicator", "⌄");
  indicator.setAttribute("aria-hidden", "true");
  summary.append(date, body, indicator);
  card.append(summary);
  const buildDetails = () => {
    if (card.open && card.childElementCount === 1) card.append(renderDetail(show));
  };
  buildDetails();
  card.addEventListener("toggle", buildDetails);
  return card;
}

function render() {
  const selected = groupById.get(state.group);
  const matches = listedShows();
  get("list-title").textContent = selected ? selected.name + "のライブ一覧" : "ライブ一覧";
  const countText = matches.length + "公演";
  if (get("result-count").textContent !== countText) get("result-count").textContent = countText;
  if (groupInput.value !== state.name) groupInput.value = state.name;
  if (songInput.value !== state.song) songInput.value = state.song;
  sortInput.value = state.sort;
  yearInput.value = state.year;
  for (const button of directory.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.group === state.group));
  }
  if (!matches.length) {
    const empty = node("div", "empty");
    empty.append(node("strong", "", "該当する公演が見つかりませんでした"), node("p", "", "曲名の一部や、別のグループ名で検索してみてください。"));
    list.replaceChildren(empty);
    return;
  }
  const byYear = new Map();
  for (const match of matches) {
    const year = match.show.date.slice(0, 4);
    if (!byYear.has(year)) byYear.set(year, []);
    byYear.get(year).push(match);
  }
  const yearSections = [];
  for (const [year, concerts] of byYear) {
    const section = node("section", "year-section");
    const heading = node("h3", "year-heading", year + "年");
    heading.append(node("span", "year-count", concerts.length + "公演"));
    const shows = node("div", "year-shows");
    shows.append(...concerts.map(({ show, tracks }) => showCard(show, tracks)));
    section.append(heading, shows);
    yearSections.push(section);
  }
  list.replaceChildren(...yearSections);
}

function renderDetail(show) {
  const detail = node("div", "show-detail");
  const setlist = node("section", "detail-block");
  setlist.append(node("h4", "", "セットリスト"));
  const metadata = [show.session, show.time && show.time + " 開演"].filter(Boolean);
  if (metadata.length) setlist.append(node("p", "detail-note", metadata.join(" ／ ")));
  if (!show.sections.length) setlist.append(node("p", "", "セットリスト未確認"));
  if (show.note) setlist.append(node("p", "detail-note", show.note));
  const query = normalize(state.song);
  let position = 1;
  for (const section of show.sections) {
    setlist.append(node("h5", "", section.label));
    if (section.intro) setlist.append(node("p", "detail-note", section.intro));
    const tracks = node("ol", "tracks");
    tracks.start = position;
    for (const title of section.items) {
      const matched = query && normalize(title).includes(query);
      tracks.append(node("li", matched ? "matched" : "", title));
    }
    position += section.items.length;
    setlist.append(tracks);
  }

  const sources = node("section", "detail-block");
  sources.append(node("h4", "", "出典"));
  if (show.basis) sources.append(node("p", "detail-note", "曲順の確認資料　" + show.basis));
  const sourceList = node("ul", "sources");
  const references = show.video ? [...show.sources, ["DVD／Blu-ray 発売情報", show.video]] : show.sources;
  for (const [label, url] of references) {
    const item = node("li");
    const link = node("a", "", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
    sourceList.append(item);
  }
  sources.append(sourceList);
  const permalink = node("a", "permalink", "この公演へのリンク");
  permalink.href = route({ group: show.group, year: show.date.slice(0, 4), live: show.id });
  detail.append(setlist, sources, permalink);
  return detail;
}

function followLocation() {
  state = readState();
  const show = showById.get(state.live);
  if (show && !listedShows().some(match => match.show.id === show.id)) {
    state = { ...state, group: show.group, year: show.date.slice(0, 4), name: "", song: "" };
  }
  render();
  if (show) get("concert-" + show.id)?.scrollIntoView({ block: "start" });
}

get("search").addEventListener("submit", event => event.preventDefault());
groupInput.addEventListener("input", () => change({ name: groupInput.value, group: "", live: "" }, true));
songInput.addEventListener("input", () => change({ song: songInput.value, live: "" }, true));
sortInput.addEventListener("change", () => change({ sort: sortInput.value }));
yearInput.addEventListener("change", () => change({ year: yearInput.value, live: "" }));
get("reset").addEventListener("click", () => {
  change({ group: "", name: "", song: "", year: "", sort: "new", live: "" });
  groupInput.focus();
});
window.addEventListener("hashchange", followLocation);
followLocation();
