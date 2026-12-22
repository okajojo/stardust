"use strict";

// Each release is [date, kind, title, formats, source URL, comment, optional details].
// A date may have day or month precision, depending on the published source.
const discography = [
  { id: "momoclo", name: "ももいろクローバーZ", source: "https://www.momoclo.net/discography", releases: [
    ["2013-04-10","album","5TH DIMENSION","CD","https://www.kingrecords.co.jp/cs/g/gKICS-91899/",""],
    ["2013-06-05","album","入口のない出口","CD","https://www.momoclo.net/archives/discography/%E5%85%A5%E5%8F%A3%E3%81%AE%E3%81%AA%E3%81%84%E5%87%BA%E5%8F%A3",""],
    ["2016-02-17","album","AMARANTHUS","CD","https://www.kingrecords.co.jp/cs/g/gKICS-93308/",""],
    ["2016-02-17","album","白金の夜明け","CD","https://www.kingrecords.co.jp/cs/g/gKICS-93309/",""],
    ["2018-05-23","album","桃も十、番茶も出花","モノノフパック CD","https://www.kingrecords.co.jp/cs/g/gKICS-93700/",""],
    ["2010-05-05", "single", "行くぜっ！怪盗少女", "CD", "https://www.momoclo.net/archives/discography/行くぜっ！-怪盗少女-通常盤", "ももいろクローバー名義のメジャーデビュー作。"],
    ["2011-07-27", "album", "バトル アンド ロマンス", "CD", "https://www.cdjapan.co.jp/product/KICS-1678", "1stアルバム。", { catalog: "KICS-1678（通常盤）" }],
    ["2014-10-08", "video", "ももクロ春の一大事2014 国立競技場大会 ～NEVER ENDING ADVENTURE 夢の向こうへ～", "DVD・Blu-ray", "https://www.kingrecords.co.jp/cs/g/gKIXM-174/", "国立競技場公演。リンク先はDay1のBlu-ray通常盤。"],
    ["2019-05-17", "album", "MOMOIRO CLOVER Z", "CD・配信", "https://www.momoclo.net/profile", "結成11周年に発売された5thアルバム。", { apple: "1460225472" }],
    ["2022-05-17", "album", "祝典", "CD", "https://www.momoclo.net/profile", "結成14周年記念日に発売された6thアルバム。"],
    ["2023-03-08","album","祝典（LP盤）","2LP","https://www.momoclo.net/archives/discography/%E7%A5%9D%E5%85%B8%E3%80%90lp%E7%9B%A4%E3%80%91%EF%BC%88%E5%88%9D%E5%9B%9E%E9%99%90%E5%AE%9A%E7%94%9F%E7%94%A3%E7%9B%A4%EF%BC%89","2022年発売のアルバムのアナログ盤。"],
    ["2023-04-07","album","ZZ’s Ⅲ","配信","https://www.momoclo.net/archives/discography/zzs-%E2%85%B2","4人体制で再録したセルフリメイク集の第3弾。"],
    ["2023-04-21","single","いちごいちえ","配信","https://www.momoclo.net/archives/discography/%E7%B5%90%E6%88%9015%E5%91%A8%E5%B9%B4%E8%A8%98%E5%BF%B5%E3%82%BD%E3%83%B3%E3%82%B0%E3%80%8C%E3%81%84%E3%81%A1%E3%81%94%E3%81%84%E3%81%A1%E3%81%88%E3%80%8D","結成15周年記念ソング。"],
    ["2023-05-17","single","ヒカリミチ","配信","https://www.momoclo.net/archives/discography/hikarimichi","15周年記念配信の第2弾。メンバー4人が作詞。"],
    ["2023-05-17","video","ももいろクローバーZ MUSIC VIDEO CLIPS Ⅱ","Blu-ray","https://www.momoclo.net/archives/discography/music-video-clips-%E2%85%B1","ファンクラブ限定のミュージックビデオ集。"],
    ["2023-06-02","video","ももいろクローバーZ 〜アイドルの向こう側〜 特別上映版","Blu-ray＋DVD","https://www.momoclo.net/archives/discography/%E3%80%8C%E3%82%82%E3%82%82%E3%81%84%E3%82%8D%E3%82%AF%E3%83%AD%E3%83%BC%E3%83%90%E3%83%BCz-%E3%80%9C%E3%82%A2%E3%82%A4%E3%83%89%E3%83%AB%E3%81%AE%E5%90%91%E3%81%93%E3%81%86%E5%81%B4%E3%80%9C%E3%80%88","ドキュメンタリー映画の特別上映版。"],
    ["2023-07-21","single","Re:volution","配信","https://www.momoclo.net/archives/discography/230721_%E3%80%8Crevolution%E3%80%8D","田中将大投手の2023年シーズン登場曲。"],
    ["2023-08-02","video","ももいろクリスマス2022 LOVE","Blu-ray・DVD","https://www.momoclo.net/archives/discography/230802-2","さいたまスーパーアリーナの2公演を収録。"],
    ["2023-08-04","single","MONONOFU NIPPON feat. 布袋寅泰","配信","https://www.momoclo.net/archives/discography/230804_mononofu-nippon","布袋寅泰がギターで参加。"],
    ["2023-08-25","album","代々木無限大記念日 (Live at 国立代々木競技場 第一体育館 2023.5.17)","配信","https://www.momoclo.net/archives/discography/%E4%BB%A3%E3%80%85%E6%9C%A8%E7%84%A1%E9%99%90%E5%A4%A7%E8%A8%98%E5%BF%B5%E6%97%A5-live-at-%E5%9B%BD%E7%AB%8B%E4%BB%A3%E3%80%85%E6%9C%A8%E7%AB%B6%E6%8A%80%E5%A0%B4-%E7%AC%AC%E4%B8%80%E4%BD%93%E8%82%B2","15周年記念ライブDAY2のライブアルバム。"],
    ["2023-10-04","video","代々木無限大記念日 ももいろクローバーZ 15th Anniversary","Blu-ray・DVD","https://www.momoclo.net/archives/discography/mugendai_15th-anniversary","15周年記念ライブの両日を収録。"],
    ["2023-10-27","single","誓い未来","配信","https://www.momoclo.net/archives/discography/231027_%E8%AA%93%E3%81%84%E6%9C%AA%E6%9D%A5","北川悠仁が作詞、岡田実音と共作曲。"],
    ["2023-12-24","single","マツケンサンバⅡ×行くぜっ！怪盗少女 -TeddyLoid ULTRA MASHUP ver.-","配信","https://www.momoclo.net/archives/discography/231223_%E3%80%8C%E3%83%9E%E3%83%84%E3%82%B1%E3%83%B3%E3%82%B5%E3%83%B3%E3%83%90%E2%85%B1x%E8%A1%8C%E3%81%8F%E3%81%9C%E3%81%A3%EF%BC%81%E6%80%AA%E7%9B%97%E5%B0%91%E5%A5%B3-teddyloid-ultra-mashup","松平健・TeddyLoidとのコラボレーション。"],
    ["2024-02-09","single","Brand New Day","配信","https://www.momoclo.net/archives/discography/240209_brand-new-day","『ぶらり途中下車の旅』のテーマソング。"],
    ["2024-04-12","single","Heroes","配信","https://www.momoclo.net/archives/discography/240412_%E3%80%8Cheroes%E3%80%8D","アルバム『イドラ』収録曲の先行配信。"],
    ["2024-04-26","single","Cross Dimension","配信","https://www.momoclo.net/archives/discography/240426_%E3%80%8Ccross-dimension%E3%80%8D","Division Leaders from ヒプノシスマイクとのコラボレーション。"],
    ["2024-05-08","album","イドラ","CD・配信","https://www.momoclo.net/archives/discography/240508_idola","7thアルバム。初回限定盤には「QUEEN OF STAGE」のライブ音源と映像も付属。",{"apple":"1740514669"}],
    ["2024-06-28","single","レナセールセレナーデ","配信","https://www.momoclo.net/archives/news/240627_02","CD発売に先駆けた配信。"],
    ["2024-08-28","single","レナセールセレナーデ","CD","https://www.momoclo.net/archives/discography/240628_%E3%83%AC%E3%83%8A%E3%82%BB%E3%83%BC%E3%83%AB%E3%82%BB%E3%83%AC%E3%83%8A%E3%83%BC%E3%83%87","TVアニメ『転生したらスライムだった件 第3期』オープニング主題歌。"],
    ["2024-10-04","single","やわく恋して 〜ずっと僕らでいられますように〜","配信","https://www.momoclo.net/archives/discography/241004_%E3%80%8C%E3%82%84%E3%82%8F%E3%81%8F%E6%81%8B%E3%81%97%E3%81%A6-%E3%80%9C%E3%81%9A%E3%81%A3%E3%81%A8%E5%83%95%E3%82%89%E3%81%A7%E3%81%84%E3%82%89%E3%82%8C%E3%81%BE%E3%81%99%E3%82%88%E3%81%86","TVアニメ『甘神さんちの縁結び』オープニングテーマ。"],
    ["2024-11-15","album","ももいろクリスマス2023 PLAYERS（ライブアルバム）","配信","https://www.momoclo.net/archives/discography/241115_%E3%80%8C%E3%82%82%E3%82%82%E3%81%84%E3%82%8D%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%9E%E3%82%B92023-players-live-at-%E3%81%95%E3%81%84%E3%81%9F%E3%81%BE%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%82%A2","クリスマスライブDAY2の音源。"],
    ["2024-12-18","video","ももいろクリスマス2023 PLAYERS","Blu-ray・DVD","https://www.momoclo.net/archives/discography/20241218_%E3%80%8E%E3%82%82%E3%82%82%E3%81%84%E3%82%8D%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%9E%E3%82%B92023-players%E3%80%8Flive-blu-ray-dvd","クリスマスライブの両日を収録。"],
    ["2025-03-14","video","第2回ももクロ一座特別公演「CHANGE THE FUTURE！～未来を変えろ～」","Blu-ray","https://www.momoclo.net/archives/discography/241226_%E7%AC%AC2%E5%9B%9E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E4%B8%80%E5%BA%A7%E7%89%B9%E5%88%A5%E5%85%AC%E6%BC%94%E3%80%8Cchange-the-future%EF%BC%81%EF%BD%9E%E6%9C%AA%E6%9D%A5%E3%82%92%E5%A4%89","明治座150周年記念公演。玉井詩織が座長。"],
    ["2025-03-19","video","ももクロ春の一大事2024 in 亀岡市 〜笑顔のチカラ つなげるオモイ〜","Blu-ray・DVD","https://www.momoclo.net/archives/discography/%E3%80%8E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E6%98%A5%E3%81%AE%E4%B8%80%E5%A4%A7%E4%BA%8B2024-in-%E4%BA%80%E5%B2%A1%E5%B8%82-%E3%80%9C%E7%AC%91%E9%A1%94%E3%81%AE%E3%83%81%E3%82%AB%E3%83%A9-%E3%81%A4","亀岡市公演の両日と、特典映像に2023年福山市公演DAY2を収録。"],
    ["2025-04-30","single","Acceleration","配信","https://www.momoclo.net/archives/discography/250430_%E3%80%8Cacceleration%E3%80%8D","田中将大投手の2025年シーズン登場曲。"],
    ["2025-05-28","single","Event Horizon","配信","https://www.momoclo.net/archives/news/250527_01","CD発売に先駆けた表題曲の配信。",{"apple":"1814532753"}],
    ["2025-07-16","single","Cosmic Commotion","配信","https://www.momoclo.net/archives/discography/250716_%E3%80%8Ccosmic-commotion%E3%80%8D","『Event Horizon』収録曲の先行配信。"],
    ["2025-07-23","single","Event Horizon","CD・配信","https://www.momoclo.net/archives/discography/250702_%E3%80%8Cevent-horizon%E3%80%8D","23rd CDシングル。『機動戦士ガンダム アーセナルベース FORSQUAD』の主題歌。"],
    ["2025-12-10","video","ももいろクリスマス2024 -HOLY 4D NIGHT-","Blu-ray・DVD","https://www.momoclo.net/archives/discography/20251210_%E3%80%8C%E3%82%82%E3%82%82%E3%81%84%E3%82%8D%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%9E%E3%82%B92024%E3%80%8D","クリスマスライブの両日を収録。"],
    ["2026-03-04","album","ももクロ夏のバカ騒ぎ2025（ライブアルバム）","配信","https://www.momoclo.net/archives/discography/260304_%E3%80%8E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E5%A4%8F%E3%81%AE%E3%83%90%E3%82%AB%E9%A8%92%E3%81%8E2025%E3%80%8F%E3%83%A9%E3%82%A4%E3%83%96%E3%82%A2%E3%83%AB%E3%83%90%E3%83%A0","横浜スタジアム公演の両日を音源化。"],
    ["2026-03-04","video","ハマの夜祭り番長襲名記念ももクロ夏のバカ騒ぎ2025 in 横浜スタジアム","Blu-ray・DVD","https://www.momoclo.net/archives/discography/260304_%E3%80%8E%E3%83%8F%E3%83%9E%E3%81%AE%E5%A4%9C%E7%A5%AD%E3%82%8A%E7%95%AA%E9%95%B7%E8%A5%B2%E5%90%8D%E8%A8%98%E5%BF%B5%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E5%A4%8F%E3%81%AE%E3%83%90%E3%82%AB","グループ初の横浜スタジアム公演を両日収録。"],
    ["2026-05-01","single","ムネモシュネ","配信","https://www.momoclo.net/archives/discography/260501_%E3%80%8C%E3%83%A0%E3%83%8D%E3%83%A2%E3%82%B7%E3%83%A5%E3%83%8D%E3%80%8D","夏の記憶をテーマにした配信シングル。"],
    ["2026-06-17","single","SECOND ROUTE","配信","https://www.momoclo.net/archives/discography/260617_%E3%80%8Csecond-route%E3%80%8D","田中将大投手の2026年シーズン登場曲。"],
    ["2026-07-03","single","会心の一劇","配信","https://www.momoclo.net/archives/discography/260703_%E3%80%8C%E4%BC%9A%E5%BF%83%E3%81%AE%E4%B8%80%E5%8A%87%E3%80%8D","TVアニメ『炎の闘球女 ドッジ弾子』オープニング主題歌。"],
    ["2026-08-19","video","Momoiro Christmas 2025 ODYSSEY","Blu-ray・DVD","https://www.momoclo.net/archives/discography/20260819_%E3%80%8Emomoiro-christmas-2025-odyssey%E3%80%8F","宇宙旅行をテーマにしたクリスマスライブの両日を収録。"],
    ["2026-08-26","single","無 我 夢 中","配信","https://www.momoclo.net/archives/discography/260826_%E3%80%8C%E7%84%A1-%E6%88%91-%E5%A4%A2-%E4%B8%AD%E3%80%8D","『機動戦士ガンダム アーセナルコマンダー ver.β』テーマソング。"],
  ] },
  { id: "ebichu", name: "私立恵比寿中学", source: "https://www.shiritsuebichu.jp/discography/", releases: [
    ["2024-02-28","album","indigo hour","CD","https://www.shiritsuebichu.jp/discography/indigo-hour/",""],
    ["2013-07-24","album","中人","CD","https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html",""],
    ["2015-01-28","album","金八","CD","https://www.shiritsuebichu.jp/discography/kinpachi/",""],
    ["2017-05-31","album","エビクラシー","CD","https://www.shiritsuebichu.jp/discography/ebicracy/",""],
    ["2022-03-23","album","私立恵比寿中学","CD","https://www.shiritsuebichu.jp/discography/shiritsuebichu/",""],
    ["2012-05-05", "single", "仮契約のシンデレラ", "CD", "https://www.sonymusic.co.jp/artist/ebichu/discography/DFCL-1887", "メジャーデビューシングル。", { catalog: "DFCL-1887" }],
    ["2019-03-13", "album", "MUSiC", "CD・配信", "https://www.shiritsuebichu.jp/discography/music/", "初回生産限定盤には映像特典のある形態も。", { apple: "1537278398" }],
    ["2026-08-26", "single", "スーパーブルー", "配信", "https://www.shiritsuebichu.jp/discography/superblue/", "映画『つりこまち』主題歌の配信版。"],
    ["2026-12-09", "single", "スーパーブルー", "CD", "https://www.sonymusic.co.jp/artist/ebichu/discography/SECL-3382", "配信版に続いて発売されたCDシングル。", { catalog: "SECL-3382" }]
  ] },
  { id: "team-shachi", name: "TEAM SHACHI（チームしゃちほこ）", source: "https://wmg.jp/team-shachi/discography/", releases: [
    ["2024-02-14","album","笑う門には服着る","CD","https://lp.p.pia.jp/article/news/311424/index.html",""],
    ["2013-06-19","single","首都移転計画","ナゴヤ・エディション","https://wmg.jp/syachihoko/discography/10010",""],
    ["2013-10-30","single","愛の地球祭","全国盤","https://wmg.jp/syachihoko/discography/10873",""],
    ["2014-05-14","single","いいくらし","乙女盤 CD","https://wmg.jp/syachihoko/discography/11797",""],
    ["2015-09-30","ep","いいじゃないか","通常盤 CD","https://wmg.jp/syachihoko/discography/15760",""],
    ["2015-10-28","ep","ええじゃないか","初回限定名古屋盤 CD","https://wmg.jp/syachihoko/discography/15761",""],
    ["2017-10-18","album","しゃちBEST 2012-2017","通常盤 2CD","https://wmg.jp/syachihoko/news/78177",""],
    ["2014-08-20", "album", "ひまつぶし", "CD", "https://wmg.jp/syachihoko/discography/12565", "チームしゃちほこ名義の1stアルバム。初回限定の見る盤にはライブDVDが付属。", { catalog: "WPCL-11955（通常盤）" }],
    ["2017-02-22", "album", "おわりとはじまり", "CD", "https://wmg.jp/syachihoko", "チームしゃちほこ名義の2ndアルバム。"],
    ["2019-02-13", "ep", "TEAM SHACHI", "CD・配信", "https://wmg.jp/team-shachi/discography/page2", "改名後のミニアルバム。2022年発売のフルアルバム『TEAM』とは別作品。", { apple: "1446288203" }],
    ["2020-10-21", "video", "TEAM SHACHI TOUR 2020 〜異空間〜：Spectacle Streaming Show “ZERO”", "Blu-ray", "https://wmg.jp/team-shachi/discography/page2", "配信ライブを収録した映像作品。", { catalog: "WPXL-90236（通常盤）" }],
    ["2022-02-16", "album", "TEAM", "CD", "https://wmg.jp/team-shachi/discography/", "TEAM SHACHI名義の1stフルアルバム。HORIZON盤やメンバー盤にはBlu-rayが付属。", { catalog: "WPCL-13358（通常盤）" }],
    ["2023-06-28", "ep", "AWAiTiNG BEAR", "配信", "https://music.apple.com/us/album/awaiting-bear/1689984942", "松隈ケンタと制作したEP。", { apple: "1689984942" }]
  ] },
  { id: "tacoyaki-rainbow", name: "たこやきレインボー", releases: [
    ["2020-07-08","single","恋のダンジョンUME","豪華スペシャルUFO盤 CD","https://www.avexnet.jp/release/1017643",""],
    ["2016-04-13", "single", "ナナイロダンス", "CD", "https://page.line.me/393jnecq/showcase/77910561070125/item/77911064385246", "メジャーデビューシングル。"],
    ["2016-12-21", "album", "まいど！おおきに！", "CD", "https://avexnet.jp/contents/TACOR-XXXX-XXXX/discography/1014550", "1stアルバム。"],
    ["2018-02-21", "album", "ダブルレインボー", "CD", "https://avex.jp/tacoyaki-rainbow/index.html", "2ndアルバム。"],
    ["2018-02-21", "album", "なにわンダーランド2017～OH! CIRCUS～", "2CD／2CD＋DVD／2CD＋Blu-ray", "https://avex.jp/tacoyaki-rainbow/index.html", "ライブアルバム。映像付きの形態には同公演を収録。"],
    ["2018-06-20", "other", "虹色進化論", "ミュージックカード", "https://www.idolfes.com/2018/lineup/", "アルバム収録曲のリパッケージ版。"],
    ["2019-02-27", "album", "軟体的なボヤージュ", "CD", "https://avexnet.jp/contents/TACOR-XXXX-XXXX/discography/1016415", "3rdアルバム。"]
  ] },
  { id: "three-b-junior", name: "3B junior", releases: [
    ["2016-09-07", "album", "3B junior ファースト・アルバム 2016", "CD", "https://www.billboard-japan.com/goods/detail/588200", "グループの1stアルバム。", { catalog: "ZXRC-2012（掲載商品）" }]
  ] },
  { id: "tokisen", name: "超ときめき♡宣伝部", source: "https://toki-sen.com/discography/", releases: [
    ["2022-06-22","ep","ハートギュッと！","CD","https://toki-sen.com/musics/11824",""],
    ["2020-12-23","album","ときめきがすべて","たまありきくきく盤 2CD","https://toki-sen.com/musics/11306",""],
    ["2024-01-24", "album", "ときめく恋と青春", "CD・配信", "https://toki-sen.com/musics/14156", "形態により特典映像や収録曲が異なる。", { apple: "1722220688", sales: [
      ["29,580枚", "オリコン・初週アルバム", "https://www.oricon.co.jp/news/2312435/"]
    ] }],
    ["2024-05-29", "single", "最上級にかわいいの！", "CD", "https://avexnet.jp/release/1020252", "アルバムで発表された楽曲のCDシングル化。"],
    ["2025-08-27", "single", "ハートな胸の内♡／超最強", "CD", "https://avexnet.jp/contents/TOKIS-XXXX-XXXX/discography/1021093", "両A面シングル。一部の形態にはさいたまスーパーアリーナ公演などの映像が付属。"],
    ["2026-03-04", "album", "ときめきえがお", "CD", "https://toki-sen.com/musics/20343", "「ハートな胸の内♡」などを収録。"]
  ] },
  { id: "batten-girls", name: "ばってん少女隊", source: "https://battengirls.com/discography", releases: [
    ["2019-06-19","album","BGM","CD","https://www.jvcmusic.co.jp/-/Discography/A025402/VICL-65217.html",""],
    ["2016-04-20", "single", "おっしょい！", "CD", "https://www.jvcmusic.co.jp/-/Discography/A025402/VICL-37160.html", "メジャーデビュー作。", { catalog: "VICL-37160（聴きんしゃい盤）" }],
    ["2020-10-28", "album", "ふぁん", "CD", "https://battengirls.com/musics/13609", "「OiSa」を収録した3rdアルバム。"],
    ["2022-10-19", "album", "九祭", "CD", "https://battengirls.com/musics/13617", "「祭」「和」「ダンスミュージック」をテーマにした4thアルバム。"]
  ] },
  { id: "tohoku", name: "いぎなり東北産", source: "https://madeintohoku.com/discography/album", releases: [
    ["2023-08-09","ep","THE 東北産","通常盤 CD","https://madeintohoku.com/musics/13698",""],
    ["2020-04", "album", "東北インバウンド", "CD", "https://tower.jp/article/feature_item/2020/04/23/0701", "1stアルバム。"],
    ["2021-06-06", "album", "東京インベーダー", "CD", "https://madeintohoku.com/musics/11056", "2ndアルバム。豪華限定盤には「いぎなり県民2days」の映像が付属。"],
    ["2024-04-06", "album", "東北産万博", "CD・配信", "https://madeintohoku.com/contents/729971", "3rdアルバム。"],
    ["2026-08-05", "album", "いぎなりベスト", "CD", "https://madeintohoku.com/musics/21606", "既発曲の別バージョンなどを収録したベストアルバム。"]
  ] },
  { id: "crown-pop", name: "CROWN POP", releases: [
    ["2020-08-11", "album", "LIFE", "CD", "https://www.youtube.com/watch?v=cjUqokFMpM4", "初の全国流通アルバム。2形態で発売。"],
    ["2023-11-07", "ep", "LOVE", "CD", "https://tower.jp/article/feature_item/2023/10/17/0706", "MUSIC@NOTEから発売されたミニアルバム。"]
  ] },
  { id: "ukka", name: "ukka（桜エビ〜ず）", source: "https://www.imperialrecords.jp/artist/ukka/discography/", releases: [
    ["2019-08-21","album","octave","CD","https://lp.p.pia.jp/article/news/61846/index.html",""],
    ["2022-11-16", "ep", "青春小節", "CD", "https://www.imperialrecords.jp/artist/ukka/profile/", "メジャーデビュー作となったミニアルバム。"],
    ["2023-12-20", "album", "青春小節～音楽紀行～", "CD", "https://www.imperialrecords.jp/artist/ukka/discography/TECI-1815.html", "音楽と旅をテーマにしたフルアルバム。", { catalog: "TECI-1815／TECI-1816" }],
    ["2025-11-19", "album", "青春小節～約束と衝動～", "CD", "https://www.imperialrecords.jp/artist/ukka/discography/TECI-1843.html", "10周年記念盤。過去曲のセルフカバーと新曲を収録。", { catalog: "TECI-1843（通常盤）" }]
  ] },
  { id: "rock-a-japonica", name: "ロッカジャポニカ", releases: [
    ["2016-01-27", "single", "ワールドピース", "CD", "https://deview.co.jp/News?am_article_id=2063103", "メジャーデビューシングル。"],
    ["2017-11-15", "album", "Magical View", "CD", "https://www.billboard-japan.com/goods/detail/567440", "1stアルバム。「ワールドピース」などを収録。", { catalog: "KICS-93538（掲載商品）" }]
  ] },
  { id: "hachimitsu-rocket", name: "はちみつロケット", source: "https://www.ponycanyon.co.jp/artist/31417700", releases: [
    ["2018-03-07","single","おかしなわたしとはちみつのきみ","CD","https://www.billboard-japan.com/goods/detail/579615",""],
    ["2018-03-07", "single", "はちみつロケット ～黄金の七人～", "CD", "https://www.youtube.com/watch?v=Ee6rtYfE_2U", "同日に2ndシングルも発売してメジャーデビュー。"],
    ["2018-08-08", "single", "花火と漫画とチョコと雨", "CD", "https://www.billboard-japan.com/goods/detail/591345", "3rdシングル。", { catalog: "PCCA-4695（掲載商品）" }]
  ] },
  { id: "amefurasshi", name: "AMEFURASSHI（アメフラっシ）", releases: [
    ["2023-05-16","ep","Coffee","CD","https://rockfield.tokyo/girlstokyo/amefurasshi/",""],
    ["2022-05-24", "album", "Drop", "CD", "https://www.billboard-japan.com/goods/detail/693227", "AMEFURASSHIへの表記変更後に発売された2ndアルバム。", { catalog: "QARF-62011（掲載商品）" }],
    ["2024-09-10", "album", "Flora", "CD・配信", "https://www.billboard-japan.com/d_news/detail/140876/2", "4thアルバム。豪華盤は11月3日に発売。", { apple: "1764921757" }]
  ] },
  { id: "bolt", name: "B.O.L.T", releases: [
    ["2021-09-01","album","Attitude","CD","https://evilamag.com/news/post/3083/",""],
    ["2020-07-15", "album", "POP", "CD", "https://evilamag.com/news/post/5396/", "結成1周年に発売したメジャーデビューアルバム。"],
    ["2021-05-19", "single", "スマイルフラワー", "CD", "https://www.oricon.co.jp/prof/763679/products/1390672/1/", "2ndシングル。"]
  ] },
  { id: "lumiunion", name: "浪江女子発組合（LumiUnion）", source: "https://www.kingrecords.co.jp/cs/artist/artist.aspx?artist=45907", releases: [
    ["2022-02-23", "album", "花咲む", "CD", "https://store.kingrecords.co.jp/shop/g/gKICS-94023/", "1stアルバム。初回限定盤にはライブのダイジェストなどを収録したBlu-rayが付属。", { catalog: "KICS-94023（初回限定盤）" }],
    ["2024-12-04", "ep", "会いに行っていいですか", "CD", "https://news.kingrecords.co.jp/2024/11/34119/", "結成5周年を迎えた年に発売された1st EP。"]
  ] },
  { id: "re-ge", name: "RE-GE", releases: [
    ["2026-06-03", "single", "0秒前", "CD", "https://re-ge.com/discography/item-103/", "メジャーデビューシングル。"]
  ] },
  { id: "bullettrain", name: "超特急", family: "ebidan", source: "https://www.universal-music.co.jp/bullettrain/discography/", releases: [
    ["2012-06-10", "single", "TRAIN", "CD", "https://bullettrain.jp/feat/profile", "超特急のCDデビュー作。"],
    ["2014-12-03", "album", "RING", "CD", "https://bullettrain.jp/discography/detail/11/", "1stアルバム。通常盤にも複数の形態がある。"],
    ["2017-04-26", "single", "超ネバギバDANCE", "CD", "https://stardustrecords.jp/artist/bullettrain/", "オリコン週間シングルランキングで初の1位を獲得。"],
    ["2024-11-06", "single", "AwA AwA", "CD", "https://bullettrain.jp/discography/detail/72/", "一部の形態には「T.I.M.E」などの公演を収録したBlu-rayが付属。", { sales: [
      ["約13.8万枚", "オリコン・初週シングル", "https://www.oricon.co.jp/news/2353959/full/"]
    ] }],
    ["2025-09-24", "single", "NINE LIVES", "CD", "https://www.universal-music.co.jp/bullettrain/products/upch-7769/", "22ndシングル。通常盤のほかBlu-ray付属形態もある。", { catalog: "UPCH-7769（通常盤）", sales: [
      ["約28.7万枚", "オリコン・初週シングル", "https://www.oricon.co.jp/news/2455410/"]
    ] }],
    ["2026-05-13", "single", "ガチ夢中！", "CD", "https://www.universal-music.co.jp/bullettrain/news/2026-03-19/", "23rdシングル。", { sales: [
      ["約47.0万枚", "オリコン・初週シングル", "https://www.oricon.co.jp/news/2455410/"]
    ] }],
    ["2026-09-19", "single", "ガチ夢中！ (feat. 8号車)", "配信", "https://www.universal-music.co.jp/bullettrain/products/up1as-03680/", "ファンの掛け声を収録した別バージョン。"]
  ] },
  { id: "milk", name: "M!LK", family: "ebidan", source: "https://sd-milk.com/discography", releases: [
    ["2015-03", "single", "コーヒーが飲めません", "CD", "https://sd-milk.com/profiles", "CDデビューシングル。"],
    ["2021-11", "single", "Ribbon", "CD", "https://www.jvcmusic.co.jp/-/Discography/A027050/VICL-37613.html", "ビクターからのメジャーデビューシングル。", { catalog: "VICL-37613（通常盤）" }],
    ["2023-06-14", "album", "Jewel", "CD", "https://sd-milk.com/musics/19775", "メジャー1stフルアルバム。"],
    ["2025-03-05", "album", "M!Ⅹ", "CD・配信", "https://sd-milk.com/musics/19792", "「イイじゃん」などを収録したメジャー2ndアルバム。", { apple: "1796741285", sales: [
      ["61,148枚", "オリコン・初週アルバム", "https://realsound.jp/2025/03/post-1956252.html"],
      ["62,177枚", "Billboard JAPAN・初週CDアルバム", "https://www.billboard-japan.com/d_news/detail/147303/2"]
    ] }],
    ["2025-12-03", "video", "M!LK CONCERT TOUR 2025「M!Ⅹ」", "DVD・Blu-ray", "https://sd-milk.com/contents/998608", "同名アルバムのツアーを映像化。"],
    ["2026-02-18", "single", "爆裂愛してる／好きすぎて滅！", "CD", "https://www.jvcmusic.co.jp/-/Discography/A027050/VIZL-2476.html", "両A面シングル。初回限定盤AはBlu-ray付き。", { catalog: "VIZL-2476（初回限定盤A）" }]
  ] },
  { id: "sakurashimeji", name: "Sakurashimeji（さくらしめじ）", family: "ebidan", source: "https://stardustrecords.jp/artist/sakurashimeji/", releases: [
    ["2014-11-24", "single", "いくじなし／きのうのゆめ", "CD", "https://stardustrecords.jp/artist/sakurashimeji/", "両A面シングル。会場販売版と後発盤がある。", { catalog: "SDMC-0178（2014年盤）" }],
    ["2025-04-18", "single", "春が鳴った", "配信", "https://music.apple.com/us/album/1804023379", "", { apple: "1804023379" }],
    ["2025-10-22", "album", "唄うこと、謳うこと", "CD", "https://sakurashimeji.com/news/detail/54082", "4thフルアルバム。"]
  ] },
  { id: "super-dragon", name: "SUPER★DRAGON", family: "ebidan", source: "https://super-dragon.jp/discography/", releases: [
    ["2016-11-16", "single", "Pendulum Beat!", "CD", "https://super-dragon.jp/discography/pendulum-beat/", "CDデビューシングル。"],
    ["2024-03-06", "single", "New Rise", "CD", "https://super-dragon.jp/discography/discography7193/", "ポニーキャニオンからのメジャーデビュー作。"],
    ["2025-06-11", "album", "SUPER X", "CD", "https://super-dragon.jp/discography/super-x/", "メジャー1stアルバム。"],
    ["2026-12-09", "album", "STAR", "CD", "https://super-dragon.jp/discography/star/", "メジャー2ndアルバム。"]
  ] },
  { id: "ebissh", name: "EBiSSH", family: "ebidan", releases: [
    ["2017-09-20", "single", "恋はタイミング", "CD", "https://one-n-only.jp/musics/18902", "EBiSSH名義のデビューシングル。"],
    ["2017-12-13", "single", "マイ・フレンド／キミでいっぱい", "CD", "https://one-n-only.jp/musics/18900", "EBiSSH名義の両A面シングル。"]
  ] },
  { id: "satori", name: "さとり少年団", family: "ebidan", releases: [
    ["2017-11-15", "single", "ヘルプ ユー", "CD", "https://one-n-only.jp/musics/18901", "さとり少年団名義のCDデビュー作。"],
    ["2018-05-09", "single", "WE/GO", "CD", "https://one-n-only.jp/discography/page/3", "さとり少年団名義のシングル。"]
  ] },
  { id: "one-n-only", name: "ONE N’ ONLY", family: "ebidan", source: "https://one-n-only.jp/discography", releases: [
    ["2018-11-21", "single", "I’M SWAG", "CD", "https://one-n-only.jp/discography/single", "合同プロジェクトとして始動した年のCDデビュー作。"],
    ["2024-10-02", "ep", "Fiesta", "CD", "https://www.oricon.co.jp/news/2348407/full/", "オリコン週間アルバムランキングで初の1位。", { sales: [
      ["約3.4万枚", "オリコン・初週アルバム", "https://www.oricon.co.jp/news/2348407/full/"]
    ] }],
    ["2025-06-18", "single", "BLAST", "CD・配信", "https://one-n-only.jp/musics/18812", "ユニバーサル ミュージックからのメジャーデビュー作。", { apple: "1817329898" }],
    ["2026-02-04", "video", "LIVE TOUR 2025 ||:ONE N' ONLY:|| at 日本武道館", "Blu-ray", "https://www.universal-music.co.jp/one-n-only/products/upxh-9044/", "初の日本武道館公演を収録したグループ初の映像作品。", { catalog: "UPXH-9044（初回限定盤）" }],
    ["2026-04-29", "single", "WARAiNA", "CD", "https://one-n-only.jp/discography/single", "公式ディスコグラフィに掲載のCD発売日。"]
  ] },
  { id: "genjibu", name: "原因は自分にある。", family: "ebidan", source: "https://www.universal-music.co.jp/genjibu/discography/", releases: [
    ["2019-10-09", "single", "原因は自分にある。", "CD", "https://genjibu.jp/news/detail/8", "改名後の全国デビューシングル。"],
    ["2021-01-13", "album", "多世界解釈", "CD", "https://genjibu.jp/news/detail/257", "1stアルバム。"],
    ["2025-10-15", "single", "パラノイドランデブー", "CD", "https://www.universal-music.co.jp/genjibu/news/2025-07-13/", "初回限定盤・ファンクラブ限定盤に映像特典。"],
    ["2025-12-10", "video", "ARENA LIVE 2025 序破急", "Blu-ray", "https://www.universal-music.co.jp/genjibu/news/2025-10-28/", "国立代々木競技場 第一体育館で開催した公演の映像作品。"],
    ["2026-11-11", "single", "ラブリーズン", "CD", "https://www.universal-music.co.jp/genjibu/products/upch-7894/", "初回限定盤には7周年公演の映像が付属。", { catalog: "UPCH-7894（初回限定盤）" }]
  ] },
  { id: "buddiis", name: "BUDDiiS", family: "ebidan", source: "https://stardustrecords.jp/artist/buddiis/", releases: [
    ["2021-05-19", "single", "CLICK ME", "配信", "https://buddiis.com/contents/644504", "配信デビュー曲。"],
    ["2022-08-24", "single", "SM:)LE", "CD", "https://buddiis.com/musics/13507", "初のCDシングル。"],
    ["2023-10-11", "album", "BRiLLiANT", "CD", "https://buddiis.com/musics/14099", "1stアルバム。初回限定盤はBlu-ray付き。"]
  ] },
  { id: "icex", name: "ICEx", family: "ebidan", releases: [
    ["2023-08-16", "single", "CANDY", "CD", "https://www.jvcmusic.co.jp/-/Profile/A028309.html", "ビクターからのメジャーデビューシングル。"],
    ["2024-09-25", "album", "Retro Toy Pop", "CD", "https://www.jvcmusic.co.jp/-/Discography/A028309/VICL-65993.html", "メジャー1stアルバム。限定盤ごとに付属映像が異なる。", { catalog: "VICL-65993（通常盤）" }]
  ] },
  { id: "lienel", name: "Lienel", family: "ebidan", source: "https://lienel.jp/discography", releases: [
    ["2023-07-26", "single", "Love Me Madly", "CD", "https://lienel.jp/discography/single", "2023年に発売されたCDシングル。"],
    ["2024-08-21", "single", "Curry on love／ギラサマ", "CD", "https://lienel.jp/discography/single", "両A面シングル。"],
    ["2026-10-21", "single", "愛のダバダ", "CD", "https://lienel.jp/discography/single", "メジャー2ndシングル。"]
  ] },
  { id: "iiondo", name: "iiONDO", family: "ebidan", source: "https://iiondo.com/discography/", releases: [
    ["2026-08-07", "single", "はつ恋ONDO", "配信", "https://iiondo.com/discography/detail/14/", "デビュー曲の先行配信。"],
    ["2026-10-14", "single", "はつ恋ONDO", "CD", "https://iiondo.com/discography/detail/15/", "CDとして発売された1stシングル。", { catalog: "ZXRC-1293（アヒル盤）" }]
  ] },
  { id: "dish", name: "DISH//", family: "ebidan", source: "https://www.sonymusic.co.jp/artist/DISH/discography/", releases: [
    ["2013-06-19", "single", "I Can Hear", "CD", "https://www.sonymusic.co.jp/Music/Info/DISH/saisei/21011/", "メジャーデビュー作。2022年に再録版が発表された。"],
    ["2016-04-06", "video", "DISH// 日本武道館単独公演 ’16 2DAYS『4 MONKEY MAGIC』", "DVD・Blu-ray", "https://www.sonymusic.co.jp/artist/DISH/discography/SRBL-1696", "日本武道館公演の映像作品。", { catalog: "SRBL-1696（掲載DVD）" }],
    ["2021-02-24", "album", "X", "CD", "https://www.sonymusic.co.jp/artist/DISH/discography/SRCL-11708", "4thフルアルバム。「猫 ～THE FIRST TAKE ver.～」を収録。", { catalog: "SRCL-11708（通常盤）" }]
  ] },
  { id: "prizmax", name: "PRIZMAX（PrizmaX）", family: "ebidan", releases: [
    ["2013-05-29", "single", "Mysterious Eyes／GO!", "CD＋DVD", "https://tower.jp/artist/2733458", "掲載日はCD＋DVDの流通盤。これに先行する発売の記録もある。", { catalog: "SDMC-0104D" }],
    ["2017-03-29", "album", "Gradually", "CD", "https://www.uta-net.com/user/search_index/artist.html?AID=18455", "PrizmaX名義のアルバム。"],
    ["2019-04-17", "album", "FRNKSTN", "CD", "https://www.uta-net.com/user/search_index/artist.html?AID=18455", "PRIZMAXへの表記変更後のアルバム。"]
  ] },
  { id: "magic-boyz", name: "MAGiC BOYZ", family: "ebidan", releases: [
    ["2015-03-18", "single", "MAGiC SPELL ～かけちゃうぞ！ぴっぴっぴっ～", "CD", "https://dist.joshinweb.jp/dp/4582465221498.html", "デビューシングル。", { catalog: "ZXRC-1004" }],
    ["2017-08-30", "album", "第一次成長期 ～Baby to Boy～", "CD", "https://www.youtube.com/watch?v=YWa-wHi5SD8", "コラボ曲などを収録した1stアルバム。"]
  ] }
];
