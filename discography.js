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
const params = new URLSearchParams(location.search);
const songView = params.get("view") === "songs";
const workLink = document.getElementById("catalog-works");
const songLink = document.getElementById("catalog-songs");
let versionQuery = songView && params.get("versions") === "1";
let selectedRelease = songView ? null : params.get("release");
// Keep links to releases shared before the date and edition corrections working.
if (params.get("group") === "bullettrain" && selectedRelease?.startsWith("2024-08-29|")) {
  const corrected = selectedRelease.replace("2024-08-29|", "2024-08-28|");
  if (discographyDetails.bullettrain[corrected] && !discographyDetails.bullettrain[selectedRelease]) {
    selectedRelease = corrected;
  }
}
if (params.get("group") === "ebichu") {
  const correctedDates = {
    "2014-01-01|ハイタテキ!チュー常盤": "2014-11-05|ハイタテキ!チュー常盤",
    "2017-01-01|エビクラシー ( Less Vocal )": "2021-09-29|エビクラシー ( Less Vocal )"
  };
  selectedRelease = correctedDates[selectedRelease] ?? selectedRelease;
}
if (params.get("group") === "dish" && selectedRelease === "2021-11-17|沈丁花 -Special Edition-") {
  selectedRelease = "2021-11-13|沈丁花 -Special Edition-";
}
if (params.get("group") === "ebichu" && selectedRelease === "2021-12-22|エビ中 秋声と螻蛄と音楽の輝き 題して「ちゅうおん」2021(Live)") {
  selectedRelease = "2022-08-31|エビ中 秋声と螻蛄と音楽の輝き 題して「ちゅうおん」2021(Live)";
}
if (params.get("group") === "tokisen" && selectedRelease === "2022-06-22|超ときめき♡宣伝部のどきどきクリスマスパーティー2021 in TOKYO(Live at Nakano Sunplaza 2021/12/26)") {
  selectedRelease = "2022-12-17|超ときめき♡宣伝部のどきどきクリスマスパーティー2021 in TOKYO(Live at Nakano Sunplaza 2021/12/26)";
}
if (params.get("group") === "ukka" && selectedRelease === "2018-03-21|sakuraebis") {
  selectedRelease = "2018-11-14|sakuraebis";
}
if (params.get("group") === "prizmax" && selectedRelease === "2014-03-12|take me (FTW盤)") {
  selectedRelease = "2014-09-10|take me (FTW盤)";
}
if (params.get("group") === "prizmax" && selectedRelease === "2014-12-10|FANTASISTA") {
  selectedRelease = "2016-04-27|FANTASISTA";
}
if (params.get("group") === "prizmax" && selectedRelease === "2014-09-10|REBORN(黒盤)") {
  selectedRelease = "2016-04-27|REBORN(黒盤)";
}
if (params.get("group") === "milk" && selectedRelease === "2026-02-18|爆裂愛してる／好きすぎて滅！") {
  selectedRelease = "2026-02-18|爆裂愛してる / 好きすぎて滅！【初回限定盤A】";
}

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
  return text.normalize("NFKC").replace(/ー(?=ZZ ver)/gi, "-").toLowerCase().replace(/dj\s*domintor/g, "dj dominator").replace(/é/g, "e").replace(/birth[ 　]*[0ø][ 　]*birth/g, "birthøbirth").replace(/[\p{P}\p{Z}〜~♡♥☆★\s]/gu, "");
}

function releaseKey([date, , title]) {
  return date + "|" + title;
}

function versionLabelKey(name) {
  return name.normalize("NFKC").replace(/〜/g, "~").replace(/\s+/g, " ").trim();
}

function searchKey(value) {
  return normalize(value).replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 96));
}

function creditFor(group, title) {
  if (group === "momoclo" && title === "ももクロの令和ニッポン万歳！") title = "ももクロの令和ニッポン万歳!";
  if (group === "momoclo" && title === "ももクロのニッポン万歳!") title = "ももクロのニッポン万歳！";
  if (group === "momoclo" && versionLabelKey(title) === "Z伝説 ~終わりなき革命~") title = "Z伝説 ～終わりなき革命～";
  if (group === "momoclo" && versionLabelKey(title) === "Z伝説 ~ファンファーレは止まらない~") title = "Z伝説 ～ファンファーレは止まらない～";
  const credits = discographyCredits.get(group);
  const direct = credits?.get(title);
  if (direct || !credits) return direct;
  // Only show the underlying song's writers for performances and edits.
  // Translations, medleys and instrumentals need their own credits.
  if (!/(?:\blive\b|remix|TV[ -]?size|short ver|THE FIRST TAKE|ライブ)/i.test(title) ||
      /english|korean|chinese|thai|日本語|中国語|英語|韓国語|medley|メドレー|instrumental|off vocal|カラオケ/i.test(title)) return;
  const base = recordingTitle(group, songTitle(group, title));
  const original = credits.get(base);
  if (!original || base === title) return;
  const [[lyrics, music], source, writers] = original;
  if (lyrics && music) return [[lyrics, music, ""], writers || source, null, base];
}

function appendCredits(container, credit) {
  const line = element("div", "track-credits");
  if (!credit) {
    line.textContent = "作詞・作曲・編曲 未確認";
  } else {
    const [names, source, writerSource, originalTitle] = credit;
    if (originalTitle) line.append(element("span", "", "原曲「" + originalTitle + "」"));
    const parts = ["作詞", "作曲", "編曲"];
    for (const [i, part] of parts.entries()) line.append(element("span", "", part + " " + (names[i] || "未確認")));
    line.append(sourceLink(originalTitle ? "原曲の出典" : writerSource ? "編曲の出典" : "クレジット出典", source));
    if (writerSource) line.append(sourceLink("作詞・作曲の出典", writerSource));
  }
  container.append(line);
}

function renderPlayer(title, provider, albumId, edition = "") {
  const player = element("details", "release-player");
  const spotify = provider === "Spotify";
  const url = (spotify ? "https://open.spotify.com/album/" : "https://music.apple.com/us/album/") + albumId;
  const embedUrl = (spotify ? "https://open.spotify.com/embed/album/" : "https://embed.music.apple.com/us/album/") + albumId;
  player.append(element("summary", "", "ジャケット・試聴（" + [provider, edition].filter(Boolean).join("・") + "）"));
  player.addEventListener("toggle", () => {
    if (!player.open || player.querySelector("iframe")) return;
    const frame = element("iframe");
    frame.src = embedUrl;
    frame.title = title + "の" + provider + "プレーヤー";
    frame.allow = "autoplay; encrypted-media";
    frame.loading = "lazy";
    const fallback = element("p", "release-meta");
    fallback.append(sourceLink(provider + "で開く", url));
    player.append(frame, fallback);
  });
  return player;
}

function renderTracks(group, sections, video, source, appleSongs) {
  const panel = element("details", "release-tracks");
  panel.append(element("summary", "", video ? "収録内容・曲順" : "収録曲"));
  for (const [label, tracks, start] of sections) {
    panel.append(element("h5", "", label));
    const trackList = element("ol");
    if (start) trackList.start = start;
    for (const track of tracks) {
      const item = element("li", "", track);
      if (selectedRelease && params.get("track") === track) item.classList.add("selected-track");
      if (!video) appendCredits(item, creditFor(group, track));
      if (appleSongs?.[track]) {
        const [id, date, artist] = appleSongs[track];
        const meta = element("div", "release-meta");
        const label = "Apple Music表示日 " + date + (artist ? " ／ " + artist : "");
        meta.append(sourceLink(label, "https://music.apple.com/jp/song/" + id));
        item.append(meta);
      }
      trackList.append(item);
    }
    panel.append(trackList);
  }
  panel.append(sourceLink("収録内容の出典", source));
  return panel;
}

function renderPerformances(performances) {
  const dates = element("ul", "release-performances");
  for (const [date, venue, source, group, live] of performances) {
    const item = element("li");
    item.append(element("strong", "", date + "｜" + venue));
    if (live) {
      const link = element("a", "", "セットリスト");
      link.href = "setlists.html#group=" + group + "&live=" + live;
      item.append(link);
    }
    item.append(sourceLink("公演情報の出典", source));
    dates.append(item);
  }
  return dates;
}

function releaseExtra(group, release) {
  return discographyDetails[group]?.[releaseKey(release)] ?? {};
}

function renderRelease(group, release) {
  const [date, kind, title, format, source, comment, detail = {}] = release;
  const extra = releaseExtra(group, release);
  const row = element("li", "release-item");
  const dateColumn = element("div", "release-date");
  const dateLabel = element("time", "", date.replaceAll("-", "/"));
  dateLabel.dateTime = date;
  dateColumn.append(dateLabel, element("span", "release-kind " + kind, kindNames[kind]));

  const work = element("div");
  work.append(element("h4", "release-title", title));
  work.append(element("p", "release-meta", [format, detail.catalog].filter(Boolean).join(" · ")));
  if (comment) work.append(element("p", "release-comment", comment));
  if (extra.performances) work.append(renderPerformances(extra.performances));
  const links = element("ul", "release-links");
  const sourceItem = element("li");
  sourceItem.append(sourceLink("作品情報・出典", source));
  links.append(sourceItem);
  if (extra.jacket) {
    const jacket = element("li");
    jacket.append(sourceLink("ジャケット・商品情報", extra.jacket));
    links.append(jacket);
  }
  for (const [label, url] of extra.references ?? []) {
    const reference = element("li");
    reference.append(sourceLink(label, url));
    links.append(reference);
  }
  work.append(links);
  if (extra.tracks?.length) {
    const tracks = renderTracks(group, extra.tracks, kind === "video", extra.trackSource || source, extra.appleSongs);
    tracks.open = selectedRelease === releaseKey(release);
    work.append(tracks);
  } else if (kind !== "other") work.append(element("p", "release-meta", "収録曲 未掲載"));

  const sales = element("ul", "release-sales");
  for (const [amount, basis, sourceUrl] of detail.sales ?? []) {
    const metric = element("li");
    metric.append(element("strong", "", amount), element("span", "release-sales-label", basis));
    metric.append(sourceLink("集計の出典", sourceUrl));
    sales.append(metric);
  }
  if (!sales.children.length) sales.append(element("li", "", "販売枚数 未掲載"));
  row.append(dateColumn, work, sales);
  if (detail.apple) row.append(renderPlayer(title, "Apple Music", detail.apple));
  if (extra.spotify) row.append(renderPlayer(title, "Spotify", ...extra.spotify));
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
    const matches = group.releases.filter(release => {
      const [date, type, title, format, , , detail] = release;
      const extra = releaseExtra(group.id, release);
      const tracks = extra.tracks?.flatMap(([, titles]) => titles) ?? [];
      const creators = type === "video" ? [] : tracks.flatMap(track => creditFor(group.id, track)?.[0] ?? []);
      return (!selectedRelease || selectedRelease === releaseKey(release)) &&
        (!kind || kind === type || (kind === "video" && extra.performances && /Blu-ray|DVD/.test(format))) &&
        (!year || date.startsWith(year)) &&
        (!query || [title, format, title + format, detail?.catalog ?? "", ...tracks, ...Object.values(extra.trackAliases ?? {}), ...creators].some(value => normalize(value ?? "").includes(query)));
    });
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
    for (const release of matches) items.append(renderRelease(group.id, release));
    section.append(header, items);
    fragment.append(section);
  }

  if (!visibleCount) fragment.append(element("p", "release-empty", "条件に一致する作品はありません。絞り込みを変えてください。"));
  list.replaceChildren(fragment);
  count.textContent = visibleGroups + "グループ・" + visibleCount + "件 ／ 登録" + totalRecords + "件";
}

function versionBase(title) {
  if (/^Yes! 東京(?: |$)/.test(title)) return "Yes! 東京";
  if (/^サンタさん -(?:Bloody Christmas|DJ Taku)/.test(title)) return "サンタさん";
  if (/^乙女受験戦争\s*The LASTTRA/i.test(title)) return "乙女受験戦争";
  if (/^月色Chainon[（ ]/.test(title)) return "月色Chainon";
  return title
    .replace(/\s+[-–][^-–]*(?:Remix|TV size|Live ver\.)[-–]$/i, "")
    .replace(/\s*[\[(（](?:[^()[\]（）]*(?:\blive\b|remix|new mix|album mix|album version)\.?[^()[\]（）]*)[\])）]$/i, "")
    .replace(/\s*[(（](?:live at |「ももいろクローバーZ |「ももクリ|「MomocloMania).*$/i, "")
    .replace(/\s*[(（](?:[^()（）]*(?:ver\.?|remix|remixed by .+)|Emperor Style|TV[- ]SIZE|GAME VERSION|GAB edition|Deep Winter MIX)[)）]$/i, "")
    .replace(/\s*[-ｰ][^-()（）]*?ver\.?\s*-?$/i, "")
    .replace(/\s+(?:Movie ver\.|Another War)$/i, "")
    .trim();
}

function songTitle(group, title) {
  if (group !== "momoclo") return title;
  return title.replace(/^「(.+)」$/, "$1")
    .replace(/(?:／| *\/ *)(?:早見あかり|高城れに|百田夏菜子|玉井詩織|佐々木彩夏|有安杏果|ももたまい|事務所に推され隊|ももいろクローバー).*/, "")
    .replace(/[(（](ピンクゾラ|ラプソディ)[)）]/g, "")
    .replace("BIRTH 0 BIRTH", "BIRTH Ø BIRTH")
    .replace("D´の純情", "D'の純情")
    .replace(/\s*[-ｰー](ZZ?)\s*ver\.-/gi, " -$1 ver.-");
}

function catalogTitle(title) {
  let base = title.replace(/[［］]/g, mark => mark === "［" ? "[" : "]")
    .replace(/\s+([)）\]])/g, "$1")
    .replace(/(ver\.[)）\]])\s*(?:\[with Here\]|\(ロッカジャポニカ\))$/i, "$1")
    .replace(/\s*<New Version>$/i, "")
    .replace(/\s*[-–][^-–]*remix[^-–]*[-–]$/i, "")
    .replace(/\s+(?:PARKGOLF REMIX|ReMix by pepensow)$/i, "")
    .replace(/-木もれ陽の中の春風ver\.-\(ワンマンライブ.*$/, "");
  while (base) {
    const next = versionBase(base)
      .replace(/\s*\*bonus track$/i, "")
      .replace(/\s*[\[（(][^()\]）]*(?:ver\.?|version|remix|ライブ音源|再録)[\]）)]$/i, "")
      .replace(/\s*[～〜~][^～〜~]*ver\.?[～〜~]$/i, "")
      .replace(/\s*(?:20\d\d| English| Korean| Japanese| ENCORE)\s*ver\.?$/i, "")
      .trim();
    if (!next || next === base) break;
    base = next;
  }
  return base;
}

// Recording labels are scoped to the catalogs where they occur.
const recordingLabels = {
  momoclo: /(?: 2021| feat\. 新発田はるいち合唱団| for ももいろクローバーZ|（客演…林家木久扇）)$/,
  ebichu: /(?: \(SOUND OF EBICHU 2026-Band Edition-\)|\s*\(Prod\..*?\)| -(?:FAMIEN )?20\d\d-|〜MC(?: 自己紹介)?|\(TV size a capella\)|\(Demo\)|\(\d\w+ sg c|\/廣田あいか| \(Live\) \[feat\. SUSHIBOYS\]|\s*\(?feat\.\s*(?:ももいろクローバーZ|Momoiro Clover Z|東雲めぐ|Megu Shinonome|SUSHIBOYS(?: & YASUSHI BOY)?)\)?)$/i,
  "team-shachi": /(?: with ヒダカトオル| \(しゃちサマ2016 at 日本武道館\)| 〜part [12]〜)$/,
  "tacoyaki-rainbow": /(?: \(2016 Remaster\)|\(CLUB RAINBOW Mix\)|\s*-KiWi - MAD MAGICAL mix-)$/,
  "three-b-junior": /\((?:ロッカジャポニカ|リーフシトロン|マジェスティックセブン|はちみつロケット|奥澤村)\)$/,
  tokisen: /(?:　（.*）|feat\. コレサワ|（辻野かなみ from ときめき♡宣伝部）)$/,
  "batten-girls": /(?:　ソロバージョン|feat\.Daoko)$/,
  bolt: /(?: \[ENCORE\]| from .*@\S.*\(\d{4}\.\d+\.\d+\))$/,
  bullettrain: /(?:\s*\(?feat\.\s*(?:8号車|マーティー?・フリードマン)\)?| \(Re-mix\)|\(TVsize\)|\(ビリビリ\))$/,
  milk: /(?: \((?:佐野勇斗&吉田仁人|塩﨑太智|曽野舜太&山中柔太朗)\)|\/S\.O\.S！〜sound of smile〜)$/,
  sakurashimeji: /(?:\(ワンマンライブ2019.*\)|\(テレ東水ドラ25.*\)|\s*[（(]feat\.ひらめ[）)])$/,
  "super-dragon": /(?: \(Sped Up\)| w\/ Anatomy Rabbit| \[feat\. Anatomy Rabbit\]| \[(?:サンダー|ファイヤー)ドラゴン\]| \/ feat\. UDANJI ICHIKAWA)$/,
  "one-n-only": /(?:（PR-BR ver\.| \(ONE N' ONLY feat\. (?:K|JUNE)\)| \/ (?:EBiSSH|SBC))$/,
  dish: / \(in 2022\)$/,
  prizmax: /(?: \[ティムアンドウィンピアノバラードヴァージョン\]| ~ 眩い未来へ ~ \(feat\. PrizmaX\))$/,
};

const songSpellings = {
  dish: {
    "横浜VIBRATION": "東京VIBRATION",
    "No.1 -アニメサイズ-": "No.1",
    "Starting Over -アニメサイズ-": "Starting Over",
    "勝手にMY SOUL アニメサイズ": "勝手にMY SOUL",
    "僕たちがやりました -drama size-": "僕たちがやりました",
    "SING-A-LONG feat.アイナ・ジ・エンド（BiSH）": "SING-A-LONG (feat. Aina The End)",
    "かっとび！バリバリ－ゼント": "かっとび!バリバリーゼント",
    "万年皿組 ～皿組に夏がキタ～": "万年皿組 〜皿組に夏がキタ〜"
  },
  lumiunion: {"桜梅桃李夢物語・弐": "桜梅桃李夢物語"},
  bullettrain: {"ขอเสียงหน่อย (＊読み: コーシエンノイ)": "コーシエンノイ"},
  ebichu: {
    "まだX2売れたいエモーション!": "売れたいエモーション!",
    "トーキョーズ・ウェイ!-TV Size-": "トーキョーズ・ウェイ！",
    "私立恵比寿中学の日常(Epilogue)：蛍の光": "蛍の光",
    "BLUE DIZINESS": "BLUE DIZZINESS"},
  tohoku: {"気楽にいこうよ": "気楽に行こうよ"},
  "re-ge": {"青春はじめませんか?": "青春始めませんか？"},
  ukka: {"We are...（reprise）": "We are...", "We are... (reprise)": "We are..."},
  genjibu: {"原因は自分にある。【別解】": "原因は自分にある。"},
  bolt: {"SLEEPY BUSTERS MEGAMAX": "SLEEPY BUSTERS"},
  "magic-boyz": {"MOTE☆MAGiC 2017": "MOTE☆MAGiC", "ドンマイ〜The Shock Doctorine Mix〜": "ドンマイ ~ The Shock Doctrine Mix ~"},
  momoclo: {
    "ももクロの令和ニッポン万歳!": "ももクロのニッポン万歳！",
    "ももクロの令和ニッポン万歳！": "ももクロのニッポン万歳！",
    "SAMURAI SON": "夢の浮世に咲いてみな",
    "Z伝説 〜ファンファーレは止まらない〜": "Z伝説 〜終わりなき革命〜",
    "Z伝説 ～ファンファーレは止まらない～": "Z伝説 〜終わりなき革命〜",
    "Pledge of “Z”": "『Z』の誓い",
    "あの素晴らしい愛をもう一度 (w.南こうせつ)": "あの素晴しい愛をもう一度",
    "笑―笑 〜シャオイーシャオ！〜": "笑一笑 ～シャオイーシャオ！～", "津軽半島竜飛崎": "津軽半島龍飛崎"},
  tokisen: {"超ときめき♡宣伝部のVICTORY STORY": "ときめき♡宣伝部のVICTORY STORY", "SUKI!": "すきっ！", "トウメイ恋心(ハート)": "トウメイ恋心♡", "トウメイ恋心（ハート）": "トウメイ恋心♡"},
  milk: {"Good Morning Mr.Misstake": "Good Morning Mr.Mistake", "「好きだ！」っていえない": "「好きだ!」って言えない"},
  "one-n-only": {"YOUNG BLOODM": "YOUNG BLOOD", "Everythig`s Changing": "Everything's Changing"},
};

function recordingTitle(group, title) {
  // The releases use the same generic label for two show openings.
  if (group === "bolt" && title.startsWith("INTRO from ")) {
    if (title.includes("Voyage")) return "INTRO（Voyage 2021）";
    if (title.includes("「POP」")) return "INTRO（POP 2020）";
  }
  // The NIGHT recording credits a different composer from the 2012 recording.
  if (group === "ebichu" && title === "ebiture(FAMIEN'18 NIGHT ver.)(Live)") {
    return "ebiture（FAMIEN'18 NIGHT ver.）";
  }
  let name = title.replace(/^＜Bonus Track＞/, "").replace(/ - From THE FIRST TAKE(?: \(with 石崎ひゅーい\))?$/, "");
  if (group === "ebichu" && name.startsWith("仮契約のシンデレラ - ")) return "仮契約のシンデレラ";
  if (group === "one-n-only" && name.startsWith("CIRCLE M13")) return "CIRCLE";
  if (group === "tokisen") name = name.replace(/^(最上級にかわいいの[!！])\s*\(feat\. コレサワ\)$/, "最上級にかわいいの！");
  if (group === "prizmax") name = name.replace(/^Find The Way～卒業～$/, "Find The Way").replace(/^yours~For an eternal time~$/, "yours");
  const label = recordingLabels[group];
  if (label) name = name.replace(label, "").trim();
  let base = catalogTitle(name);
  if (label) base = catalogTitle(base.replace(label, "").trim());
  if (group === "bullettrain") base = base.replace(/^Re-(?=TRAIN$|Superstar$|Booster$|ライオンライフ$)/, "");
  const spellings = songSpellings[group];
  return spellings && Object.hasOwn(spellings, base) ? spellings[base] : base;
}

// Work references from the score publisher, independent of release catalog numbers.
const scoreReferences = new Map([
  ["momoclo|行くぜっ！怪盗少女", ["168-1660-9", "https://winds-score.com/products/wsl-17-017"]],
  ["dish|猫", ["230-2142-0", "https://winds-score.com/products/emg3-0268"]]
]);

// Continuous full-show tracks remain on the release pages.
const fullShowTitles = new Set([
  "BULLET TRAIN ARENA TOUR 2022「新世界-NEW WORLD-」",
  "BULLET TRAIN 10th Anniversary Super Special Live「DANCE DANCE DANCE」",
  "BULLET TRAIN 8th Anniversary Special 超フェス 2020",
  "BULLET TRAIN ARENA TOUR 2019-2020「Revolucion viva ~Shine Bright New Year~」",
  "BULLET TRAIN ARENA TOUR 2019-2020「Revolucion viva~Pastel Shades Christmas~」",
  "BULLET TRAIN SPRING/SUMMER TOUR 2019「EUPHORIA ~Breakthrough, The Six Brave Stars~」",
  "GOLDEN EPOCH AT SAITAMA SUPER ARENA",
  "Sweetest Battlefield at Musashino Forest Sport Plaza DAY2"
]);

function songCatalog(group) {
  const songs = new Map();
  for (const release of group.releases) {
    const [, kind] = release;
    const extra = releaseExtra(group.id, release);
    if (!extra.tracks || kind === "video") continue;
    for (const [, tracks] of extra.tracks) {
      for (const track of tracks) {
        const title = songTitle(group.id, track);
        const normalizedTitle = title.normalize("NFKC").replace(/ー(?=ZZ ver)/gi, "-").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
        if ((extra.performances || group.id === "momoclo") && /^(?:(?:ももクリ2023|QOS) )?(?:OPENING|ENCORE)$/i.test(normalizedTitle)) continue;
        if (/^(?:overture\b|interlude\b|Downtown Momoclo Band紹介|TEAM SHACHI RADIO\b)|\b(?:instrumental|off\s*vo[cv]al|less\s*vocal)\b|[(\[]\s*(?:inst\b|karaoke\b|カラオケ)|オリジナルカラオケ|ダイジェストトラック/i.test(normalizedTitle)) continue;
        if (group.id === "team-shachi" && (track.includes("カミングフレーバー Only") || track === "JUMP MAN Making Movie")) continue;
        if (group.id === "momoclo" && /^(?:私たちになりたくて \/ 石田|“らしく”いきましょ \/ ANZA|永遠だけが二人を架ける／野島)/.test(track)) continue;
        if (/^(?:Message from |.*\(intsrumental\)$)/i.test(track) || (group.id === "batten-girls" && /inst$/i.test(track))) continue;
        const base = recordingTitle(group.id, title);
        if (group.id === "bullettrain" && fullShowTitles.has(base)) continue;
        const key = normalize(base) || base;
        if (!songs.has(key)) songs.set(key, {title: base, variants: new Map(), aliases: new Set(), releases: new Set()});
        const song = songs.get(key);
        if (!song.variants.has(track)) song.variants.set(track, new Set());
        song.variants.get(track).add(release);
        const score = scoreReferences.get(group.id + "|" + song.title);
        if (score) song.aliases.add(score[0]);
        if (group.id === "bullettrain" && base === "같이 가자") {
          song.aliases.add("カチ カジャ");
        }
        if (group.id === "bullettrain" && base === "荣光") song.aliases.add("栄光");
        song.aliases.add(title);
        song.aliases.add(track);
        if (extra.trackAliases?.[track]) song.aliases.add(extra.trackAliases[track]);
        song.releases.add(release);
      }
    }
  }
  return [...songs.values()].map(song => ({
    title: song.title, variants: song.variants,
    aliases: [...song.aliases],
    releases: [...song.releases].sort((a, b) => a[0].localeCompare(b[0]))
  }));
}

const songsByGroup = songView ? new Map(discography.map(group => [group.id, songCatalog(group)])) : null;

function catalogHref(view, fields = {}) {
  const state = new URLSearchParams();
  if (view === "songs") state.set("view", view);
  for (const [key, value] of Object.entries(fields)) {
    if (value) state.set(key, value);
  }
  const query = state.toString();
  return location.pathname + (query ? "?" + query : "");
}

const shukutenInstrumentals = new Map([
  [
    "Opening Ceremony -阿-",
    "https://barks.jp/news/942697/"
  ],
  [
    "Intermission -闍-",
    "https://news.kingrecords.co.jp/2022/04/1987/"
  ],
  [
    "Closing Session -梨-",
    "https://news.kingrecords.co.jp/2022/04/2101/"
  ]
]);

const recordingNotes = new Map([
  ["momoclo|ももクロのニッポン万歳！", ["「ももクロの令和ニッポン万歳！」は令和版です。", "https://news.1242.com/article/179115"]],
  ["dish|東京VIBRATION", ["「横浜VIBRATION」はtvk用に録り直した横浜版です。", "https://www.tvk-yokohama.com/company/release/170324_2.pdf"]],
  ["ebichu|売れたいエモーション!", ["「まだX2売れたいエモーション！」は2022年に再録したバージョンです。", "https://www.billboard-japan.com/d_news/detail/118066/2"]]
]);

function renderSongs() {
  const query = normalize(search.value);
  const terms = search.value.split(/\s+/).map(searchKey).filter(Boolean);
  const oldest = selectSort.value === "old";
  const fragment = document.createDocumentFragment();
  let visibleCount = 0;
  let visibleGroups = 0;
  for (const group of discography) {
    if (selectGroup.value && selectGroup.value !== group.id) continue;
    const catalog = songsByGroup.get(group.id);
    // Prefer a version name over incidental matches in album titles (DAY vs DAY1).
    const matchesName = name => {
      const key = searchKey(name);
      return terms.every(term => key.includes(term));
    };
    const namedVersion = terms.length > 1 && catalog.some(song => song.aliases.some(matchesName));
    const matches = catalog.filter(({title, aliases, releases, variants}) => {
      if (versionQuery) return normalize(title) === normalize(recordingTitle(group.id, search.value)) || aliases.some(alias => normalize(alias) === query);
      if (namedVersion) return matchesName(title) || aliases.some(matchesName);
      const names = [title, ...variants.keys()].flatMap(name => creditFor(group.id, name)?.[0] ?? []);
      if (!terms.length) return true;
      const fields = [title, ...aliases, ...names, ...releases.flatMap(r => [r[2], r[2] + r[3], r[6]?.catalog])].map(v => searchKey(v ?? ""));
      return fields.some(value => value.includes(searchKey(query))) ||
        terms.every(term => fields.some(value => value.includes(term)));
    });
    if (!matches.length) continue;
    const exact = song => query && [song.title, ...song.aliases].some(name => normalize(name) === query);
    matches.sort((a, b) => Number(exact(b)) - Number(exact(a)) ||
      (oldest ? 1 : -1) * a.releases[0][0].localeCompare(b.releases[0][0]));
    visibleGroups++;
    visibleCount += matches.length;
    const section = element("section", "release-group " + (group.family ?? "planet"));
    const header = element("header", "release-group-heading");
    header.append(element("h3", "", group.name), element("span", "release-group-info", matches.length + "曲"));
    const items = element("ul", "song-items");
    for (const {title, releases, variants} of matches) {
      const row = element("li", "song-item");
      const date = releases[0][0];
      const time = element("time", "release-date", date.replaceAll("-", "/"));
      time.dateTime = date;
      const song = element("div");
      song.append(element("h4", "release-title", title));
      if (releases.filter(release => release[0] === date)
          .every(release => releaseExtra(group.id, release).unconfirmedStreamDate)) {
        song.append(element("p", "release-meta", "ストア掲載日（初回配信日は未確定）"));
      }
      if (group.id === "prizmax" && variants.has("CRYSTAL CHILDREN (合唱ver.)")) {
        song.append(element("p", "release-meta", "合唱版はYouTube・AWAの配信名義。PrizmaXの歌唱参加は未確認。"));
      }
      const note = recordingNotes.get(group.id + "|" + title);
      if (note) {
        const info = element("p", "release-meta", note[0] + " ");
        info.append(sourceLink("バージョンの解説", note[1]));
        song.append(info);
      }
      const firstVariant = variants.keys().next().value;
      const mainCredit = creditFor(group.id, title);
      if (!mainCredit && firstVariant !== title && creditFor(group.id, firstVariant)) {
        song.append(element("p", "release-meta", "クレジット対象： " + firstVariant));
      }
      appendCredits(song, mainCredit ?? creditFor(group.id, firstVariant));
      if (group.id === "momoclo" && title === "夢の浮世に咲いてみな") {
        const note = element("p", "release-meta", "「SAMURAI SON」はKISSが英語で歌い、ももいろクローバーZがコーラスで参加したバージョンです。");
        note.append(sourceLink("制作インタビュー", "https://barks.jp/?p=737794"));
        song.append(note);
      }
      if (group.id === "team-shachi" && title === "Orcinus orca") {
        song.append(sourceLink("インスト曲の紹介（ワーナーミュージック）", "https://wmg.jp/team-shachi/news/85702"));
      }
      if (group.id === "momoclo" && shukutenInstrumentals.has(title)) {
        song.append(sourceLink("インスト曲の紹介", shukutenInstrumentals.get(title)));
      }
      if (group.id === "momoclo" && title === "Z伝説 〜終わりなき革命〜") {
        song.append(element("p", "release-meta", "「ファンファーレは止まらない」は2018年に歌詞と編曲を変えて再録したバージョンです。"));
      }
      if (group.id === "momoclo" && title === "『Z』の誓い") {
        song.append(element("p", "release-meta", "日本語版の作詞は森雪之丞、英語版「Pledge of “Z”」の英語詞はEMI K. Lynnが担当。"));
      }
      const score = scoreReferences.get(group.id + "|" + title);
      if (score) song.append(sourceLink("JASRAC作品コード " + score[0] + "（楽譜出版元）", score[1]));
      if (group.id === "ukka" && title === "We are...") {
        const note = element("p", "release-meta", "通常版とrepriseは別登録です。作詞は両版ともインペリアルレコード提供の音源別クレジットに従いました。");
        note.append(sourceLink("Qobuz", "https://www.qobuz.com/us-en/album/ukka/nkq0uu7ie8wh6"), "ではタケダナオキも作詞者に含めています。");
        song.append(note);
      }
      if (group.id === "ebichu" && title === "ebiture") {
        song.append(sourceLink("絶盤ベスト版の配信クレジット", "https://www.youtube.com/watch?v=SIA_S-8jylc"));
        song.append(element("p", "release-meta", "絶盤ベスト版とFAMIEN’18 DAY版は、いずれも前山田健一が作詞・作曲・編曲を担当。"));
      }
      if (group.id === "ebichu" && title === "ebiture（FAMIEN'18 NIGHT ver.）") {
        song.append(element("p", "release-meta", "ファミえん’18のDAY1に収録。NIGHT版はTasuku Maedaが作曲・編曲を担当しています。"));
      }
      if (group.id === "ebichu" && title.startsWith("ebiture")) {
        if (title.includes("NIGHT")) song.append(sourceLink("NIGHT版の配信クレジット", "https://www.youtube.com/watch?v=KtNZ4PZ1ILQ"));
        const samples = title === "ebiture"
          ? [["絶盤ベスト版", "1536125100"], ["FAMIEN DAY版", "1537277726"]]
          : [["FAMIEN NIGHT版", "1537277564"]];
        for (const [label, id] of samples) {
          const line = element("p", "release-meta");
          line.append(sourceLink(label + "（Apple Music）", "https://music.apple.com/jp/song/" + id));
          song.append(line);
        }
      }
      const labels = new Map();
      for (const [name, sources] of variants) {
        const key = versionLabelKey(name);
        if (!labels.has(key)) labels.set(key, {name, tracks: new Map()});
        const label = labels.get(key);
        if (!creditFor(group.id, label.name) && creditFor(group.id, name)) label.name = name;
        for (const release of sources) {
          if (!label.tracks.has(release)) label.tracks.set(release, []);
          label.tracks.get(release).push(name);
        }
      }
      const alternate = [...labels.values()];
      if (variants.size > 1 || !variants.has(title)) {
        const details = element("details", "release-meta");
        const relevant = entry => terms.length && matchesName(entry.name);
        const specific = terms.length && !relevant({name: title}) && alternate.some(relevant);
        if (specific) alternate.sort((a, b) => Number(relevant(b)) - Number(relevant(a)));
        details.open = versionQuery || Boolean(specific && matches.length === 1);
        details.append(element("summary", "", "バージョン別の収録作品（" + alternate.length + "）"));
        for (const {name, tracks} of alternate) {
          details.append(element("strong", "", name));
          if (creditFor(group.id, name)) appendCredits(details, creditFor(group.id, name));
          for (const release of releases.filter(r => tracks.has(r))) {
            const names = tracks.get(release);
            for (const track of names) {
              const line = element("div");
              const section = names.length > 1 && releaseExtra(group.id, release).tracks.find(([, titles]) => titles.includes(track));
              const link = element("a", "", release[0] + " " + release[2] + (section ? " · " + section[0] : ""));
              link.href = catalogHref("works", {group: group.id, release: releaseKey(release), track});
              line.append(link);
              details.append(line);
            }
          }
        }
        song.append(details);
      }
      const works = element("ul", "release-links");
      for (const release of releases) {
        const item = element("li");
        const duplicate = releases.some(other => other !== release && other[2] === release[2]);
        const label = duplicate ? release[2] + "（" + release[0] + "・" + release[3] + "）" : release[2];
        const link = element("a", "", label);
        const selected = alternate.find(entry => entry.tracks.has(release));
        link.href = catalogHref("works", {group: group.id, release: releaseKey(release), track: selected.tracks.get(release)[0]});
        item.append(link);
        works.append(item);
      }
      row.append(time, song, works);
      items.append(row);
    }
    section.append(header, items);
    fragment.append(section);
  }
  if (!visibleCount) fragment.append(element("p", "release-empty", "条件に一致する曲はありません。収録曲が未掲載のグループもあります。"));
  list.replaceChildren(fragment);
  count.textContent = visibleGroups + "グループ・" + visibleCount + "曲";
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

for (const field of [selectGroup, selectKind, selectYear, selectSort]) {
  if (songView && (field === selectKind || field === selectYear)) continue;
  const value = params.get(field.name);
  if (value !== null && [...field.options].some(option => option.value === value)) field.value = value;
}
search.value = params.get(search.name) ?? "";

if (songView) {
  workLink.removeAttribute("aria-current");
  songLink.setAttribute("aria-current", "page");
  form.classList.add("song-filters");
  form.setAttribute("aria-label", "曲の絞り込み");
  selectKind.closest("label").hidden = true;
  selectYear.closest("label").hidden = true;
  document.getElementById("release-query-label").textContent = "曲名・作家名・作品名";
  search.placeholder = "例　Z伝説 tatsuo";
  document.title = "曲一覧 | STARDUST SUPPORT";
  document.getElementById("catalog-heading").textContent = "曲一覧";
  document.getElementById("release-guide").textContent = "登録済みの音楽作品の収録曲を掲載しています。日付は掲載作品のうち最も早い発売・配信日です。曲名と作家名などをスペースで区切って検索できます。作品名を押すと収録曲の該当箇所が開きます。";
}

function renderCatalog() {
  const switchFields = {group: selectGroup.value, q: search.value, sort: selectSort.value === "old" ? "old" : ""};
  workLink.href = catalogHref("works", switchFields);
  songLink.href = catalogHref("songs", switchFields);
  if (songView) renderSongs();
  else renderGroups();
}

function update(event) {
  if (event?.target !== selectSort) versionQuery = false;
  selectedRelease = null;
  const fields = {group: selectGroup.value, q: search.value, sort: selectSort.value === "old" ? "old" : ""};
  if (versionQuery) fields.versions = "1";
  if (!songView) {
    fields.kind = selectKind.value;
    fields.year = selectYear.value;
  }
  history.replaceState(null, "", catalogHref(songView ? "songs" : "works", fields));
  renderCatalog();
}

form.addEventListener("input", update);
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("reset", () => setTimeout(update, 0));
renderCatalog();

if (!songView && selectedRelease && params.has("track")) {
  document.querySelector(".selected-track")?.scrollIntoView({block: "center"});
}
