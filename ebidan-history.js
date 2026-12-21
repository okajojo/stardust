"use strict";

const timelineGroups = [
  { id: "bullettrain", name: "超特急", setlist: "bullettrain", events: [
    ["2011年12月25日", "start", "超特急を結成。", "結成とメンバー交代の記録", "https://ja.wikid.org/EBiDAN", ["結成時メンバー（7人）", "コーイチ、カイ、リョウガ、ショウ、ユーキ、ユースケ、タカシ"]],
    ["2012年6月10日", "event", "「TRAIN」でCDデビュー。", "公式プロフィール", "https://bullettrain.jp/feat/profile"],
    ["2017年4月", "event", "「超ネバギバDANCE」でオリコン週間シングルランキング初の1位。", "スターダストレコーズ", "https://stardustrecords.jp/artist/bullettrain/"],
    ["2018年1月", "member", "1号車コーイチの脱退を発表。", "ロッキング・オン", "https://origin.rockinon.com/news/detail/172132"],
    ["2020年2月29日", "member", "6号車ユースケが脱退。", "ロッキング・オン", "https://origin.rockinon.com/news/detail/192568"],
    ["2022年8月8日", "member", "シューヤ、マサヒロ、アロハ、ハルの4人が加入し、9人体制へ。", "公式発表映像", "https://www.youtube.com/watch?v=uoNWllWKRR0"],
    ["2026年11月25・26日", "event", "初の東京ドーム公演「BULLET TRAIN 1st DOME LIVE Signal」を2日間開催。", "公式レポート掲載・THE FIRST TIMES", "https://www.thefirsttimes.jp/report/0000927003/"]
  ] },
  { id: "milk", name: "M!LK", setlist: "milk", events: [
    ["2014年11月", "start", "M!LKを結成。", "結成時のプレスリリース", "https://www.dle.jp/jp/news/docs/pankiss_milk_press_20141125.pdf#page=2", ["結成時メンバー（5人）", "板垣瑞生、佐野勇斗、塩﨑太智、山﨑悠稀、吉田仁人"]],
    ["2015年3月", "event", "「コーヒーが飲めません」でCDデビュー。", "ビクターエンタテインメント", "https://www.jvcmusic.co.jp/-/Profile/A027050.html"],
    ["2018年6月30日", "member", "山﨑悠稀が卒業。", "グループ公式発表", "https://sd-milk.com/contents/998717"],
    ["2018年8月28日", "member", "山中柔太朗、曽野舜太、琉弥（のちの宮世琉弥）が加入。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/10874/index.html"],
    ["2020年1月", "member", "板垣瑞生、宮世琉弥が卒業。", "公式卒業発表", "https://sd-milk.com/contents/997085"],
    ["2021年11月", "event", "「Ribbon」でメジャーデビュー。", "ビクターエンタテインメント", "https://www.jvcmusic.co.jp/-/Profile/A027050.html"],
    ["2025年12月", "event", "「イイじゃん」などがヒットした年に、NHK紅白歌合戦へ初出場。", "Billboard JAPAN", "https://www.billboard-japan.com/special/detail/50664"]
  ] },
  { id: "sakurashimeji", setlist: "sakurashimeji", name: "Sakurashimeji（さくらしめじ）", events: [
    ["2014年", "start", "フォークデュオとして活動開始。", "スターダスト公式プロフィール", "https://www.stardust.co.jp/talent/sdr/sakurashimeji/", ["結成時メンバー（2人）", "田中雅功、髙田彪我"]],
    ["2014年11月24日", "event", "「いくじなし／きのうのゆめ」をリリース。", "スターダストレコーズ", "https://stardustrecords.jp/artist/sakurashimeji/"],
    ["2024年", "event", "アーティスト名の表記を「さくらしめじ」から「Sakurashimeji」に変更。", "表記変更の公式告知", "https://sakurashimeji.com/news/detail/29883"],
    ["2025年10月22日", "event", "4枚目のフルアルバム『唄うこと、謳うこと』を発売。", "公式リリース情報", "https://sakurashimeji.com/news/detail/54082"]
  ] },
  { id: "super-dragon", name: "SUPER★DRAGON", setlist: "super-dragon", events: [
    ["2015年9月", "start", "EBiDANから9人組ユニットとして結成。", "スターダスト公式プロフィール", "https://www.stardust.co.jp/talent/sdr/superdragon/", ["結成時メンバー（9人）", "志村玲於、古川毅、ジャン海渡、飯島颯、伊藤壮吾、田中洸希、池田彪馬、松村和哉、柴崎楽"]],
    ["2016年11月", "event", "「Pendulum Beat!」でCDデビュー。", "公式バイオグラフィー", "https://super-dragon.jp/biography/"],
    ["2024年3月", "event", "「New Rise」でポニーキャニオンからメジャーデビュー。", "スターダスト公式プロフィール", "https://www.stardust.co.jp/talent/sdr/superdragon/"]
  ] },
  { id: "ebissh", setlist: "ebissh", name: "EBiSSH", through: 2019, periodNote: "確認範囲・初披露から", events: [
    ["2016年7月", "start", "EBiSSHとして初パフォーマンスを披露。", "CDJournal", "https://artist.cdjournal.com/a/ebissh/229413", ["初披露時のメンバー（4人）", "TETTA（関哲汰）、REI（沢村玲）、NAOYA（草川直弥）、KOHKI（林幸輝）"]],
    ["2017年9月", "event", "「恋はタイミング」でCDデビュー。", "ホミニス", "https://hominis.media/category/musician/post1631/"],
    ["2018年4月", "event", "さとり少年団との合同プロジェクト、ONE N’ ONLYが始動。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/12775/index.html"],
    ["2019年12月", "member", "KOHKIがEBiSSHとONE N’ ONLYの両グループを卒業。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/82899/index.html"]
  ] },
  { id: "satori", setlist: "satori", name: "さとり少年団", through: 2018, periodNote: "掲載資料での確認範囲", events: [
    ["2015年7月", "start", "ダンス＆ボーカルユニットとして結成。", "Real Sound", "https://realsound.jp/2017/11/post-129831.html/amp", ["結成時メンバー（3人）", "永玖、颯斗、謙信"]],
    ["2017年11月", "event", "「ヘルプ ユー」でCDデビュー。", "Real Sound", "https://realsound.jp/2017/11/post-129831.html/amp"],
    ["2018年4月", "event", "EBiSSHとの合同プロジェクト、ONE N’ ONLYが始動。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/12775/index.html"],
    ["2018年5月", "event", "さとり少年団名義で「WE/GO」を発売。", "ONE N’ ONLY公式ディスコグラフィ", "https://one-n-only.jp/discography/page/3"]
  ] },
  { id: "one-n-only", name: "ONE N’ ONLY", setlist: "one-n-only", events: [
    ["2018年4月", "start", "EBiSSHとさとり少年団のメンバーによる合同プロジェクトとして始動。", "ORICON NEWSの2018年記事", "https://www.oricon.co.jp/news/2123270/", ["初披露時のメンバー（7人）", "EIKU、TETTA、REI、HAYATO、KENSHIN、KOHKI、NAOYA"]],
    ["2019年12月", "member", "KOHKIが卒業。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/82899/index.html"],
    ["2023年", "event", "南米でワンマンツアーを開催。", "公式プロフィール", "https://one-n-only.jp/profiles"],
    ["2025年3月4日", "member", "上村謙信が脱退し、5人体制へ。", "EBiDAN公式発表", "https://ebidan.jp/news/detail/4031454"],
    ["2025年", "event", "ツアー「||:ONE N' ONLY:||」で日本武道館公演を開催。", "ユニバーサル ミュージック", "https://www.universal-music.co.jp/one-n-only/news/2025-12-14-1/"],
    ["2025年6月18日", "event", "「BLAST」でメジャーデビュー。", "公式リリース告知", "https://one-n-only.jp/contents/949730"]
  ] },
  { id: "genjibu", name: "原因は自分にある。", setlist: "genjibu", events: [
    ["2019年7月7日", "start", "BATTLE STREET名義でデビュー。", "グループ公式の改名発表", "https://genjibu.jp/news/detail/8", ["BATTLE STREETデビュー時のメンバー（7人）", "大倉空人、小泉光咲、桜木雅哉、長野凌大、武藤潤、杢代和人、吉澤要人"]],
    ["2019年8月", "event", "BATTLE STREETから「原因は自分にある。」へ改名。", "公式改名発表", "https://genjibu.jp/news/detail/8"],
    ["2019年10月9日", "event", "グループ名と同名の全国デビューシングルを発売。", "公式デビュー告知", "https://genjibu.jp/news/detail/8"],
    ["2024年", "event", "7人で結成5周年を祝う公演を開催。", "JOYSOUND 音楽ニュース", "https://news.joysound.com/article/581262"]
  ] },
  { id: "buddiis", setlist: "buddiis", name: "BUDDiiS", events: [
    ["2020年9月16日", "start", "BUDDiiSを結成。", "JOYSOUND 音楽ニュースの結成発表", "https://news.joysound.com/article/396730", ["結成時メンバー（11人）", "FUMINORI、KEVIN、MORRIE、SEIYA、KANATA、YUMA、SHOW、TAKUYA、HARUKI、FUMIYA、SHOOT"]],
    ["2021年5月", "event", "「CLICK ME」で配信デビュー。", "スターダストレコーズ", "https://stardustrecords.jp/artist/buddiis/"],
    ["2022年4月", "member", "KANATAが卒業。", "公式卒業発表", "https://buddiis.com/contents/644603"],
    ["2022年8月24日", "event", "初のCDシングル『SM:)LE』を発売。", "スターダストレコーズ", "https://stardustrecords.jp/artist/buddiis/"],
    ["2025年9月", "event", "横浜アリーナと大阪城ホールでアリーナ公演を開催。", "公式プロフィール", "https://buddiis.com/profiles"]
  ] },
  { id: "icex", setlist: "icex", name: "ICEx", events: [
    ["2023年3月31日", "start", "EBiDANの新ユニットとして8人で結成を発表。", "ビクターエンタテインメント", "https://www.jvcmusic.co.jp/-/Profile/A028309.html", ["結成発表時のメンバー（8人）", "志賀李玖、中村旺太郎、阿久根温世、千田波空斗、筒井俊旭、山本龍人、竹野世梛、八神遼介"]],
    ["2023年8月16日", "event", "「CANDY」でメジャーデビュー。", "公式プロフィール", "https://icex.jp/icex"],
    ["2024年", "event", "1stアルバム『Retro Toy Pop』を発売。", "ビクターエンタテインメント", "https://www.jvcmusic.co.jp/-/Profile/A028309.html"]
  ] },
  { id: "lienel", setlist: "lienel", name: "Lienel", events: [
    ["2023年4月29日", "start", "EBiDAN AUDITIONを経て、6人組として結成・デビュー。", "Billboard JAPANの初披露レポート", "https://www.billboard-japan.com/d_news/detail/124718/2", ["結成・初披露時のメンバー（6人）", "芳賀柊斗、近藤駿太、高岡ミロ、森田璃空、武田創世、高桑真之"]],
    ["2023年12月28日", "event", "Zepp Hanedaで初ワンマンライブ「Lien éternel」を開催。", "公式公演情報", "https://lienel.jp/contents/919923"]
  ] },
  { id: "iiondo", setlist: "iiondo", name: "iiONDO", events: [
    ["2026年", "start", "「EBiDAN THE AUDITION 2026」を経て、8人組として結成。", "スターダストレコーズ", "https://stardustrecords.jp/artist/iiondo/", ["結成時メンバー（8人）", "三村航輝、畑駿平、守本勝倶、髙橋夢人、宮本琉成、大野遥斗、堀蒼寿、三戸琳仁"]],
    ["2026年8月7日", "event", "デビュー曲「はつ恋ONDO」を配信。", "公式リリース情報", "https://iiondo.com/news/detail/41"]
  ] },
  { id: "dish", setlist: "dish", name: "DISH//", through: 2022, periodNote: "EBiDAN在籍期間", status: "EBiDAN卒業", events: [
    ["2011年", "start", "EBiDANからDISH//を結成。", "当時のグループ公式ブログ", "https://ameblo.jp/sd-dish/entry-11432009326.html", ["結成時メンバー（4人）", "北村匠海、矢部昌暉、小林龍二、橘柊生"]],
    ["2017年1月1日", "member", "日本武道館公演で、ドラムの泉大智が加入。", "公式加入発表", "https://dish-web.com/news/detail/262"],
    ["2018年3月13日", "member", "小林龍二が脱退。", "DISH//公式発表", "https://dish-web.com/news/detail/449"],
    ["2022年8月", "event", "「EBiDAN THE LIVE 2022」をもってEBiDANを卒業。", "DISH//公式発表", "https://dish-web.com/news/detail/22271"]
  ] },
  { id: "prizmax", setlist: "prizmax", name: "PRIZMAX（PrizmaX）", status: "解散", periodNote: "CDデビューから", events: [
    ["2013年3月", "event", "2002年に前身が結成され、2013年にPrizmaXとしてシングルデビュー。", "デビュー当時のインタビュー", "https://deview.co.jp/Interview?am_interview_id=350&am_ko=jp&set_cookie=2", ["前身Wonder☆Wownの結成時（4人・資料に基づく）", "ティム・レビット（後の黒川ティム）、杉山仁、オリベット・テイラー、Hickling Adam。CDデビュー時は黒川ティム、森崎ウィン、清水大樹、福本有希、島田翼の5人。"], ["前身のメンバー資料（英語版Wikipedia）", "https://en.wikipedia.org/wiki/PrizmaX"]],
    ["2019年3月", "member", "新メンバー3人が加入し、表記をPRIZMAXに変更。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/91717/index.html"],
    ["2020年3月27日", "end", "グループ活動を終了。最終公演は有観客開催を中止し、無観客配信に変更。", "公演主催者の告知", "https://www.red-hot.ne.jp/play/detail.php?pid=py19795"]
  ] },
  { id: "magic-boyz", setlist: "magic-boyz", name: "MAGiC BOYZ", status: "活動終了", events: [
    ["2014年9月", "start", "EBiDANのヒップホップユニットとして結成を発表。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/3869/index.html", ["結成時メンバー（4人）", "トーマ、リュウト、フウト、ユウト"]],
    ["2016年", "member", "フウトとユウトが卒業。DJのジョー、ミロが参加。", "JOYSOUND 音楽ニュース", "https://news.joysound.com/article/284820"],
    ["2018年7月", "end", "全員卒業ライブをもってグループ活動を終了。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/3869/index.html"]
  ] }
];

const timelineOrder = [
  // Current EBiDAN groups, oldest formation first.
  "bullettrain", "sakurashimeji", "milk", "super-dragon", "one-n-only",
  "genjibu", "buddiis", "icex", "lienel", "iiondo",
  // Former groups. PrizmaX is ordered by its predecessor's formation, before its CD debut.
  "prizmax", "dish", "magic-boyz", "satori", "ebissh"
];

const timelineRelations = [
  { from: "ebissh", to: "one-n-only", year: 2018,
    label: "EBiSSHのメンバーが合同プロジェクトに参加。", source: "https://lp.p.pia.jp/article/news/12775/index.html" },
  { from: "satori", to: "one-n-only", year: 2018,
    label: "さとり少年団のメンバーが合同プロジェクトに参加。", source: "https://lp.p.pia.jp/article/news/12775/index.html" }
];
