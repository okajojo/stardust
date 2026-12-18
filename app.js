"use strict";

const { groups, shows } = archiveData;
const groupById = new Map(groups.map(group => [group.id, group]));
const showById = new Map(shows.map(show => [show.id, show]));
const get = id => document.getElementById(id);
const browse = get("browse");
const detail = get("detail");
const groupInput = get("group-query");
const songInput = get("song-query");
const sortInput = get("sort");
const directory = get("groups");
const list = get("shows");
let state = {};
let renderedDetail = false;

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
  return {
    group: groupById.has(group) ? group : "",
    name: query.get("name") || "",
    song: query.get("song") || "",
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
    if (name && ![group.name, ...group.aliases].some(alias => normalize(alias).includes(name))) return [];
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
  button.append(group ? artistLabel(group) : node("span", "", "すべてのグループ"));
  if (group?.status) button.append(node("small", "", group.status));
  const count = group ? shows.filter(show => show.group === id).length : shows.length;
  const total = node("small", "total", String(count));
  total.setAttribute("aria-label", count + "公演");
  button.append(total);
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

function showCard(show, tracks) {
  const group = groupById.get(show.group);
  const link = node("a", "show");
  link.href = route({ ...state, live: show.id });
  const date = node("time", "show-date");
  date.dateTime = show.date;
  date.append(node("span", "", show.date.slice(0, 4)), node("strong", "", show.date.slice(5).replace("-", ".")));
  const body = node("span", "show-body");
  const header = node("span", "show-top");
  header.append(artistLabel(group));
  if (show.session) header.append(node("span", "pill", show.session));
  body.append(header, node("strong", "show-title", show.title));
  const meta = node("span", "show-meta");
  meta.append(node("span", "", show.venue + "（" + show.region + "）"));
  if (!show.sections.length) meta.append(node("span", "pill", "セットリスト未確認"));
  body.append(meta);
  if (tracks.length) body.append(node("span", "match-summary", "該当曲 " + [...new Set(tracks)].join(" ／ ")));
  link.append(date, body);
  return link;
}

function renderBrowse() {
  const selected = groupById.get(state.group);
  const matches = listedShows();
  get("list-title").textContent = selected ? selected.name + "のライブ一覧" : "ライブ一覧";
  const countText = matches.length + "公演";
  if (get("result-count").textContent !== countText) get("result-count").textContent = countText;
  if (groupInput.value !== state.name) groupInput.value = state.name;
  if (songInput.value !== state.song) songInput.value = state.song;
  sortInput.value = state.sort;
  for (const button of directory.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.group === state.group));
  }
  if (matches.length) {
    list.replaceChildren(...matches.map(({ show, tracks }) => showCard(show, tracks)));
  } else {
    const empty = node("div", "empty");
    empty.append(node("strong", "", "該当する公演が見つかりませんでした"), node("p", "", "曲名の一部や、別のグループ名で検索してみてください。"));
    list.replaceChildren(empty);
  }
}

function renderDetail(show) {
  const back = node("a", "back-link", "ライブ一覧に戻る");
  back.href = route({ ...state, live: "" });
  detail.replaceChildren(back);
  if (!show) {
    const heading = node("h1", "", "公演が見つかりませんでした");
    heading.tabIndex = -1;
    detail.append(heading);
    return heading;
  }
  const group = groupById.get(show.group);
  const header = node("header", "detail-header");
  const groupLink = node("a", "artist " + group.color, group.name);
  groupLink.href = route({ group: group.id });
  const heading = node("h1", "", show.title);
  heading.tabIndex = -1;
  const date = node("time", "", show.date.replaceAll("-", "."));
  date.dateTime = show.date;
  const venue = node("p");
  venue.append(date, " ／ " + [show.session, show.time, show.venue + "（" + show.region + "）"].filter(Boolean).join(" ／ "));
  header.append(groupLink, heading, venue);
  detail.append(header);

  const setlist = node("section", "detail-block");
  setlist.append(node("h2", "", "セットリスト"));
  if (!show.sections.length) setlist.append(node("p", "", "セットリスト未確認"));
  if (show.note) setlist.append(node("p", "detail-note", show.note));
  const query = normalize(state.song);
  let position = 1;
  for (const section of show.sections) {
    setlist.append(node("h3", "", section.label));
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
  sources.append(node("h2", "", "出典"));
  if (show.basis) sources.append(node("p", "detail-note", "曲順の確認資料　" + show.basis));
  const sourceList = node("ul", "sources");
  for (const [label, url] of show.sources) {
    const item = node("li");
    const link = node("a", "", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
    sourceList.append(item);
  }
  sources.append(sourceList);
  detail.append(setlist, sources);
  return heading;
}

function render() {
  const show = showById.get(state.live);
  const isDetail = Boolean(state.live);
  browse.hidden = isDetail;
  detail.hidden = !isDetail;
  if (isDetail) {
    document.title = (show?.title || "公演が見つかりませんでした") + " | スタダ セトリ検索";
    const heading = renderDetail(show);
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  } else {
    document.title = "スタダ セトリ検索";
    renderBrowse();
    if (renderedDetail) get("list-title").focus();
  }
  renderedDetail = isDetail;
}

get("search").addEventListener("submit", event => event.preventDefault());
groupInput.addEventListener("input", () => change({ name: groupInput.value, group: "" }, true));
songInput.addEventListener("input", () => change({ song: songInput.value }, true));
sortInput.addEventListener("change", () => change({ sort: sortInput.value }));
get("reset").addEventListener("click", () => {
  change({ group: "", name: "", song: "", sort: "new", live: "" });
  groupInput.focus();
});
window.addEventListener("hashchange", () => {
  state = readState();
  render();
});
state = readState();
render();
