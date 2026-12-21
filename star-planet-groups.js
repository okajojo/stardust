"use strict";

const profiles = {
  momoclo: ["2008年に「ももいろクローバー」として始動。路上ライブから活動を広げ、2014年に国立競技場で単独公演を開催した。", "https://www.momoclo.net/profile"],
  ebichu: ["2009年に結成。転入・転校という言葉でメンバーの加入や卒業を表す。「仮契約のシンデレラ」でメジャーデビューした。", "https://www.shiritsuebichu.jp/profile/"],
  "team-shachi": ["名古屋を拠点とした、ももクロ・エビ中の妹分。チームしゃちほことして名古屋城で路上デビューし、2018年にTEAM SHACHIへ改名した。", "https://wmg.jp/team-shachi/"],
  "tacoyaki-rainbow": ["2012年に結成された関西のアイドルグループ。関西を舞台とする活動を続け、2016年に「ナナイロダンス」でメジャーデビューした。"],
  tokisen: ["2015年にときめき♡宣伝部として結成。2020年に現在のグループ名へ改名し、「すきっ！」「最上級にかわいいの！」などを発表した。", "https://toki-sen.com/"],
  "batten-girls": ["スターダストの福岡営業所から生まれたグループ。九州の魅力を届ける活動を続けながら、「OiSa」などを発表してきた。", "https://www.stardust.co.jp/talent/starplanet/battengirls/"],
  tohoku: ["2015年に東北で始動。初期の営業所イベントから活動を広げ、地元の東北でもライブやテレビ番組を展開している。", "https://www.stardust.co.jp/talent/starplanet/madeintohoku/"],
  ukka: ["エビ中の妹分ユニット「桜エビ〜ず」として発足。2019年にukkaへ改名し、2022年に『青春小節』でメジャーデビューした。", "https://www.imperialrecords.jp/artist/ukka/profile/"],
  "crown-pop": ["ダンスを得意とするメンバーで結成されたグループ。メンバーの増減を経て活動し、結成9周年の公演をもって解散した。"],
  bolt: ["ロッカジャポニカのメンバー3人と新メンバー2人で2019年に始動。アルバム『POP』でメジャーデビューした。"],
  "three-b-junior": ["スターダスト芸能3部のアイドルグループとして2014年に本格始動。グループの活動と並行して、ロッカジャポニカやはちみつロケットなどのユニットも生まれた。"],
  "rock-a-japonica": ["3B juniorから選抜された5人で始動。「ワールドピース」でメジャーデビューし、活動終了後に一部のメンバーがB.O.L.Tへ移った。"],
  "hachimitsu-rocket": ["3B junior内で結成された7人組。「はちみつロケット ～黄金の七人～」などで2018年にメジャーデビューした。", "https://www.ponycanyon.co.jp/artist/31417700"],
  amefurasshi: ["3B juniorから2018年にアメフラっシとして誕生。2021年にAMEFURASSHIへ表記を変え、ダンスと歌を軸に活動した。"],
  lumiunion: ["福島県浪江町で2019年に初披露。佐々木彩夏がプロデューサー兼メンバーを務め、浪江女子発組合を経てLumiUnion名義でも活動した。", "https://evilamag.com/news/post/774/"],
  "re-ge": ["スターダストとバンダイナムコミュージックライブの「HAJIMARE Project」から生まれた9人組。2026年に「0秒前」をリリースした。", "https://www.stardust.co.jp/talent/starplanet/re-ge/"],
  academy: ["スタープラネットのデビュー前の育成プロジェクト。所属メンバーと活動の詳細は公式プロフィールで確認できる。", "https://starplanet-academy.com/profile/"]
};

const container = document.getElementById("group-profiles");
const byId = new Map(timelineGroups.map(group => [group.id, group]));
const academy = { id: "academy", name: "スタープラネットアイドルアカデミー", status: "育成プロジェクト", events: [] };
byId.set(academy.id, academy);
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
  const joined = group.id === "team-shachi" ? "2011" : first[0].slice(0, 4);
  const ended = group.events.find(([, kind]) => kind === "end");
  return joined + "年〜" + (ended ? ended[0].slice(0, 4) + "年" : "");
}

function renderDirectory() {
  const list = profileNode("nav", "", "destinations profile-directory");
  list.setAttribute("aria-label", "グループ一覧");
  for (const id of [...timelineOrder, academy.id]) {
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
  document.title = group.name + " | スタープラネット グループ紹介";
  document.getElementById("profile-title").textContent = group.name;
  document.getElementById("profile-summary").textContent = summary;

  const content = profileNode("article", "", "group");
  const nav = profileNode("nav", "", "profile-links");
  nav.setAttribute("aria-label", "グループ関連ページ");
  nav.append(profileLink("グループ一覧へ", "star-planet-groups.html"));
  if (group.events.length) {
    nav.append(profileLink("年表", "star-planet-timeline.html#" + group.id));
    nav.append(profileLink("ディスコグラフィ", "discography.html?group=" + group.id));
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
