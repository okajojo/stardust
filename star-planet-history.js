"use strict";

const timelineGroups = [
  { id: "momoclo", name: "ももいろクローバーZ", setlist: "momoclo", events: [
    ["2008年", "start", "ももいろクローバーとして結成。", "公式ライブヒストリー", "https://www.momoclo.net/mcz_history/", ["結成時メンバー（6人）", "高城れに、百田夏菜子、玉井詩織、高井つき奈、伊倉愛美、和川未優"]],
    ["2010年5月", "event", "「行くぜっ！怪盗少女」でメジャーデビュー。", "キングレコード", "https://www.kingrecords.co.jp/cs/artist/artist.aspx?artist=40072"],
    ["2011年4月", "member", "早見あかりが脱退。グループ名をももいろクローバーZに改名。", "公式プロフィール", "https://www.momoclo.net/profile"],
    ["2012年12月", "event", "NHK紅白歌合戦に初出場。", "公式プロフィール", "https://www.momoclo.net/profile"],
    ["2014年3月", "event", "国立競技場で「ももクロ春の一大事2014」を開催。", "公式ライブヒストリー", "https://www.momoclo.net/mcz_history/"],
    ["2018年1月21日", "member", "有安杏果が卒業し、4人体制へ。", "公式記念映像", "https://www.youtube.com/watch?v=Zx1-mEFXchk"],
    ["2018年5月", "event", "結成10周年記念公演を東京ドームで開催。", "公式ライブヒストリー", "https://www.momoclo.net/mcz_history/"]
  ] },
  { id: "ebichu", name: "私立恵比寿中学", setlist: "ebi", events: [
    ["2009年8月", "start", "私立恵比寿中学を結成。", "タワーレコードの年表", "https://tower.jp/article/interview/2012/11/21/b691/b691_01", ["結成時メンバー（5人）", "瑞季、真山りか、奏音、宇野愛海、宮﨑れいな"]],
    ["2012年5月5日", "event", "「仮契約のシンデレラ」でメジャーデビュー。", "ソニーミュージック", "https://www.sonymusic.co.jp/artist/ebichu/profile/"],
    ["2013年12月8日", "event", "さいたまスーパーアリーナで単独公演「エビ中のスター・コンダクター」を開催。", "TBSの発表", "https://prtimes.jp/main/html/rd/p/000000360.000003065.html"],
    ["2021年5月", "member", "桜木心菜、小久保柚乃、風見和香が転入（加入）。", "smart Webのインタビュー", "https://smartmag.jp/archives/35648/"],
    ["2022年12月16日", "member", "柏木ひなたが卒業。", "デイリースポーツ", "https://www.daily.co.jp/gossip/2022/10/01/0015687226.shtml"],
    ["2022年12月17日", "member", "桜井えま、仲村悠菜が正式加入し、10人体制へ。", "デイリースポーツ", "https://www.daily.co.jp/gossip/2022/10/01/0015687226.shtml"],
    ["2024年11月25日", "member", "星名美怜のグループ活動が終了。", "グループ公式発表", "https://www.shiritsuebichu.jp/news/14269/"],
    ["2025年6月28日", "member", "小林歌穂が卒業。", "グループ公式発表", "https://www.shiritsuebichu.jp/news/14669/"]
  ] },
  { id: "team-shachi", name: "TEAM SHACHI（チームしゃちほこ）", status: "解散", periodNote: "路上デビューから", setlist: "shachi", events: [
    ["2012年4月7日", "start", "前年に結成したチームしゃちほこが名古屋城で路上デビュー。", "ORICON NEWSの2012年記事", "https://www.oricon.co.jp/news/2017836/full/", ["2011年の初披露時（5人）", "秋本帆華、咲良菜緒、安藤ゆず、大黒柚姫、坂本遥奈。伊藤千由李は同年11月に加入し、路上デビュー時は6人。"], ["初披露と加入の記録（ファン資料）", "https://mixi.jp/view_community.pl?id=5748214"]],
    ["2016年9月29日", "member", "安藤ゆずが卒業。", "公式ドキュメンタリー", "https://www.youtube.com/watch?v=ZLEVh1tP9EQ"],
    ["2016年11月", "event", "初の横浜アリーナ単独公演を開催。", "オリコン", "https://www.oricon.co.jp/news/2081417/full/"],
    ["2018年10月22日", "member", "伊藤千由李が卒業。秋本帆華、咲良菜緒、坂本遥奈、大黒柚姫の4人体制へ。", "ロッキング・オン", "https://rockinon.com/news/detail/181057"],
    ["2018年10月23日", "event", "TEAM SHACHI名義で活動を開始。", "ロッキング・オン", "https://rockinon.com/news/detail/181057"],
    ["2025年12月13日", "end", "名古屋城で「TEAM SHACHI 最終SHOW ～晴れ晴れ～」を開催し、解散。", "公式ライブ映像", "https://www.youtube.com/watch?v=jBgRsToJGBM"]
  ] },
  { id: "tacoyaki-rainbow", name: "たこやきレインボー", status: "活動終了", setlist: "taco", events: [
    ["2012年9月", "start", "関西を拠点とするグループとして結成。", "たこ虹アーカイブス（当時のイベント記録）", "https://w.atwiki.jp/taconijiarchives/pages/12.html", ["結成発表時のメンバー（7人）", "小池優花、堀くるみ、奈良崎とわ、新井まりあ、根岸可蓮、春名真依、彩木咲良"]],
    ["2014年11月23日", "event", "日本青年館で「なにわンダーランド2014」を開催。", "デビュー", "https://deview.co.jp/News?am_article_id=2045040"],
    ["2016年4月13日", "event", "「ナナイロダンス」でavex traxからメジャーデビュー。", "公式活動年表", "https://page.line.me/393jnecq/showcase/77910561070125/item/77911064385246"],
    ["2021年5月9日", "member", "堀くるみ、彩木咲良、清井咲希、根岸可蓮、春名真依の5人全員が卒業。", "春名真依の公式ブログ", "https://blog.stardust.co.jp/stardustplanet/archives/11790"],
    ["2021年7月31日", "end", "大阪・南港ATCでグループのラストライブを開催。", "Lmaga.jp", "https://www.lmaga.jp/news/2021/08/305696/"],
    ["2022年4月", "event", "卒業後に構想していた5人の新プロジェクトの立ち上げを断念したと発表。", "オリコン", "https://www.oricon.co.jp/news/2229901/full/"]
  ] },
  { id: "three-b-junior", name: "3B junior", status: "活動終了", setlist: "three-b-junior", events: [
    ["2014年11月", "start", "アイドルグループとして本格的に活動開始。", "公式アルバム紹介映像", "https://www.youtube.com/watch?v=BMAft4zyuxQ", ["本格始動期のメンバー（26人）", "愛来、雨宮かのん、市川優月、内山あみ、うらん、大平ひかる、奥澤レイナ、小田垣陽菜、公野舞華、栗本柚希、小島はな、斎藤夏鈴、椎名るか、鈴木萌花、高井千帆、塚本颯来、内藤るな、中原咲耶、中村優、永山真愛、葉月智子、華山志歩、播磨怜奈、平瀬美里、澪風、森青葉"]],
    ["2018年10月", "event", "リーフシトロン、奥澤村などのグループ内ユニットが活動終了。", "JOYSOUND 音楽ニュース", "https://news.joysound.com/article/304631"],
    ["2018年11月3日", "member", "奥澤レイナ、小田垣陽菜、栗本柚希、斎藤夏鈴、中原咲耶、中村優、永山真愛、葉月智子が卒業。", "JOYSOUND 音楽ニュース", "https://news.joysound.com/article/306592"],
    ["2018年11月3日", "end", "「Cell Division～細胞分裂～」をもってグループ活動を終了。", "JOYSOUND 音楽ニュース", "https://news.joysound.com/article/306592"]
  ] },
  { id: "tokisen", name: "超ときめき♡宣伝部", status: "活動終了予定", setlist: "toki", events: [
    ["2015年4月11日", "start", "ときめき♡宣伝部として結成。", "文化通信", "https://pro.bunkatsushin.com/news/article.aspx?id=118526", ["結成時メンバー（5人）", "辻野かなみ、小泉遥香、坂井仁香、吉川ひより、永坂真心"]],
    ["2020年4月", "member", "菅田愛貴が加入し、超ときめき♡宣伝部に改名。", "スターダスト公式プロフィール", "https://www.stardust.co.jp/talent/section3/sendenbu/"],
    ["2025年4月11日", "event", "結成10周年。", "スターダスト公式プロフィール", "https://www.stardust.co.jp/talent/section3/sendenbu/"],
    ["2026年3月29日", "member", "ぴあアリーナMMの公演をもって杏ジュリアが卒業。", "公式卒業発表", "https://toki-sen.com/contents/1034214"],
    ["2026年7月1日", "event", "2027年春頃に活動を終了すると発表。", "TBS NEWS DIG", "https://newsdig.tbs.co.jp/articles/-/2772899?display=1"],
    ["2027年4月24・25日", "plan", "最後のワンマンライブ「行くぜ！超ときめき♡宣伝部 at 横浜スタジアム」を開催予定。", "公式公演情報", "https://toki-sen.com/contents/1135093"]
  ] },
  { id: "batten-girls", name: "ばってん少女隊", setlist: "batt", events: [
    ["2015年6月", "start", "スターダスト福岡営業所のメンバー6人で結成。", "ビクターエンタテインメント", "https://www.jvcmusic.co.jp/-/Profile/A025402.html", ["結成時メンバー（6人）", "希山愛、上田理子、春乃きいな、瀬田さくら、西垣有彩、星野蒼良"]],
    ["2016年4月", "event", "「おっしょい！」でメジャーデビュー。", "ビクターエンタテインメント", "https://www.jvcmusic.co.jp/-/Profile/A025402.html"],
    ["2021年4月", "member", "蒼井りるあ、柳美舞が加入。", "Real Sound", "https://realsound.jp/2021/04/post-736107.html"],
    ["2024年12月7日", "member", "結成時からのメンバー、瀬田さくらが卒業。", "公式卒業発表", "https://battengirls.com/contents/772529"],
    ["2025年3月", "member", "浅井アヤネ、逢里みう、日南心那の加入を発表。", "JOYSOUND 音楽ニュース", "https://news.joysound.com/article/616529"],
    ["2025年", "event", "結成10周年ライブを開催。", "JOYSOUND 音楽ニュース", "https://news.joysound.com/article/635032"],
    ["2026年2月6日", "member", "浅井アヤネのグループでの活動が終了。", "グループ公式発表", "https://battengirls.com/contents/1037670"]
  ] },
  { id: "tohoku", name: "いぎなり東北産", setlist: "tohoku", events: [
    ["2015年", "start", "東北を拠点とするグループとして結成。", "当時の公式告知を収録したライブ記録", "https://note.com/iginariwiki/n/n1c0c15072040", ["初ステージ（2015年8月9日）の出演メンバー（5人）", "律月ひかる、湊梨紗、北美梨寧、葉月結菜、安杜羽加"]],
    ["2018年12月", "member", "吉瀬真珠が加入。", "本人の公式ブログ", "https://blog.stardust.co.jp/stardustplanet/archives/4671"],
    ["2025年7月9日", "event", "初の単独日本武道館公演「TOHOKU9」を開催。", "公式公演特設ページ", "https://madeintohoku.com/pages/tohoku9"],
    ["2025年8月9日", "event", "avex traxからメジャーデビュー。", "エイベックス", "https://avexnet.jp/news/1025671"]
  ] },
  { id: "crown-pop", name: "CROWN POP", status: "解散", setlist: "crown-pop", events: [
    ["2015年8月8日", "start", "CROWN POPを結成。", "グループの沿革（Wikipedia保存版）", "https://www.wikipedia-is-dead.com/wiki/CROWN%20POP", ["結成時メンバー（6人）", "岡崎瑠花、山崎美月、田中咲帆、山本花織、里菜、三田美吹"]],
    ["2020年9月27日", "member", "山本花織が主催ライブを最後に活動終了。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/134077/index.html"],
    ["2024年8月8日", "end", "Zepp Shinjukuでラストライブ「僕らのうた」を開催し、解散。", "Billboard JAPAN", "https://www.billboard-japan.com/d_news/detail/139627/2"]
  ] },
  { id: "ukka", name: "ukka（桜エビ〜ず）", status: "解散", setlist: "ukka", events: [
    ["2015年", "start", "私立恵比寿中学の妹分ユニット、桜エビ〜ずとして結成。", "結成経緯の記録", "https://ameblo.jp/pinkshrimper/entry-12222951721.html", ["桜エビ〜ず発足時のメンバー（4人）", "水春、川瀬あやめ、村星りじゅ、桜井美里"]],
    ["2019年11月", "event", "桜エビ〜ずからukkaに改名。", "テイチク公式プロフィール", "https://www.imperialrecords.jp/artist/ukka/profile/"],
    ["2021年9月", "member", "結城りな、葵るりが加入。", "テイチク公式プロフィール", "https://www.imperialrecords.jp/artist/ukka/profile/"],
    ["2022年11月", "event", "ミニアルバム『青春小節』でメジャーデビュー。", "テイチク公式プロフィール", "https://www.imperialrecords.jp/artist/ukka/profile/"],
    ["2026年5月24日", "end", "ラストライブ「ukka Final Chapter」をもって解散。", "JOYSOUND 音楽ニュース", "https://news.joysound.com/article/673586"]
  ] },
  { id: "rock-a-japonica", name: "ロッカジャポニカ", status: "活動終了", events: [
    ["2015年", "start", "3B juniorの選抜ユニットの正式名「ロッカジャポニカ」を発表。", "楽天チケットのプロフィール", "https://ticket.rakuten.co.jp/artist/art709103/", ["ユニット名発表時のメンバー（5人）", "内山あみ、内藤るな、椎名るか、高井千帆、平瀬美里"]],
    ["2016年1月27日", "event", "「ワールドピース」でメジャーデビュー。", "デビュー", "https://deview.co.jp/News?am_article_id=2063103"],
    ["2019年4月29日", "end", "中野サンプラザでの公演を最後に活動終了。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/48862/index.html"]
  ] },
  { id: "hachimitsu-rocket", name: "はちみつロケット", status: "解散", events: [
    ["2014年", "start", "3B junior内で結成。", "BARKS", "https://barks.jp/news/805378/", ["結成時メンバー（7人）", "雨宮かのん、澪風、華山志歩、公野舞華、塚本颯来、播磨怜奈、森青葉"]],
    ["2018年", "event", "メジャーデビュー。", "WEBザテレビジョン", "https://thetv.jp/person/2000010720/"],
    ["2020年12月6日", "end", "日テレらんらんホールで解散ライブを開催。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/149257/index.html"]
  ] },
  { id: "amefurasshi", name: "AMEFURASSHI（アメフラっシ）", status: "解散", events: [
    ["2018年11月3日", "start", "3B juniorのメンバーからアメフラっシが誕生。", "結成直後の公式ブログ", "https://ameblo.jp/amefurasshi/entry-12808773850.html", ["結成時メンバー（5人）", "愛来、市川優月、小島はな、鈴木萌花、大平ひかる"]],
    ["2019年12月", "member", "大平ひかるが脱退し、4人体制へ。", "J-Enta", "https://www.j-enta.com/ja/artist/320/"],
    ["2021年11月", "event", "グループ名の表記をAMEFURASSHIに変更。", "J-Enta", "https://www.j-enta.com/ja/artist/320/"],
    ["2026年3月13日", "end", "品川ステラボールで最終公演「AMEFURASSHI IS HERE」を開催し、解散。", "U-NEXTの発表", "https://www.unext.co.jp/ja/press-room/amefurasshi-live-2026-02-24"]
  ] },
  { id: "bolt", name: "B.O.L.T", status: "解散", setlist: "bolt", events: [
    ["2019年7月15日", "start", "B.O.L.Tとして始動。", "RBB TODAYの初披露レポート", "https://www.rbbtoday.com/article/2019/07/17/171478.html", ["初披露時のメンバー（5人）", "内藤るな、高井千帆、平瀬美里、青山菜花、白浜あや"]],
    ["2020年7月15日", "event", "アルバム『POP』でメジャーデビュー。", "EVIL LINE RECORDS", "https://evilamag.com/news/post/5396/"],
    ["2020年10月", "event", "Zepp Tokyoで初のワンマンライブを開催。", "EVIL LINE RECORDS", "https://evilamag.com/news/post/5396/"],
    ["2023年4月15日", "end", "KANDA SQUARE HALLでラストライブを開催し、解散。", "ぴあ音楽", "https://lp.p.pia.jp/article/news/265906/index.html"]
  ] },
  { id: "lumiunion", name: "浪江女子発組合（LumiUnion）", status: "解散", setlist: "lumiunion", events: [
    ["2019年11月24日", "start", "福島県浪江町の復興なみえ町十日市祭で初お披露目。", "EVIL LINE RECORDS", "https://evilamag.com/news/post/774/", ["初披露時のメンバー（7人）", "佐々木彩夏、愛来、市川優月、小島はな、鈴木萌花、高井千帆、内藤るな"]],
    ["2023年12月", "member", "田中咲帆、雪月心愛、千浜もあな、青山菜花の4人が加入。", "ももクロ公式ニュース", "https://www.momoclo.net/archives/news/231111_01"],
    ["2025年6月", "event", "浪江女子発組合からLumiUnionに改名。", "JOYSOUND 音楽ニュース", "https://news.joysound.com/article/630048"],
    ["2026年4月29日", "end", "結成の地・浪江町で「Final Journey」最終公演。4月末に解散。", "浪江町の観光情報", "https://namietourism.jp/lumiunilive/"]
  ] },
  { id: "re-ge", name: "RE-GE", events: [
    ["2026年2月15日", "start", "HAJIMARE Projectから誕生した9人組としてお披露目ライブを開催。", "JOYSOUND 音楽ニュースの初披露レポート", "https://news.joysound.com/article/660225", ["初披露時のメンバー（9人）", "白石るり、高月凛々、那須ほほみ、禾本珠彩、花井心桜、瑞川蒼依、田崎杏夏、桧山ゆうみ、森瀬こころ"]],
    ["2026年6月3日", "event", "「0秒前」でメジャーデビュー。", "スターダスト公式発表", "https://www.stardust.co.jp/news/item-52698/"],
    ["2027年1月23日", "plan", "「スタプラFuture Culture Festival」に出演予定。", "STAR PLANET公式告知", "https://blog.stardust.co.jp/stardustplanet/archives/23000"]
  ] }
];

const timelineOrder = [
  "momoclo", "ebichu", "team-shachi", "tacoyaki-rainbow", "tokisen",
  "batten-girls", "tohoku", "ukka", "crown-pop", "bolt",
  "three-b-junior", "rock-a-japonica", "amefurasshi", "hachimitsu-rocket", "lumiunion", "re-ge"
];

const timelineRelations = [
  { from: "three-b-junior", to: "hachimitsu-rocket", year: 2014,
    label: "3B junior内で結成。", source: "https://ameblo.jp/hachimitsu-rocket/entry-12583253935.html" },
  { from: "three-b-junior", to: "rock-a-japonica", year: 2015,
    label: "3B juniorの選抜ユニットから派生。", source: "https://deview.co.jp/News?am_article_id=2063103" },
  { from: "three-b-junior", to: "amefurasshi", year: 2018,
    label: "3B juniorで活動していたメンバーが参加。", source: "https://news.joysound.com/article/306592" },
  { from: "rock-a-japonica", to: "bolt", year: 2019,
    label: "ロッカジャポニカの内藤るな、高井千帆、平瀬美里が始動時に参加。", source: "https://lp.p.pia.jp/article/news/61105/index.html" }
];
