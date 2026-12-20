"use strict";

// Verified release details, keyed by group and by release date and title.
const discographyDetails = {
  "momoclo": {
    "2022-05-17|祝典": {
      tracks: [
        ["CD",["Opening Ceremony -阿-","PLAY!","ダンシングタンク♡","MYSTERION","満漢全席","BUTTOBI!","ショービズ","HAND","Intermission -闍-","momo","なんとなく最低な日々","stay gold","月色Chainon ももいろクローバーZ ver.","孤独の中で鳴るBeatっ！","手紙","また逢う日まで","Closing Session -梨-"]],
      ],
      trackSource: "https://www.momoclo.net/archives/discography/%E7%A5%9D%E5%85%B8",
    },
    "2010-05-05|行くぜっ！怪盗少女": { tracks: [["通常盤",["行くぜっ！怪盗少女","走れ！","行くぜっ！怪盗少女 (Off Vocal ver.)","走れ！ (Off Vocal ver.)"]]] },
    "2014-10-08|ももクロ春の一大事2014 国立競技場大会 ～NEVER ENDING ADVENTURE 夢の向こうへ～": {
      tracks: [
        ["Day1",["ももいろパンチ","未来へススメ！","行くぜっ！怪盗少女","ピンキージョーンズ","ミライボウル","Z伝説 〜終わりなき革命〜","D’の純情","労働讃歌","猛烈宇宙交響曲・第七楽章「無限の愛」","Z女戦争","サラバ、愛しき悲しみたちよ","GOUNN","泣いてもいいんだよ","DNA狂詩曲","BIONIC CHERRY","PUSH","Chai Maxx","words of the mind -brandnew journey-","いつか君が","ツヨクツヨク","鋼の意志","仮想ディストピア","堂々平和宣言","月と銀紙飛行船","コノウタ","走れ！"]],
        ["Day2",["ももいろパンチ","未来へススメ！","行くぜっ！怪盗少女","ピンキージョーンズ","ミライボウル","Z伝説 〜終わりなき革命〜","D’の純情","労働讃歌","猛烈宇宙交響曲・第七楽章「無限の愛」","Z女戦争","サラバ、愛しき悲しみたちよ","GOUNN","泣いてもいいんだよ","Neo STARGATE","BIRTH Ø BIRTH","黒い週末","Chai Maxx","Believe","いつか君が","灰とダイヤモンド","鋼の意志","CONTRADICTION","堂々平和宣言","オレンジノート","ももクロのニッポン万歳！","あの空へ向かって"]],
      ],
      performances: [
        ["2014/03/15（Day1）","国立競技場","https://www.kingrecords.co.jp/cs/g/gKIXM-174/","momoclo","momoclo-history-20140315"],
        ["2014/03/16（Day2）","国立競技場","https://www.kingrecords.co.jp/cs/g/gKIXM-176/","momoclo","momoclo-history-20140316"],
      ],
      trackSource: "https://www.kingrecords.co.jp/cs/g/gKIXM-174/",
      jacket: "https://www.kingrecords.co.jp/cs/g/gKIXM-174/",
    },
    "2011-07-27|バトル アンド ロマンス": {
      tracks: [
        ["CD・配信",["Z伝説 ～終わりなき革命～","CONTRADICTION","ミライボウル","ワニとシャンプー","ピンキージョーンズ","キミノアト","D'の純情","天手力男","オレンジノート","行くぜっ！怪盗少女","スターダストセレナーデ","コノウタ","ももクロのニッポン万歳！"]],
      ],
    },
    "2019-05-17|MOMOIRO CLOVER Z": {
      tracks: [
        ["CD・配信",["ロードショー","The Diamond Four","GODSPEED","あんた飛ばしすぎ!!","魂のたべもの","Re:Story","リバイバル","華麗なる復讐","MORE WE DO!","レディ・メイ","Sweet Wanderer","天国のでたらめ","The Show"]],
      ],
      trackSource: "https://www.momoclo.net/archives/discography/momoiro-clover-z",
    },
  },
  "team-shachi": {
    "2023-06-28|AWAiTiNG BEAR": { tracks: [["配信",["あなたのトリコ〜究極の愛〜","君にぴったりな歌","アサガオ","勲章"]]], trackSource: "https://www.youtube.com/watch?v=A38nLPNF95c" },
    "2020-10-21|TEAM SHACHI TOUR 2020 〜異空間〜：Spectacle Streaming Show “ZERO”": {
      tracks: [
        ["本編（通常盤）",["SURVIVOR SURVIVOR","DREAMER","Hello, TEAM SHACHI","ROSE FIGHTERS","わたしフィーバー","You!","よろしく人類","カラカラ","シャンプーハット","かなた","Rocket Queen feat. MCU","Rock Away with ヒダカトオル","なくしもの with ヒダカトオル","BURNING FESTIVAL","こだま","ULTRA 超 MIRACLE SUPER VERY POWER BALL","We are...","Chérie!","グラブジャムン","眠れないナイNIGHT!","AWAKE","START","抱きしめてアンセム","MAMA"]],
        ["特典映像「おうち時間LIVE」",["DREAMER","ROSE FIGHTERS","耳をすませば","夢でもいいの"]],
      ],
      performances: [
        ["2020/07/28","無観客配信（会場未確認）","https://wmg.jp/team-shachi/discography/23327","shachi","shachi-history-20200728"],
      ],
      trackSource: "https://wmg.jp/team-shachi/discography/23327",
      jacket: "https://wmg.jp/team-shachi/discography/23327",
    },
    "2014-08-20|ひまつぶし": {
      tracks: [
        ["通常盤",["SPACEひつまぶし supported by ZEN-LA-ROCK","首都移転計画","抱きしめてアンセム","んだって！！","愛の地球祭","いいくらし","アイドンケア","赤味噌Blood","colors","明け星","よろしく人類","カントリーガール","乙女受験戦争"]],
      ],
      jacket: "https://wmg.jp/syachihoko/discography/12565",
    },
    "2017-02-22|おわりとはじまり": {
      tracks: [
        ["CD本編",["プロフェッショナル思春期","START","完全満足NGY","シャンプーハット（おわりとはじまり ver.）","ロードムービー","Cherie","天才バカボン（おわりとはじまり ver.）","Kissy-麺","夢でもいいの","ワタシノユウキ","パレードは夜空を翔ける","ULTRA 超 MIRACLE SUPER VERY POWER BALL","なくしもの"]],
      ],
      trackSource: "https://wmg.jp/syachihoko/discography/17586",
      jacket: "https://wmg.jp/syachihoko/discography/17586",
    },
    "2022-02-16|TEAM": {
      tracks: [
        ["通常盤",["POSITIVE BEAUTIFUL!〜後ろ向きま宣言〜","HORIZON","番狂わせてGODDESS","AWAKE","Rocket Queen feat. MCU","SURVIVOR SURVIVOR","MAMA","JIBUNGOTO","HONEY","かなた","こだま","Rock Away","Today","Rainbow"]],
      ],
      trackSource: "https://wmg.jp/team-shachi/discography/25322",
      jacket: "https://wmg.jp/team-shachi/discography/25322",
      spotify: ["3T7jfHC5BkDgqxOQoIeGlH"],
    },
  },
  "tacoyaki-rainbow": {
    "2019-02-27|軟体的なボヤージュ": { tracks: [["TYPE-A CD",["Rainbow Plane","ウエッサイ・ストーリー","私、ただ恋をしている","アゲたこノーティーFunk","踊れ!命尽きるまで","Rise and Shine!","Boules de poulpes S’il vous plait","SuperSpark","疾風","あなたとの約束"]]] },
    "2018-02-21|なにわンダーランド2017～OH! CIRCUS～": {
      tracks: [
        ["CD DISC 1",["overture～tacoture～","ありがとう たこやきレインボーです","恋するビリケンさん","尼崎テクノ","じゆう！そう！フリーダム！","めっちゃFUNK","ナンバサンバイジャー","なにわのはにわ","オーバー・ザ・たこやきレインボー","にじースターダスト","めっちゃDISCO","どっとjpジャパーン！","サンデーディスカバリー"]],
        ["CD DISC 2",["TACOYAKI's Burning","踊れ！青春カルナバル","たこ虹物語～オーバー・ザ・関ヶ原～","RAINBOW ～私は私やねんから～","なれたらなぁ","絶唱！なにわで生まれた少女たち","めっちゃPUNK","ナナイロダンス","ちゃんと走れ!!!!!!"]],
      ],
      performances: [
        ["2017/11/23","幕張メッセ国際展示場","https://avex.jp/tacoyaki-rainbow/index.html","taco","taco-archive-20171123-1mbcvku"],
      ],
      trackSource: "https://avex.jp/tacoyaki-rainbow/index.html",
      jacket: "https://avex.jp/tacoyaki-rainbow/index.html",
    },
  },
  "milk": {
    "2025-03-05|M!Ⅹ": { tracks: [["CD",["On your mark","エビバディグッジョブ！","LUCKY CALL","イイじゃん","Buffalo Shuffle","Kiss Plan","Diary","ブンブンブン","ハピダン","ブルーシャワー","I CAN DRINK"]]], trackSource: "https://sd-milk.com/musics/19792" },
    "2023-06-14|Jewel": { tracks: [["通常盤",["Aiシャンデリア","topaz","Ribbon","奇跡が空に恋を響かせた","ジブンエール","labyrinth","Break it down","HIKARI","STARS","コトノハ","Milestone"]]], trackSource: "https://victor-store.jp/item/36909" },
    "2025-12-03|M!LK CONCERT TOUR 2025「M!Ⅹ」": {
      tracks: [
        ["ライブ本編",["give you","エビバディグッジョブ！","ハロー！","topaz","LUCKY CALL","Kiss Plan","テレパシー","ブンブンブン","Break it down","Diary","Weekend","Buffalo Shuffle","DEAR LIFE","ブルーシャワー","On your mark","奇跡が空に恋を響かせた","テルネロファイター","Message","イイじゃん","I CAN DRINK","シアワシェイク","アオノオト","ハピダン"]],
      ],
      performances: [
        ["2025/06/14・06/15開催（本編の収録日は未確認）","横浜アリーナ","https://webview-milk2.bitfan.id/contents/998452"],
      ],
      trackSource: "https://news.joysound.com/article/642597",
      jacket: "https://sd-milk.com/contents/998608",
    },
  },
  "one-n-only": {
    "2025-06-18|BLAST": { tracks: [["通常盤",["BLAST","Bittersweet","BOOM BASH"]]], trackSource: "https://one-n-only.jp/musics/18812" },
    "2026-02-04|LIVE TOUR 2025 ||:ONE N' ONLY:|| at 日本武道館": {
      tracks: [
        ["ライブ本編",["Overture","BOOM BASH","YOUNG BLOOD","DOMINO","Set a Fire","Fiesta","DEJAVU","The Light","Hunt","Only One For Me","Video Chat","LUCKY","Map of The Mind","Good Day","Nice Guy","YOU???","HOLIDAY","Freaking Happy","Step Up","Fight or Die","OPEN","Burn it Out","EVOL"]],
        ["アンコール",["Bittersweet","My Love"]],
      ],
      performances: [
        ["2025/05/10","日本武道館","https://www.universal-music.co.jp/one-n-only/products/upxh-1102/","one-n-only","one-n-only-archive-20250510-1okaio6"],
      ],
      trackSource: "https://www.universal-music.co.jp/one-n-only/products/upxh-1102/",
      jacket: "https://www.universal-music.co.jp/one-n-only/products/upxh-1102/",
    },
    "2024-10-02|Fiesta": {
      tracks: [
        ["通常盤 CD",["Fiesta","R.U.S.H","Free Hug","DOMINO","Too Much","Burn it out"]],
        ["初回限定盤の追加曲",["ALL OUT"]],
      ],
      trackSource: "https://one-n-only.jp/musics/18870",
      spotify: ["2kU0rdGTwTmVj3xJMLPLrN","Special Edition"],
    },
  },
  "genjibu": {
    "2025-10-15|パラノイドランデブー": { tracks: [["通常盤",["パラノイドランデブー","ビネットネット","希望的観測の定義"]]], trackSource: "https://www.universal-music.co.jp/genjibu/products/upch-6048/" },
    "2026-11-11|ラブリーズン": { tracks: [["初回限定盤 CD",["ラブリーズン","火宴","逃光行"]]] },
    "2025-12-10|ARENA LIVE 2025 序破急": {
      tracks: [
        ["ライブ本編",["無限シニシズム","Museum:0","in the Fate","0to1の幻想","嘘から始まる自称系","LLL","フィナーレ","蝋燭","夏の二等辺大三角形","方程式は恋模様","シェイクスピアに学ぶ恋愛定理","推論的に宇宙人","マルチバース・アドベンチャー","Go to the Moon","多分、僕のソネット","原因は君にもある。","貴方らしく","『誰も知らない歌』","Mania","Operation Ego","遊戯的反逆ノススメ","Paradox Re:Write","因果応報アンチノミー"]],
      ],
      performances: [
        ["2025/07/13","国立代々木競技場 第一体育館","https://ebidan.jp/news/detail/3002178","genjibu","genjibu-live-20250713-1737668"],
      ],
      trackSource: "https://www.universal-music.co.jp/genjibu/products/upxh-1096/",
      jacket: "https://www.universal-music.co.jp/genjibu/products/upxh-1096/",
    },
    "2021-01-13|多世界解釈": {
      tracks: [
        ["通常盤",["柘榴","嗜好に関する世論調査","嘘から始まる自称系","In the Nude","スノウダンス","夢に唄えば","シェイクスピアに学ぶ恋愛定理","幽かな夜の夢","原因は自分にある。","ネバーエンドロール"]],
        ["初回限定盤の追加曲",["ラベンダー［仮想げんじぶ空間 Piano ver.］"]],
      ],
      trackSource: "https://genjibu.jp/discography/?page=5",
      spotify: ["5lM8pmuHdqm1k7ZO2d5XpK"],
    },
  },
  "dish": {
    "2021-02-24|X": { tracks: [["通常盤",["ルーザー","QQ","ニューノーマル","猫 ～THE FIRST TAKE ver.～","あたりまえ","Seagull","rock‘n’roller","NOT FLUNKY","君の家しか知らない街で","僕らが強く。","未完成なドラマ","バースデー"]]], trackSource: "https://www.sonymusic.co.jp/artist/DISH/discography/SRCL-11708" },
    "2016-04-06|DISH// 日本武道館単独公演 ’16 2DAYS『4 MONKEY MAGIC』": {
      tracks: [
        ["ライブ本編",["VTR①　オープニング","Shall We Dance????","サイショの恋～モテたくて～","KLAP","＜ＭＣ＞","THE PHANTOM","ピーターパンシンドローム","デート＠ショッピングモール","ギブミーチョコレート！","VTR② 4MONKEY MAGIC SHOW","こんな僕に舞い降りた魔法","俺のアモール","言えやしないよ・・・","Pa　Pa　Pa　パンティー！","Dr. Please!!","HipPopCorn","VTR③　お年玉チャレンジ","皿に走れ!!!!","I Can Hear","＜ＭＣ＞","好きになってくれてありがとう","VTR④　万年皿組","＜学校コント＞","クイズ！恋するキンコンカン！","VTR⑤　チャレンジコーナー","RYUJI ポールダンス","MASAKI ラテンダンス","To-i タップダンス","TAKUMI バレエダンス","GRAND HAPPY","＜ＭＣ＞","FREAK SHOW","ザ・ディッシュ～とまらない青春 食欲編～","晴れるYA！","FLAME","＜ＭＣ＞","俺たちルーキーズ","VTR⑥　エンディング","＜ＭＣ＞","変顔でバイバイ!!"]],
        ["特典映像",["DISH// BUDOKAN DOCUMENTARY 2016","元日公演ダイジェスト","俺たちルーキーズ（マルチアングル）"]],
      ],
      performances: [
        ["2016/01/02（本編）・01/01（特典ダイジェスト）","日本武道館","https://dish-web.com/disco/detail/54/"],
      ],
      trackSource: "https://dish-web.com/disco/detail/54/",
      jacket: "https://dish-web.com/disco/detail/54/",
    },
  },
  "ebichu": {
    "2019-03-13|MUSiC": { tracks: [["CD",["Family Complex","イート・ザ・大目玉","明日もきっと70点 feat.東雲めぐ","踊るロクデナシ","曇天","でかどんでん","BUZZER BEATER","日進月歩","星の数え方","COLOR feat.ももいろクローバーZ","シンガロン・シンガソン（MUSiC ver.）","元気しかない！"]]] },
    "2012-05-05|仮契約のシンデレラ": { tracks: [["通常盤",["仮契約のシンデレラ","放課後ゲタ箱ロッケンロールMX","結果オーライ","仮契約のシンデレラ（Less Vocal）","放課後ゲタ箱ロッケンロールMX（Less Vocal）","結果オーライ（Less Vocal）"]]], trackSource: "https://www.shiritsuebichu.jp/discography/karikeiyaku-no-cinderella/" },
    "2026-12-09|スーパーブルー": {
      tracks: [
        ["CD・配信",["スーパーブルー","スーパーブルー (Acoustic ver.)","スーパーブルー (Instrumental)"]],
      ],
      trackSource: "https://www.shiritsuebichu.jp/discography/superblue_sg/",
      jacket: "https://www.shiritsuebichu.jp/discography/superblue_sg/",
    },
    "2026-08-26|スーパーブルー": {
      tracks: [
        ["配信",["スーパーブルー"]],
      ],
      trackSource: "https://www.shiritsuebichu.jp/discography/superblue/",
    },
  },
  "three-b-junior": {
    "2016-09-07|3B junior ファースト・アルバム 2016": {
      tracks: [
        ["CD・配信",["Stardust Fantasia","恋メラ","ギリギリサマー","WARE-WARE-WA","お願いメテロティス","HAPPY★LOOPER","スパイス少女","STAND UP !!!","ゆめかなエール","たんぽぽ","青春ペダル","未知とのSo Good!!","友情のPlanet","WEE FIGHT OH!!!!! [miyamoto ver.]","走れ！","原色エモーション","想い星"]],
      ],
      trackSource: "https://www.youtube.com/watch?v=BMAft4zyuxQ",
    },
  },
  "batten-girls": {
    "2020-10-28|ふぁん": {
      tracks: [
        ["CD・配信",["ふぁんtasy","スウィンギタイ","MILLION SUMMERS","OTOMEdeshite","でぃすたんす","OiSa","Dancer in the night","ジャン！ジャン！ジャン！","ありがとーと","Dear My Blues","Just mean it!","Over","Happy"]],
      ],
      jacket: "https://battengirls.com/musics/13609",
    },
    "2022-10-19|九祭": {
      tracks: [
        ["動画盤 CD",["OiSa (2021 ver.)","わたし、恋始めたってよ！","YOIMIYA","御祭sawagi","さがしもの","和・華・蘭","沸く星","Bright & Breezy","南風音頭","禊 the MUSIC","虹ノ湊","OiSa PARKGOLF REMIX"]],
      ],
      jacket: "https://battengirls.com/musics/13617",
    },
  },
  "tohoku": {
    "2020-04|東北インバウンド": { tracks: [["CD",["伊達サンバ","天下一品 ～みちのく革命～ 2020ver.","Trophy Girl","ハイテンションサマー！ 2020ver.","トラベル","ウィンターのアゲアゲバッコーン！","いただきランチャー","おのぼりガール","sister","百花繚乱物語","Burnnin’ Heart","No Make","桜プロミス"]]] },
    "2021-06-06|東京インベーダー": {
      tracks: [
        ["通常盤",["re;star","HANA","うぢらとおめだづ！","気楽に行こうよ","深夜特急","Whatever","Action！","未成年","Fly Out","Being","ワンダフル東北 ～New ver.～"]],
      ],
      spotify: ["0Qqq2BAiT9LywnkkgrQPl0"],
    },
    "2026-08-05|いぎなりベスト": {
      tracks: [
        ["表題盤",["天下一品 ～みちのく革命～2020 ver.","ハイテンションサマー！2020 ver.","トラベル - BEST ver.","いただきランチャー - BEST ver.","おのぼりガール - BEST ver.","百花繚乱物語","Burnin'Heart","No Make","re;star","らゔ♡戦セーション","デコ！","この夏のヒロWin！","永遠に∞"]],
      ],
      jacket: "https://madeintohoku.com/musics/21606",
    },
    "2024-04-06|東北産万博": {
      tracks: [
        ["CD",["大勝利宣言","狂くるどっかーん♡","ゾンビソサエティー","沼れ！マイラバー","恋愛フィルター","TOHOKUちゃんぷるー","トーホク・ラブ・ストーリー ～恋はいつも突然に～","轟","イヤギハジャ","ぱんださん","旅の途中","東京アレルギー"]],
      ],
      trackSource: "https://madeintohoku.com/contents/729971",
      spotify: ["5bmOn7DSAR3ZLhUkRFcb6N"],
    },
  },
  "ukka": {
    "2022-11-16|青春小節": {
      tracks: [
        ["CD",["アフタヌーン・グラフィティ","空想トラベル","Killer Lips","コリオリ","Viva La Vida","ラブパレード"]],
      ],
      trackSource: "https://www.teichiku.co.jp/artist/ukka/discography/TECI-1747.html",
      jacket: "https://www.teichiku.co.jp/artist/ukka/discography/TECI-1747.html",
    },
  },
  "hachimitsu-rocket": {
    "2018-08-08|花火と漫画とチョコと雨": {
      tracks: [
        ["通常盤",["花火と漫画とチョコと雨","MOTTO MOTTO!!","花火と漫画とチョコと雨 (off vocal)","MOTTO MOTTO!! (off vocal)"]],
      ],
      trackSource: "https://www.youtube.com/watch?v=vmAbZBQFFwY",
    },
  },
  "amefurasshi": {
    "2022-05-24|Drop": { tracks: [["CD",["ARTIFICIAL GIRL","DROP DROP","BAD GIRL","Lucky Number","Blue","Drama","SENSITIVE","MICHI","DISCO-TRAIN","UNDER THE RAIN","MOI"]]], trackSource: "https://lp.p.pia.jp/article/news/227467/index.html" },
    "2024-09-10|Flora": {
      tracks: [
        ["CD・配信",["4Petals","Flora","Ready Now","イニミニマニモ","HICCUP","Squall","ALIVE","Desire","Flower of love","CLEVER","Secret","COOL HOT SWEET LOVE","SPIN"]],
      ],
      trackSource: "https://www.youtube.com/watch?v=eiNcVVrT7HQ",
    },
  },
  "lumiunion": {
    "2022-02-23|花咲む": {
      tracks: [
        ["CD・配信",["Overture ～浪江発の風にのって～","なみえのわ","桜梅桃李夢物語","ミライイロの花","あるけあるけ","ほれ、あいべ！","それぞれのハタ","いつかまた浪江の空を","つながる、ウンメイ","ハレノヒの足跡","またキミと。"]],
      ],
      jacket: "https://store.kingrecords.co.jp/shop/g/gKICS-94023/",
    },
    "2024-12-04|会いに行っていいですか": {
      tracks: [
        ["CD（確認分・曲順未確認）",["会いに行っていいですか","いろむすび","桜梅桃李夢物語・弐","なみえのわ（2024 ver.）","またキミと。（2024 ver.）","バディ・フィルム","ロマンスはエチュード","二十歳"]],
      ],
      trackSource: "https://www.kingrecords.co.jp/cs/g/gKICS-94184/",
      jacket: "https://www.kingrecords.co.jp/cs/g/gKICS-94184/",
    },
  },
  "re-ge": {
    "2026-06-03|0秒前": {
      tracks: [
        ["CD・配信",["0秒前","きっと、いまが青春。","イチゴソーダ","0秒前（Instrumental）","きっと、いまが青春。（Instrumental）","イチゴソーダ（Instrumental）"]],
      ],
      trackSource: "https://re-ge.com/schedule/item-189/",
      spotify: ["3PqkzaaIQZy4VpM9xaIHn1","配信版"],
    },
  },
  "bullettrain": {
    "2024-11-06|AwA AwA": { tracks: [["通常盤",["AwA AwA","クリスマス・イブ","JOKER FACE"]]], trackSource: "https://www.universal-music.co.jp/bullettrain/products/upch-7697/" },
    "2026-05-13|ガチ夢中！": {
      tracks: [
        ["CD",["ガチ夢中！","C’est la vie","STEP BY STEP"]],
      ],
    },
  },
  "sakurashimeji": {
    "2025-10-22|唄うこと、謳うこと": {
      tracks: [
        ["通常盤",["ガラクタ","明日を","春が鳴った","いつかサヨナラ","生きるよ","ただ君が","スパイス","英雄のススメ","who!","ランドリー","大好きだったあの子を嫌いになって","normal"]],
      ],
      trackSource: "https://victor-store.jp/item/104138",
      jacket: "https://victor-store.jp/item/104138",
    },
    "2025-04-18|春が鳴った": {
      tracks: [
        ["配信",["春が鳴った"]],
      ],
      trackSource: "https://music.apple.com/us/album/1804023379",
    },
  },
  "super-dragon": {
    "2016-11-16|Pendulum Beat!": { tracks: [["A盤",["Pendulum Beat!","Ooh! Ooh!"]]] },
    "2024-03-06|New Rise": { tracks: [["通常盤",["New Rise","Gotta Keep It Going On","Breakdown Anthem"]]] },
    "2026-12-09|STAR": { tracks: [["CD本編",["本能","Break off","So Woo (2026 Remix)","Call Me Asap","Tomodachi","NUMBER","She & Me","Concealer","One More Dance","FIT CHECK","Studio","STAR"]]] },
    "2025-06-11|SUPER X": {
      tracks: [
        ["CD・配信",["CHAPTER1 – X DAY","New Rise","Downforce","Dreamland","CHAPTER2 – X point","Hallucination of Love","Sweets","NPC","Athena","Good Times & Tan Lines","CHAPTER3 – you X me","DOG","Omaejanai","CHAPTER4 – SUPER X","Dark Heroes"]],
      ],
      jacket: "https://super-dragon.jp/discography/super-x/",
    },
  },
  "buddiis": {
    "2021-05-19|CLICK ME": { tracks: [["配信",["CLICK ME"]]], trackSource: "https://buddiis.com/contents/644504" },
    "2023-10-11|BRiLLiANT": {
      tracks: [
        ["CD・配信",["Koi to me","Glow Gold","Brightness","Mr.Freak Out","Magic","Lack","P.A.R.T.Y","WE HIGH","BUD","SUNSHINE"]],
      ],
      jacket: "https://buddiis.com/musics/14099",
    },
    "2022-08-24|SM:)LE": {
      tracks: [
        ["CD・配信",["SM:)LE","RISE IN LOVE"]],
      ],
      trackSource: "https://buddiis.com/contents/644643",
    },
  },
  "icex": {
    "2024-09-25|Retro Toy Pop": {
      tracks: [
        ["通常盤",["Retro Toy Pop","CANDY","Hollywood","ダイ キ ライ","シブヤ 午後6時","CARNIVAL","listen to your heart","Butterfly Echo","恋ソーダ","Dash and Rush","ビリミ","Destiny"]],
      ],
      jacket: "https://www.jvcmusic.co.jp/-/Discography/A028309/VICL-65993.html",
    },
  },
  "iiondo": {
    "2026-08-07|はつ恋ONDO": { tracks: [["先行配信",["はつ恋ONDO"]]] },
    "2026-10-14|はつ恋ONDO": {
      tracks: [
        ["温度計盤",["はつ恋ONDO","夢の途中で","未完成ラブソング"]],
      ],
      trackSource: "https://victor-store.jp/item/110084",
      jacket: "https://victor-store.jp/item/110084",
    },
  },
  "bolt": {
    "2021-05-19|スマイルフラワー": {
      tracks: [
        ["初回限定盤 CD",["スマイルフラワー","星が降る街"]],
      ],
      trackSource: "https://www.oricon.co.jp/prof/763679/products/1390672/1/",
    },
  },
  "ebissh": {
    "2017-12-13|マイ・フレンド／キミでいっぱい": {
      tracks: [
        ["A盤",["マイ・フレンド","キミでいっぱい","今日は家に帰らないで"]],
      ],
      trackSource: "https://one-n-only.jp/musics/18900",
    },
  },
  "lienel": {
    "2024-08-21|Curry on love／ギラサマ": {
      tracks: [
        ["TYPE-A",["Curry on love","ギラサマ","Awesome day"]],
      ],
      trackSource: "https://lienel.jp/discography/single",
    },
  },
  "bolt": {
    "2020-07-15|POP": { tracks: [["通常盤",["星が降る街（ALBUM ver.）","足音","BON-NO BORN","宙に浮くぐらい","SLEEPY BUSTERS","わたし色のトビラ","axis","スーパースター","夜更けのプロローグ（ALBUM ver.）","寝具でSING A SONG","ここから（ALBUM ver.）"]]], trackSource: "https://www.billboard-japan.com/goods/detail/643157" },
  },
  "tokisen": {
    "2024-05-29|最上級にかわいいの！": { tracks: [["CD（全8曲収録の形態）",["最上級にかわいいの！","ししし！","ときめきパーティ","リトライ、青春！","最上級にかわいいの！（instrumental）","ししし！（instrumental）","ときめきパーティ（instrumental）","リトライ、青春！（instrumental）"]]], trackSource: "https://toki-sen.com/musics/14972" },
    "2024-01-24|ときめく恋と青春": { tracks: [["CD DISC 1",["ハピラブルー！","かわいいメモリアル","最上級にかわいいの！","君と過ごす日々","STAR","Sora","大、大、大すきっ！","夢がとまらない！","LOVE イヤイヤ期","ハピラブルー！（instrumental）","最上級にかわいいの！（instrumental）","君と過ごす日々（instrumental）","大、大、大すきっ！（instrumental）","夢がとまらない！（instrumental）"]]] },
    "2025-08-27|ハートな胸の内♡／超最強": { tracks: [["CD（公式告知掲載の形態）",["ハートな胸の内♡","超最強","シンデレラのラララ♡","ハートな胸の内♡（instrumental）","超最強（instrumental）","シンデレラのラララ♡（instrumental）"]]], trackSource: "https://toki-sen.com/contents/957404" },
  },
  "prizmax": {
    "2017-03-29|Gradually": { tracks: [["通常盤",["Gradually","Pleasure","Sing it!","Angel","REBORN","my girl","UP＜UPBEAT","Never","Someday","Just Revolution","Mysterious Eyes (New Version)","It’s Love","FANTASISTA","Three Things"]]], trackSource: "https://www.suruga-ya.jp/product/detail/220222732" },
  },
  "rock-a-japonica": {
    "2017-11-15|Magical View": { tracks: [["CD本編",["OVERTURE","ワールドピース","WEE FIGHT OH!!!!!","ぶっちぎりデイズ！！","Chillっ子同盟","ASTRO GIRL","教歌SHOCK!","放課後アフタースクール","BUSY","だけどユメ見る","わたしの地図","タンバリン、凛々","歌いたいのうた"]]], trackSource: "https://www.youtube.com/watch?v=EKAB_NZCAQE" },
  },
  "crown-pop": {
    "2023-11-07|LOVE": { tracks: [["CD",["一途回路","青春Bicycle","恋は月曜日","初めての終わり","君にThank you!!","キミリプホリック (LOVE ver.)"]]], trackSource: "https://www.youtube.com/watch?v=SvtViPhQ5O4" },
  },
  "satori": {
    "2017-11-15|ヘルプ ユー": { tracks: [["A盤",["ヘルプ ユー","gomenne"]]], trackSource: "https://one-n-only.jp/musics/18901" },
    "2018-05-09|WE/GO": { tracks: [["A盤",["WE/GO","Stay Alive"]]], trackSource: "https://www.youtube.com/watch?v=PvxRkKD-Iko" },
  },
  "magic-boyz": {
    "2017-08-30|第一次成長期 ～Baby to Boy～": { tracks: [["純マジボ盤",["マジボのテーマ〜Baby to Boy〜","Do The D-D-T!!","ハミダス","illson feat.NIPPS、オカモトレイジ(OKAMOTO'S)","MOTE☆MAGiC 2017","俺の髪は黒","MAGiC SPELL〜かけちゃうぞ！ぴっぴっぴっ〜","オレでしょ？？","DK GO!!!","調子のってる⤴","MAGiC RiDE 2017","ドンマイ〜The Shock Doctorine Mix〜","Oh!!!受験☆Night Fever","でも、ダメ、ゼッタイ","ありのままでマジボ","3.141592"]]], trackSource: "https://www.youtube.com/watch?v=YWa-wHi5SD8" },
  },
};
