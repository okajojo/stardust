"use strict";

// [group, source URL, rows of title, lyricist, composer and arranger].
const creditSources = [
  ["momoclo", "https://www.momoclo.net/archives/discography/momoiro-clover-z", [
    ["ロードショー","Filip De Wilde、Jean-Paul De Coster、Ray Rollocks、Patrick De Meyer、月蝕會議","Filip De Wilde、Jean-Paul De Coster、Carlos Meire、月蝕會議","月蝕會議"],
    ["The Diamond Four","invisible manners","invisible manners","invisible manners"],
    ["GODSPEED","前田たかひろ","小澤達紀","Integral Clover（agehasprings）"],
    ["あんた飛ばしすぎ!!","オークラ、二牟礼卓巳","二牟礼知巳","GARLICBOYS"],
    ["魂のたべもの","岩里祐穂","横山 克","横山 克"],
    ["Re:Story","invisible manners","invisible manners","invisible manners"],
    ["リバイバル","Chica、Amon Hayashi","Dirty Orange、Chica","Dirty Orange"],
    ["華麗なる復讐","zopp","Junxix.","かずぼーい."],
    ["MORE WE DO!","ユウキ","マナ","CHAI"],
    ["レディ・メイ","松尾レミ","GLIM SPANKY","亀本寛貴"],
    ["Sweet Wanderer","高橋久美子、invisible manners（ラップ詞）","invisible manners","invisible manners"],
    ["天国のでたらめ","志磨遼平","志磨遼平","ケンモチヒデフミ"],
    ["The Show","Lenka Kripac、Jason Reeves、EMI K. Lynn（日本語訳詞）","Lenka Kripac、Jason Reeves","近藤研二"],
  ]],
  ["momoclo", "https://cdinfo-master.com/albums/49880056092740/", [
    ["行くぜっ！怪盗少女","前山田健一","前山田健一","前山田健一"],
    ["走れ！","INFLAVA","KOJI oba、michitomo","michitomo"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/%E7%A5%9D%E5%85%B8", [
    ["Opening Ceremony -阿-","なし（インスト）","Chaki Zulu","Chaki Zulu"],
    ["PLAY!","只野菜摘","KOHD","KOHD"],
    ["ダンシングタンク♡","只野菜摘、二牟礼卓巳","二牟礼知巳","GARLICBOYS"],
    ["MYSTERION","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）"],
    ["満漢全席","ポチョムキン、YOSHI（餓鬼レンジャー）","KOJI oba、ポチョムキン、YOSHI（餓鬼レンジャー）","KOJI oba"],
    ["BUTTOBI!","前山田健一","前山田健一","日比野裕史"],
    ["ショービズ","KOUDAI IWATSUBO","maeshima soshi、KOUDAI IWATSUBO","maeshima soshi"],
    ["HAND","Amon Hayashi","Dirty Orange、Amon Hayashi","Dirty Orange"],
    ["Intermission -闍-","なし（インスト）","Chaki Zulu","Chaki Zulu"],
    ["momo","只野菜摘","NARASAKI","NARASAKI"],
    ["なんとなく最低な日々","Mom","Mom","Mom"],
    ["stay gold","zopp","藤田卓也","藤田卓也"],
    ["月色Chainon ももいろクローバーZ ver.","白薔薇sumire","小坂明子","月蝕會議"],
    ["孤独の中で鳴るBeatっ！","の子","の子","釣 俊輔"],
    ["手紙","眉村ちあき","眉村ちあき","眉村ちあき、Numa"],
    ["また逢う日まで","阿久 悠","筒美京平","宗本康兵"],
    ["Closing Session -梨-","なし（インスト）","Chaki Zulu","Chaki Zulu"],
  ]],
  ["team-shachi", "https://spice.eplus.jp/articles/297178/amp", [
    ["POSITIVE BEAUTIFUL!〜後ろ向きま宣言〜","おかもとえみ","PARKGOLF","PARKGOLF"],
    ["HORIZON","岡田マリア、山森大輔","平出悟、山森大輔","平出悟"],
    ["番狂わせてGODDESS","浅野尚志","浅野尚志","浅野尚志"],
    ["AWAKE","岡田マリア","山森大輔","山森大輔"],
    ["Rocket Queen feat. MCU","新藤晴一、MCU（ラップ詞）","本間昭光","山森大輔"],
    ["SURVIVOR SURVIVOR","岡田マリア、MCU（ラップ詞）","Josef Melin、Agnes Grahn","Josef Melin、Agnes Grahn、山森大輔"],
    ["MAMA","小川貴史、MCU（ラップ詞）","Viktor Strand、Ida Pihlgren、Chantal Richardson、Paulina Cerrilla","Viktor Strand、Ida Pihlgren、Chantal Richardson、Paulina Cerrilla、山森大輔"],
    ["JIBUNGOTO","岡田マリア、MCU（ラップ詞）","Face 2 fAKE","Face 2 fAKE"],
    ["HONEY","小出佑介","YCM","生田真心"],
    ["かなた","小川貴史","Tsujiken","Tsujiken"],
    ["Rock Away","日高央","日高央","山森大輔"],
    ["Today","いしわたり淳治","シライシ紗トリ","シライシ紗トリ"],
    ["Rainbow","youth case","youth case","mugen"],
  ]],
  ["team-shachi", "https://api.uta-net.com/song/314486/", [
    ["こだま","浅野尚志","浅野尚志","浅野尚志"],
  ]],
  ["three-b-junior", "https://www.youtube.com/watch?v=BMAft4zyuxQ", [
    ["Stardust Fantasia","ツキダタダシ","ツキダタダシ","生田真心"],
    ["恋メラ","zopp","福田貴史","福田貴史"],
    ["ギリギリサマー","zopp","古川貴浩","古川貴浩"],
    ["WARE-WARE-WA","CHI-MEY","CHI-MEY","大久保友裕"],
    ["お願いメテロティス","Junxix","Junxix","Saku"],
    ["HAPPY★LOOPER","小倉しんこう","小倉しんこう","梅原 新"],
    ["スパイス少女","小倉しんこう","小倉しんこう、梅原 新","梅原 新"],
    ["STAND UP !!!","小倉しんこう","小倉しんこう","小倉しんこう、梅原 新"],
    ["ゆめかなエール","杉山勝彦","杉山勝彦","有木竜郎"],
    ["たんぽぽ","SoichiroK","SoichiroK、Nozomu.S","Soulife"],
    ["青春ペダル","SoichiroK","SoichiroK、Nozomu.S","古川貴浩"],
    ["未知とのSo Good!!","MEG.ME","吉田哲人","吉田哲人"],
    ["友情のPlanet","吉田詩織","内田智之","吉田哲人"],
    ["WEE FIGHT OH!!!!! [miyamoto ver.]","invisible manners","invisible manners","invisible manners"],
    ["走れ！","NOBE、モリモトコージ","KOJI oba、michitomo","michitomo"],
    ["原色エモーション","久下真音","小西裕子","菊谷知樹"],
    ["想い星","PA-NON","櫻井真佐人","木村篤史"],
  ]],
  ["batten-girls", "https://battengirls.com/musics/13617", [
    ["OiSa (2021 ver.)","渡邊 忍","渡邊 忍",""],
    ["わたし、恋始めたってよ！","渡邊 忍","渡邊 忍",""],
    ["YOIMIYA","ケンモチヒデフミ","ケンモチヒデフミ",""],
    ["御祭sawagi","ASOBOiSM","PARKGOLF、ASOBOiSM",""],
    ["さがしもの","ケンモチヒデフミ","ケンモチヒデフミ",""],
    ["和・華・蘭","Daoko","GuruConnect、Daoko",""],
    ["沸く星","没 a.k.a NGS（Dos Monos）、uami","没 a.k.a NGS、uami",""],
    ["Bright & Breezy","YonYon","YonYon、DÉ DÉ MOUSE",""],
    ["南風音頭","村里 杏、サトウ ショウゴ","サトウ ショウゴ",""],
    ["禊 the MUSIC","渡邊 忍","渡邊 忍",""],
    ["虹ノ湊","Rin音","Rin音、Taro Ishida",""],
  ]],
  ["ebichu", "https://tower.jp/item/3069565", [
    ["仮契約のシンデレラ","杉山勝彦","杉山勝彦","杉山勝彦"],
    ["放課後ゲタ箱ロッケンロールMX","前山田健一","前山田健一","前山田健一"],
    ["結果オーライ","田村歩美","田村歩美","田村歩美"],
  ]],
  ["tokisen", "https://www.uta-net.com/song/349447/", [
    ["最上級にかわいいの！","Koresawa","Koresawa","ha-j"],
  ]],
  ["tokisen", "https://avexnet.jp/news/1025473", [
    ["ハートな胸の内♡","清竜人","清竜人",""],
  ]],
  ["tohoku", "https://www.youtube.com/watch?v=7wjqVfxJR0g", [
    ["沼れ！マイラバー","鈴木裕哉","鈴木裕哉","Yo-SK"],
  ]],
  ["lumiunion", "https://news.kingrecords.co.jp/2024/11/34196/", [
    ["会いに行っていいですか","中村瑛彦（SUPA LOVE）","中村瑛彦（SUPA LOVE）","中村瑛彦（SUPA LOVE）"],
  ]],
  ["lumiunion", "https://smile-days.jp/works/namie", [
    ["いろむすび","渡辺拓也","渡辺拓也","渡辺拓也"],
  ]],
  ["lumiunion", "https://www.ufret.jp/song.php?data=119937", [
    ["なみえのわ","矢吹香那","滝澤俊輔",""],
  ]],
  ["bullettrain", "https://tower.jp/item/7997559", [
    ["ガチ夢中！","新井弘毅","新井弘毅","新井弘毅"],
    ["C’est la vie","Masaki Fujiwara","平田祥一郎","平田祥一郎"],
  ]],
  ["bullettrain", "https://www.youtube.com/watch?v=SBbAC8kyc9E", [
    ["STEP BY STEP","KOUDAI IWATSUBO","Carlos Okabe、KOUDAI IWATSUBO","Carlos Okabe"],
  ]],
  ["rock-a-japonica", "https://www.youtube.com/watch?v=EKAB_NZCAQE", [
    ["OVERTURE","invisible manners","invisible manners","invisible manners"],
    ["ワールドピース","PA-NON","後藤まりこ","南田健吾"],
    ["WEE FIGHT OH!!!!!","invisible manners","invisible manners","invisible manners"],
    ["ぶっちぎりデイズ！！","IMAKISASA","IMAKISASA","AWOKI"],
    ["Chillっ子同盟","かせきさいだぁ","渡辺 翔","DJ Mass (VIVID Neon*)、Rika Tsukamoto、Shoko Mochiyama"],
    ["ASTRO GIRL","あいにゃん","クボナオキ","クボナオキ"],
    ["教歌SHOCK!","invisible manners","invisible manners","invisible manners"],
    ["放課後アフタースクール","久下真音","永塚健登","久下真音"],
    ["BUSY","invisible manners","invisible manners","invisible manners"],
    ["だけどユメ見る","前田たかひろ","滝澤俊輔","R・O・N"],
    ["わたしの地図","mamimi","APAZZI","APAZZI"],
    ["タンバリン、凛々","高橋久美子","睦月周平、大田原侑樹","睦月周平"],
    ["歌いたいのうた","只野菜摘","吟 (BUSTED ROSE)","睦月周平"],
  ]],
  ["crown-pop", "https://www.youtube.com/watch?v=SvtViPhQ5O4", [
    ["一途回路","ユミエダタクミ","網本ナオノブ","網本ナオノブ"],
    ["青春Bicycle","吏美","内田智之","古川貴浩"],
    ["恋は月曜日","山本加津彦","山本加津彦","山本加津彦"],
    ["初めての終わり","Haruka Mizuguchi","網本ナオノブ","網本ナオノブ"],
    ["君にThank you!!","SHOW","SHOW","SHOW"],
    ["キミリプホリック (LOVE ver.)","稲葉エミ","大畑拓也","古川貴浩"],
  ]],
  ["dish", "https://www.youtube.com/watch?v=ckq-dOv48sQ", [
    ["猫 ～THE FIRST TAKE ver.～","あいみょん","あいみょん","トオミヨウ"],
  ]],
  ["milk", "https://www.youtube.com/watch?v=GW-XMhRQDFI", [
    ["イイじゃん","Kanata Okajima、Hayato Yamamoto","Kanata Okajima、Hayato Yamamoto","Hayato Yamamoto"],
  ]],
  ["one-n-only", "https://www.kinokuniya.co.jp/f/dsg-10-4988031766484", [
    ["BLAST","小泉果奈、FAST LANE","FAST LANE","FAST LANE"],
    ["Bittersweet","雪沢実花","Siwoo、HEMIAN、LiVi","LiVi"],
    ["BOOM BASH","KOMU","Uio","Uio"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/302417/", [
    ["CLICK ME","JUNE","JUNE、Ethan Augustin",""],
  ]],
  ["momoclo", "https://api.uta-net.com/song/116660/?target=arranger", [
    ["ももクロのニッポン万歳！","前山田健一","前山田健一","前山田健一"],
  ]],
  ["momoclo", "https://tower.jp/item/2891268", [
    ["Z伝説 ～終わりなき革命～","前山田健一","前山田健一","前山田健一"],
    ["CONTRADICTION","前田たかひろ","大隅知宇","大隅知宇"],
    ["ミライボウル","村野直球","前山田健一、大隅知宇","NARASAKI"],
    ["ワニとシャンプー","前山田健一","前山田健一","前山田健一"],
    ["ピンキージョーンズ","村野直球","NARASAKI","NARASAKI"],
    ["キミノアト","多田慎也","多田慎也","生田真心"],
    ["D'の純情","只野菜摘","横山克","横山克"],
    ["天手力男","中村彼方","NARASAKI","NARASAKI"],
    ["オレンジノート","ツキダタダシ","ツキダタダシ","ツキダタダシ"],
    ["スターダストセレナーデ","さちひろ","磯崎健史","磯崎健史"],
    ["コノウタ","ツキダタダシ","ツキダタダシ","ツキダタダシ"],
  ]],
  ["ebichu", "https://www.uta-net.com/song/398621/?Aselect=2", [
    ["スーパーブルー","千歳美那(カネヨリマサル)","千歳美那(カネヨリマサル)","akkin・カネヨリマサル"],
  ]],
  ["ebichu", "https://www.shiritsuebichu.jp/discography/music/", [
    ["Family Complex","岡崎体育","岡崎体育","岡崎体育、野村陽一郎"],
    ["イート・ザ・大目玉","いしわたり淳治","溝口和紀","溝口和紀"],
    ["明日もきっと70点 feat.東雲めぐ","さつき が てんこもり","さつき が てんこもり、四市田雲豹","さつき が てんこもり、四市田雲豹"],
    ["踊るロクデナシ","Mega Shinnosuke","Mega Shinnosuke","Mega Shinnosuke"],
    ["曇天","吉澤嘉代子","吉澤嘉代子","野村陽一郎"],
    ["でかどんでん","U-re:x","U-re:x","U-re:x"],
    ["BUZZER BEATER","渡辺潤平","久保田真悟（Jazzin’park）、栗原暁（Jazzin’park）","久保田真悟（Jazzin’park）"],
    ["日進月歩","河村佳希","河村佳希","河村佳希"],
    ["星の数え方","invisible manners","invisible manners","関口シンゴ"],
    ["COLOR feat.ももいろクローバーZ","田村歩美（たむらぱん）","田村歩美（たむらぱん）","田村歩美（たむらぱん）"],
    ["シンガロン・シンガソン（MUSiC ver.）","大森元貴","大森元貴","大森元貴、下洋介"],
    ["元気しかない！","宮藤官九郎","KATARU","ニューロティカ"],
  ]],
  ["team-shachi", "https://www.cdjournal.com/news/team-shachi/61209", [
    ["SPACEひつまぶし supported by ZEN-LA-ROCK","ZEN-LA-ROCK","ANNE Beats","ANNE Beats"],
    ["んだって！！","千原ジュニア","蔦谷好位置","蔦谷好位置"],
    ["愛の地球祭","宮下浩司","コモリタミノル","コモリタミノル"],
    ["いいくらし","もちいしりり","吉田哲人","吉田哲人"],
    ["アイドンケア","岡崎宙史、北川 暁","岡崎宙史、北川 暁","岡崎宙史、北川 暁"],
    ["首都移転計画","Naoki Takada","Naoki Takada、Shintaro “Growth” Izutsu","Shintaro “Growth” Izutsu"],
    ["抱きしめてアンセム","浅野尚志","浅野尚志","浅野尚志"],
    ["赤味噌Blood","しほり","しほり","Daichi"],
    ["colors","小出祐介（Base Ball Bear）","小出祐介（Base Ball Bear）","釣 俊輔"],
    ["明け星","北村岳士","北村岳士、田上陽一","松本淳一"],
    ["よろしく人類","youth case","youth case","youth case"],
    ["カントリーガール","浅野尚志","浅野尚志","浅野尚志"],
    ["乙女受験戦争","浅野尚志","浅野尚志","浅野尚志"],
  ]],
  ["team-shachi", "https://www.uta-net.com/song/261594/?target=kashi", [
    ["ROSE FIGHTERS","秋本帆華・岡田マリア・ラップ詞：山森大輔","山森大輔","山森大輔"],
  ]],
  ["team-shachi", "https://www.uta-net.com/song/262899/", [
    ["Hello, TEAM SHACHI","TEAM SHACHI・浅野尚志","山森大輔・浅野尚志","山森大輔"],
  ]],
  ["team-shachi", "https://api.uta-net.com/song/262898/", [
    ["グラブジャムン","坂本遥奈・岡田マリア","山森大輔","山森大輔"],
  ]],
  ["team-shachi", "https://www.uta-net.com/song/262897/", [
    ["You!","小川貴史","youth case","山森大輔"],
  ]],
  ["team-shachi", "https://www.uta-net.com/song/257842/?target=kashi", [
    ["DREAMER","岡田マリア","浅野尚志","浅野尚志・山森大輔"],
  ]],
  ["team-shachi", "https://www.uta-net.com/song/339690/?target=art", [
    ["君にぴったりな歌","松隈ケンタ・四元壯(SCRAMBLES)","松隈ケンタ","SCRAMBLES"],
  ]],
  ["team-shachi", "https://www.uta-net.com/song/339689/", [
    ["アサガオ","松隈ケンタ・四元壯(SCRAMBLES)","松隈ケンタ","SCRAMBLES"],
  ]],
  ["team-shachi", "https://api.uta-net.com/song/339688/", [
    ["勲章","松隈ケンタ・永井葉子(SCRAMBLES)","松隈ケンタ","SCRAMBLES"],
  ]],
  ["team-shachi", "https://tower.jp/item/4407332", [
    ["プロフェッショナル思春期","小川貴史","浅野尚志、SAKRA","シライシ紗トリ"],
    ["START","田邊駿一","田邊駿一","BLUE ENCOUNT"],
    ["完全満足NGY","浅野尚志","浅野尚志","浅野尚志"],
    ["シャンプーハット（おわりとはじまり ver.）","川谷絵音","川谷絵音","CMJK"],
    ["ロードムービー","浅野尚志","浅野尚志","浅野尚志"],
    ["Cherie","SAKRA","SAKRA","CMJK"],
    ["天才バカボン（おわりとはじまり ver.）","東京ムービー企画部","渡辺岳夫","CMJK"],
    ["Kissy-麺","大内正徳","大内正徳","大内正徳"],
    ["夢でもいいの","SAKRA","SAKRA","CMJK"],
    ["ワタシノユウキ","MICRO","藤本和則、MICRO","藤本和則"],
    ["パレードは夜空を翔ける","youth case、小川貴史","youth case","youth case"],
    ["ULTRA 超 MIRACLE SUPER VERY POWER BALL","浅野尚志","浅野尚志","浅野尚志"],
    ["なくしもの","高橋優","高橋優","池窪浩一、高橋優"],
  ]],
  ["team-shachi", "https://api.uta-net.com/song/338524/", [
    ["あなたのトリコ〜究極の愛〜","松隈ケンタ","松隈ケンタ","SCRAMBLES"],
  ]],
  ["tacoyaki-rainbow", "https://www.kinokuniya.co.jp/f/dsg-10-4988064835317", [
    ["ナナイロダンス","松隈ケンタ","松隈ケンタ","SCRAMBLES"],
    ["にじースターダスト","田仲圭太","田仲圭太","SCRAMBLES"],
    ["桜色ストライプ","伊東大和","伊東大和","伊東大和"],
  ]],
  ["tacoyaki-rainbow", "https://www.kinokuniya.co.jp/f/dsg-10-4988064935345", [
    ["ちちんぷいぷいぷい","前山田健一","前山田健一、大熊猫酸太夫","大熊猫酸太夫"],
    ["めっちゃDISCO","浅利進吾","浅利進吾","浅利進吾"],
    ["尼崎テクノ","前山田健一","前山田健一","CMJK"],
    ["恋するビリケンさん","前山田健一","前山田健一","CMJK"],
    ["どっとjpジャパーン!","前山田健一","前山田健一","ワイルドアニマルズ"],
    ["ありがとう たこやきレインボーです","前山田健一","キダ・タロー","小春"],
    ["怒るでしかし！","浅利進吾","富樫明生","富樫明生"],
    ["ええねん","トータス松本","トータス松本","福富幸宏"],
    ["overture～tacoture～","","前山田健一",""],
    ["ナンバサンバイジャー","前山田健一","前山田健一","前山田健一"],
    ["オーバー・ザ・たこやきレインボー (2016 Remaster)","浅利進吾","浅利進吾","浅利進吾"],
    ["なにわのはにわ (2016 Remaster)","前山田健一","前山田健一","前山田健一"],
    ["絶唱!なにわで生まれた少女たち (2016 Remaster)","前山田健一","前山田健一","前山田健一"],
    ["元気売りの少女 ～浪花名歌五十選～ (2016 Remaster)","前山田健一","前山田健一","前山田健一"],
    ["クリぼっちONE DAY!! (2016 Remaster)","Jam9","Jam9、ArmySlick","ArmySlick"],
    ["六甲たこおろし (2016 Remaster)","佐藤惣之助","古関裕而","浅利進吾"],
  ]],
  ["tacoyaki-rainbow", "https://ftp.uta-net.com/song/244446/", [
    ["Double Rainbow -Introduction-","前山田健一","前山田健一","KiWi"],
  ]],
  ["tacoyaki-rainbow", "https://avex.jp/tacoyaki-rainbow/index.html", [
    ["レインボーロード ～駆け出した靴～","KiWi","KiWi","KiWi"],
    ["Pa Pa Pa Party","MINMI","MINMI、XLII","XLII"],
    ["Whoop It Up!","前山田健一、吉野晃一","前山田健一、吉野晃一","ワイルドアニマルズ"],
    ["輝け！おっサンシャイン！","前山田健一","津田紀昭","會田茂一、CMJK"],
    ["卒業ラブテイスティ","aio","aio","aio×cap"],
    ["RAINBOW ～私は私やねんから～","前山田健一","前山田健一","CMJK"],
    ["ネンジルノ","藤井隆","藤井隆","冨田謙"],
    ["じゆう！そう！フリーダム！","前山田健一","前山田健一","CMJK"],
    ["まねー!!マネー!?Money!!","前山田健一、ばんぼび","前山田健一","CMJK"],
    ["虹色進化論","Sara Sakurai","Jeff Miyahara","Jeff Miyahara & U"],
    ["Double Rainbow -Reprise-","前山田健一","前山田健一","KiWi"],
  ]],
  ["tacoyaki-rainbow", "https://avex.jp/tacoyaki-rainbow/", [
    ["Rainbow Plane","invisible manners","invisible manners","invisible manners"],
    ["ウエッサイ・ストーリー","綾小路翔","西園寺瞳","西園寺瞳"],
    ["私、ただ恋をしている","前山田健一","前山田健一","井上薫"],
    ["アゲたこノーティーFunk","今井了介","今井了介","今井了介"],
    ["SuperSpark","彩木咲良、CMJK","CMJK","CMJK"],
    ["疾風","浅利進吾","Tak Miyazawa","Tak Miyazawa"],
    ["あなたとの約束","塚地武雅","Jeff Miyahara、Kuraaki Hori","Jeff Miyahara、Kuraaki Hori"],
    ["踊れ!命尽きるまで","ユイ（バクバクドキン）","ユイ（バクバクドキン）","Daman"],
    ["Rise and Shine!","MioFRANKY","イワツボコーダイ、山下健吾","イワツボコーダイ"],
    ["Boules de poulpes S’il vous plait","Reina Kitada","AKIRA","CMJK"],
  ]],
  ["tokisen", "https://utaten.com/artist/lyric/37946", [
    ["ときめきパーティ","tepe(OTOIRO)","tepe(OTOIRO)","tepe(OTOIRO)"],
  ]],
  ["tokisen", "https://tower.jp/item/6229059", [
    ["ハピラブルー！","Tomoki Tamatani、youth case","youth case","佐々木博史"],
    ["かわいいメモリアル","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],
    ["君と過ごす日々","松隈ケンタ","松隈ケンタ","SCRAMBLES"],
    ["STAR","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],
    ["Sora","Takaki Nakadai","Masa Takumi (宅見将典)","Masa Takumi (宅見将典)"],
    ["大、大、大すきっ！","の子","の子","ha-j"],
    ["夢がとまらない！","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE、Ryosuke Saito","Ryosuke Saito"],
    ["LOVE イヤイヤ期","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],
    ["ハピラブルー！（instrumental）","Tomoki Tamatani、youth case","youth case","佐々木博史"],
    ["大、大、大すきっ！（instrumental）","の子","の子","ha-j"],
    ["夢がとまらない！（instrumental）","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE、Ryosuke Saito","Ryosuke Saito"],
  ]],
  ["tokisen", "https://tower.jp/item/7154114", [
    ["世界でいちばんアイドル","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","ha-j"],
    ["笑顔で超感謝","MUTEKI DEAD SNAKE、スノヒロ","めんま、MUTEKI DEAD SNAKE","ha-j"],
    ["キラキラミライ","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],
    ["画面越しのエンジェル","乃紫","乃紫","佐々木侑太"],
    ["あっち向いてキュン","安部大希","安部大希、宮崎諒","宮崎諒"],
    ["JIRI JIRI","常楽寺澪","辻村有記、伊藤賢","辻村有記"],
    ["ひみつのふふふ","なみぐる","なみぐる","なみぐる"],
    ["すきすきすきっぷ！","谷口鮪","谷口鮪","久下真音"],
    ["開花宣言！","ケリー","Hayato Yamamoto、YUUKI","Hayato Yamamoto"],
    ["Born To Be Smile","栗原暁","久保田真悟、栗原暁","久保田真悟"],
  ]],
  ["tokisen", "https://www.tokisen-shibu.com/songs/watashi-ga-choco-desu", [
    ["私がチョコです♡","カワナミキョウタロウ、ひろせひろせ","ひろせひろせ","ひろせひろせ"],
  ]],
  ["tokisen", "https://www.uta-net.com/song/354961/", [
    ["ししし！","yuba寝","yuba寝","竹内聖"],
  ]],
  ["tokisen", "https://ftp.uta-net.com/song/351918/", [
    ["リトライ、青春！","真崎エリカ","本多友紀（Arte Refact）","脇眞富（Arte Refact）"],
  ]],
  ["tokisen", "https://www.uta-net.com/song/364571/", [
    ["超最強","安部大希-amazuti-","安部大希-amazuti-、宮崎諒-amazuti-","宮崎諒-amazuti-"],
  ]],
  ["tokisen", "https://www.uta-net.com/song/383848/", [
    ["シンデレラのラララ♡","nobara kaede","宮崎諒-amazuti-","宮崎諒-amazuti-"],
  ]],
  ["batten-girls", "https://battengirls.com/musics/13598", [
    ["おっしょい！","渡邊 忍","渡邊 忍","渡邊 忍"],
    ["知っとっちゃん","中谷信行","中谷信行","中谷信行"],
    ["さよならDESTINY","AKIRASTAR","AKIRASTAR","AKIRASTAR"],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/292972/", [
    ["スウィンギタイ","AKIRASTAR","AKIRASTAR",""],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/288411/?Aselect=2", [
    ["MILLION SUMMERS","小野武正","小野武正",""],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/292971/?target=composer", [
    ["OTOMEdeshite","久下真音","久下真音",""],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/287275/?target=art", [
    ["でぃすたんす","久下真音","久下真音",""],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/288412/?target=composer", [
    ["Dancer in the night","KAKUWA","KAKUWA",""],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/292969/?target=lyricist", [
    ["ジャン！ジャン！ジャン！","フジノタカフミ","フジノタカフミ",""],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/287274/?target=kashi", [
    ["ありがとーと","ヤマモトショウ","Yocke",""],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/292968/?target=lyricist", [
    ["Dear My Blues","ANDW","ANDW",""],
  ]],
  ["batten-girls", "https://api.uta-net.com/song/292967/", [
    ["Just mean it!","久下真音","久下真音",""],
  ]],
  ["batten-girls", "https://ftp.uta-net.com/song/287714/", [
    ["Over","金子麻友美","金子麻友美",""],
  ]],
  ["batten-girls", "https://api.uta-net.com/song/326465/", [
    ["和・華・蘭","Daoko","GuruConnect・Daoko","GuruConnect"],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/326463/?Aselect=2", [
    ["Bright & Breezy","YonYon","YonYon・DE DE MOUSE","YonYon・DE DE MOUSE"],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/326462/", [
    ["南風音頭","村里杏・サトウショウゴ","サトウショウゴ","サトウショウゴ"],
  ]],
  ["batten-girls", "https://www.uta-net.com/song/320851/", [
    ["虹ノ湊","Rin音","Rin音・Taro Ishida","Taro Ishida"],
  ]],
  ["tohoku", "https://www.youtube.com/watch?v=h2gHt7IlyoM", [
    ["伊達サンバ","パンダライオン","パンダライオン","パンダライオン"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296650/?target=composer", [
    ["天下一品 ～みちのく革命～ 2020ver.","パンダライオン","パンダライオン",""],
  ]],
  ["tohoku", "https://www.youtube.com/watch?v=t1higorMT9I", [
    ["Trophy Girl","Wisteria","ジントシオ","ジントシオ"],
  ]],
  ["tohoku", "https://utaten.com/artist/lyric/24696", [
    ["ハイテンションサマー！ 2020ver.","パンダライオン","パンダライオン",""],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296625/?target=art", [
    ["トラベル","NA.ZU.NA","NA.ZU.NA",""],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296648/?target=lyricist", [
    ["ウィンターのアゲアゲバッコーン！","渡邊孝博","渡邊孝博",""],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296628/", [
    ["いただきランチャー","芥田貴弘","芥田貴弘",""],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296632/?Aselect=2", [
    ["おのぼりガール","渡辺和紀","渡辺和紀",""],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296647/?Aselect=2", [
    ["sister","まじかる☆ひもり","まじかる☆ひもり",""],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296636/?Aselect=2", [
    ["百花繚乱物語","パンダライオン","パンダライオン",""],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296644/?target=tieup", [
    ["No Make","深川琴美","田中俊亮",""],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296646/", [
    ["桜プロミス","Masaki Iehara・常楽寺澪","Masaki Iehara・常楽寺澪",""],
  ]],
  ["tohoku", "https://api.uta-net.com/song/296655/", [
    ["re;star","Wisteria","猟平・めんま","猟平・めんま"],
  ]],
  ["tohoku", "https://api.uta-net.com/song/373721/?target=lyricist", [
    ["HANA","パンダライオン","パンダライオン","パンダライオン"],
  ]],
  ["tohoku", "https://ftp.uta-net.com/song/373720/", [
    ["うぢらとおめだづ！","磯崎健史","磯崎健史","磯崎健史"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373718/", [
    ["深夜特急","カヌマアユミ","藤田卓也","藤田卓也"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373717/?target=kashi", [
    ["Whatever","山田智和","山田智和","住谷翔平"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373716/", [
    ["Action！","マジカル☆ひもり","マジカル☆ひもり","マジカル☆ひもり"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373715/?target=art", [
    ["未成年","浅利進吾","浅利進吾","浅利進吾"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373714/", [
    ["Fly Out","MOMIKEN","守尾崇","守尾崇"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373713/?target=art", [
    ["Being","矢吹香那","矢吹香那","前口ワタル"],
  ]],
  ["tohoku", "https://api.uta-net.com/song/373712/?target=art", [
    ["ワンダフル東北 ～New ver.～","パンダライオン","パンダライオン","パンダライオン"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373985/?target=kashi", [
    ["大勝利宣言","浅利進吾","浅利進吾","浅利進吾"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373937/?Aselect=2", [
    ["ゾンビソサエティー","坂本龍","坂本龍","坂本龍"],
  ]],
  ["tohoku", "https://ftp.uta-net.com/song/373938/", [
    ["恋愛フィルター","遠坂めぐ","遠坂めぐ","太田貴之"],
  ]],
  ["tohoku", "https://api.uta-net.com/song/373984/", [
    ["TOHOKUちゃんぷるー","パンダライオン","パンダライオン","パンダライオン"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373983/?target=tieup", [
    ["トーホク・ラブ・ストーリー ～恋はいつも突然に～","浅利進吾","守尾崇","守尾崇"],
  ]],
  ["tohoku", "https://ftp.uta-net.com/song/373942/", [
    ["轟","園田健太郎","園田健太郎","園田健太郎"],
  ]],
  ["tohoku", "https://api.uta-net.com/song/373982/", [
    ["イヤギハジャ","渡辺未来","渡辺未来","渡辺未来"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/373981/?target=tieup", [
    ["ぱんださん","大鹿大輝","大鹿大輝","大鹿大輝"],
  ]],
  ["tohoku", "https://ftp.uta-net.com/song/373939/", [
    ["旅の途中","浅利進吾","浅利進吾","山下洋介"],
  ]],
  ["tohoku", "https://api.uta-net.com/song/373980/", [
    ["東京アレルギー","the仙台ズブロッカ","the仙台ズブロッカ","川崎智哉"],
  ]],
  ["tohoku", "https://www.uta-net.com/song/296640/", [
    ["Burnin'Heart","Yu-ki Kokubo","Kohei Yokono・Yu-ki Kokubo",""],
  ]],
  ["tohoku", "https://www.uta-net.com/song/397243/", [
    ["永遠に∞","パンダライオン","パンダライオン","パンダライオン"],
  ]],
  ["tohoku", "https://madeintohoku.com/musics/14287", [
    ["狂くるどっかーん♡","律月ひかる","大森靖子","大久保薫"],
  ]],
  ["tohoku", "https://madeintohoku.com/musics/19392", [
    ["らゔ♡戦セーション","つむぎしゃち","久下真音","久下真音"],
  ]],
  ["tohoku", "https://news.joysound.com/article/659672", [
    ["デコ！","corin.","corin.","corin."],
  ]],
  ["crown-pop", "https://www.youtube.com/watch?v=cjUqokFMpM4", [
    ["午後四時ごろの好きです","児玉雨子","イイジマケン","イイジマケン"],
    ["alright！","IMAKISASA","IMAKISASA","AWOKI（Wee's）"],
    ["Boot!!!","NOBE","イイジマケン","イイジマケン"],
    ["真っ白片思い","NOBE","イイジマケン","イイジマケン"],
    ["手のひらに青空","NOBE","IMAKISASA","イイジマケン"],
    ["サマータイムルール","イイジマケン","イイジマケン","イイジマケン"],
    ["青天コンパス","こまつみえ","YAMA-Boo","伊藤ヒロシ"],
    ["光るラムネ","NOBE","イイジマケン","イイジマケン"],
    ["ホログラフィック・デート","児玉雨子","SHiNTA","SHiNTA"],
    ["LIFE","NOBE","山下智輝","山下智輝"],
    ["うさみみ","こまつみえ","YAMA-Boo","伊藤ヒロシ"],
    ["未来","mayuge","YAMA-Boo","伊藤ヒロシ"],
    ["HARE BARE","フトメホソシ","GUCCHO","GUCCHO"],
    ["Crossover","フトメホソシ","GUCCHO","GUCCHO"],
    ["Make me happy","フトメホソシ","GUCCHO","GUCCHO"],
    ["prism","mayuge","YAMA-Boo","伊藤ヒロシ"],
  ]],
  ["ukka", "https://www.yodobashi.com/product/100000009004152104/", [
    ["リボンのひみつ","Yugure","Yugure","石川ゆう、Yugure"],
    ["Aonity","JuRiCo、小川智之","JuRiCo、小川智之","JuRiCo、小川智之"],
    ["それは月曜日の9時のように ～10th ver.～","竹内サティフォ","ONIGAWARA","ONIGAWARA"],
    ["AM0805の交差点 ～10th ver.～","オーノカズナリ","藤田卓也","Dr.Usui"],
    ["アフタヌーン・グラフィティ ～10th ver.～","藤原優樹","柳沢英樹","柳沢英樹"],
    ["コズミック・フロート ～10th ver.～","藤原優樹","徳田光希、whatsme","whatsme"],
    ["キラキラ ～10th ver.～","タケダナオキ","タケダナオキ","Hi-5"],
    ["リンドバーグ ～10th ver.～","浅見北斗","浅見北斗","高野勲"],
    ["WINGS ～10th ver.～","DUFF、UnpRayable、オーノカズナリ","DUFF、UnpRayable","宮本タカシ、GENNARI"],
    ["Glow-up-Days ～10th ver.～","咲岡里奈","長谷川大介","長谷川大介"],
    ["Rising dream ～10th ver.～","中村彼方","賀佐泰洋","賀佐泰洋"],
    ["ラブパレード ～10th ver.～","浅見北斗","浅見北斗","高野勲"],
    ["恋、いちばんめ ～10th ver.～","MICO、ヤマモトショウ","ヤマモトショウ","宮野弦士"],
    ["Re:RAY","玉谷友輝","youth case","花村智志"],
  ]],
  ["ukka", "https://www.teichiku.co.jp/artist/ukka/discography/TECI-1747.html", [
    ["アフタヌーン・グラフィティ","藤原優樹","柳沢英樹","柳沢英樹"],
    ["空想トラベル","細井涼介 / 山本メーコ / Yuqui-lah","細井涼介 / 山本メーコ / Yuqui-lah","細井涼介"],
    ["Killer Lips","Tommy february6","浅田将明","浅田将明"],
    ["コリオリ","金子麻友美","KIMY CAT","Yocke"],
    ["Viva La Vida","オーノカズナリ","山崎真吾","山崎真吾"],
    ["ラブパレード","浅見北斗","浅見北斗","高野勲"],
  ]],
  ["ukka", "https://www.teichiku.co.jp/artist/ukka/discography/TECI-1815.html", [
    ["We are...","","タケダナオキ / Lotus Leaves","高野勲"],
    ["Rising dream","中村彼方","賀佐泰洋","賀佐泰洋"],
    ["wonder little love","藤原優樹","浅田将明","浅田将明"],
    ["TAiLWiND","ペンギンス / Yuqui-lah / 澤田達成 / オーノカズナリ","ペンギンス / Yuqui-lah / 澤田達成","澤田達成"],
    ["カノープス","オーノカズナリ","八木篤史","賀佐泰洋"],
    ["don't say Love","中村彼方","徳田光希","佐藤清喜 / 徳田光希"],
    ["コズミック・フロート","藤原優樹","徳田光希 / whatsme","whatsme"],
    ["ティーンスピリット","タカハシヒョウリ","Dr.Usu","Dr.Usu"],
    ["スーパーガール★センセーション","縄田寿志","縄田寿志","縄田寿志"],
    ["Glow-up-Days","咲岡里奈","長谷川大介","長谷川大介"],
    ["つなぐ","中村彼方 / オーノカズナリ","坂部 剛","坂部 剛"],
    ["We are...（reprise）","","タケダナオキ / Lotus Leaves","高野勲"],
  ]],
  ["hachimitsu-rocket", "https://www.uta-net.com/song/245383/", [
    ["はちみつロケット ～黄金の七人～","zopp","馬飼野康二","生田真心"],
  ]],
  ["hachimitsu-rocket", "https://api.uta-net.com/song/245381/", [
    ["フレンドリーム","PA-NON","睦月周平","睦月周平"],
  ]],
  ["hachimitsu-rocket", "https://api.uta-net.com/song/253549/", [
    ["花火と漫画とチョコと雨","いしわたり淳治","林田健司","CHOKKAKU"],
  ]],
  ["hachimitsu-rocket", "https://www.uta-net.com/song/253548/", [
    ["MOTTO MOTTO!!","児玉雨子","michitomo","michitomo"],
  ]],
  ["amefurasshi", "https://lp.p.pia.jp/article/news/227467/index.html", [
    ["ARTIFICIAL GIRL","HIRO","HIRO","HIRO"],
    ["DROP DROP","HIRO","KORANG-E、CHANCE","CHANCE、KORANG-E"],
    ["BAD GIRL","Chica for Digz, Inc. Group","KORANG-E",""],
    ["Lucky Number","Chica for Digz, Inc. Group","KORANG-E、CHANCE、ODD-CAT","KORANG-E、CHANCE、ODD-CAT"],
    ["Blue","Chica for Digz, Inc. Group","ODD-CAT、CHANCE、KORANG-E","CHANCE、KORANG-E"],
    ["SENSITIVE","Chica for Digz, Inc. Group、ODD-CAT、KORANG-E","KORANG-E、Damon Jo、ODD-CAT","KORANG-E、Damon Jo、ODD-CAT"],
    ["MICHI","CHI-MEY","CHI-MEY",""],
    ["DISCO-TRAIN","SHOW","Dirty Orange、Chica for Digz, Inc. Group",""],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/320982/", [
    ["Drama","SHOW","KORANG-E","KORANG-E"],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/320981/", [
    ["UNDER THE RAIN","HIRO","Mitsu.J","Mitsu.J"],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/320980/?target=kashi", [
    ["MOI","HIRO","HIRO","HIRO"],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/359956/", [
    ["Flora","sty","sty",""],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/359955/", [
    ["Ready Now","HIRO","HIRO",""],
  ]],
  ["amefurasshi", "https://www.youtube.com/watch?v=auOBvxPtvhk", [
    ["イニミニマニモ","MOMONADY","Waker","Tubarão"],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/359954/", [
    ["HICCUP","Chica","KORANG-E・ODD-CAT",""],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/359953/?Aselect=2", [
    ["Squall","MOMONADY","TokyOdds",""],
  ]],
  ["amefurasshi", "https://ftp.uta-net.com/song/345755/", [
    ["ALIVE","Chica","Dirty Orange・Chica",""],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/359952/?target=art", [
    ["Desire","MOMONADY","Dirty Orange・MOMONADY",""],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/359951/", [
    ["Flower of love","sty","sty・Mitsu.J",""],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/359950/", [
    ["CLEVER","HIRO","KORANG-E・ODD-CAT・CHANCE","KORANG-E(Digz, Inc. Group)・CHANCE"],
  ]],
  ["amefurasshi", "https://api.uta-net.com/song/351896/", [
    ["Secret","MOMONADY","HIRO",""],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/359949/?Aselect=2", [
    ["COOL HOT SWEET LOVE","HIRO","KORANG-E",""],
  ]],
  ["amefurasshi", "https://www.uta-net.com/song/345756/", [
    ["SPIN","sty","sty",""],
  ]],
  ["bolt", "https://evilamag.com/news/post/1053/", [
    ["わたし色のトビラ","さとうもか","さとうもか","谷川正憲（UNCHAIN）"],
    ["星が降る街（ALBUM ver.）","安野勇太（HAWAIIAN6）","安野勇太（HAWAIIAN6）","安野勇太（HAWAIIAN6）"],
    ["足音","相馬絵梨子","滝澤俊輔","IKW"],
    ["BON-NO BORN","桑原永江","GONGON","GONGON"],
    ["宙に浮くぐらい","桑原永江","GONGON","GONGON"],
    ["SLEEPY BUSTERS","金城昌秀","愛はズボーン","愛はズボーン"],
    ["axis","やぎぬまかな・前田甘露","松崎兵太","松崎兵太"],
    ["スーパースター","長沼秀典（VELTPUNCH）","長沼秀典（VELTPUNCH）","VELTPUNCH"],
    ["夜更けのプロローグ（ALBUM ver.）","磯部正文（HUSKING BEE）","磯部正文（HUSKING BEE）","磯部正文（HUSKING BEE）"],
    ["寝具でSING A SONG","川さん","ダイスケ","PAN"],
  ]],
  ["bolt", "https://www.uta-net.com/song/287905/?target=lyricist", [
    ["ここから（ALBUM ver.）","藤田卓也","藤田卓也",""],
  ]],
  ["bolt", "https://evilamag.com/news/post/2703/", [
    ["スマイルフラワー","Misaki","Misaki","SpecialThanks"],
    ["OUR COLOR","渡辺裕貴","渡辺裕貴","SonoSheet"],
  ]],
  ["lumiunion", "https://utaten.com/artist/lyric/38159", [
    ["なみえのわ","矢吹香那","滝澤俊輔","滝澤俊輔"],
    ["桜梅桃李夢物語","CHI-MEY","CHI-MEY","CHI-MEY"],
    ["ミライイロの花","nozomi","板垣祐介",""],
    ["あるけあるけ","矢野水音","APAZZI","APAZZI"],
    ["ほれ、あいべ！","うらん","菊谷知樹","菊谷知樹"],
    ["それぞれのハタ","里咲、CHA","TOTEM HIM'S","TOTEM HIM'S"],
    ["Bloomy Journey","Tea、Y","YouSee","YouSee"],
    ["桜梅桃李夢物語・弐","CHI-MEY","CHI-MEY","CHI-MEY"],
  ]],
  ["lumiunion", "https://news.kingrecords.co.jp/2022/02/885/", [
    ["ハレノヒの足跡","唐沢美帆","fang","佐藤 晃、津田ケイ"],
  ]],
  ["lumiunion", "https://www.oricon.co.jp/prof/768481/lyrics/4901/", [
    ["ロマンスはエチュード","eNu","川田瑠夏","川田瑠夏"],
  ]],
  ["re-ge", "https://www.uta-net.com/song/388529/", [
    ["0秒前","綿引裕太","綿引裕太","綿引裕太"],
  ]],
  ["re-ge", "https://www.youtube.com/watch?v=GGQTy4SGd6E", [
    ["きっと、いまが青春。","塚田耕平","塚田耕平","塚田耕平"],
  ]],
  ["re-ge", "https://www.youtube.com/watch?v=-PM0L--pMHg", [
    ["イチゴソーダ","Takahashi Shiho","Masafumi Okamoto","Masafumi Okamoto"],
  ]],
  ["bullettrain", "https://www.youtube.com/watch?v=O60bRqO8dpw", [
    ["TRAIN","SHIBU","SHIBU","SHIBU"],
    ["No More Cry","DENTO CHILD","DENTO CHILD","DENTO CHILD"],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/176545/", [
    ["SURVIVOR","ミズノゲンキ","睦月周平",""],
  ]],
  ["bullettrain", "https://api.uta-net.com/song/176544/", [
    ["Superstar","鈴木伸嘉","鈴木伸嘉",""],
  ]],
  ["bullettrain", "https://utaten.com/artist/lyric/9720?sort=title_kana_desc", [
    ["ikki!!!!!i!!","MEG.ME","MEG.ME",""],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/165356/?target=arranger", [
    ["Believe×Believe","フジノタカフミ","フジノタカフミ","MEG.ME"],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/176504/?target=composer", [
    ["Star Gear","古屋真","Harry Karkland","Nick Richards"],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/176543/?target=composer", [
    ["Billion Beats","MEG.ME","MEG.ME",""],
  ]],
  ["bullettrain", "https://api.uta-net.com/song/176503/", [
    ["EBiDAY EBiNAI","ヒロキ","ヒロキ・ツカダタカシゲ・多田慎也","生田真心"],
  ]],
  ["bullettrain", "https://api.uta-net.com/song/165352/", [
    ["Bloody Night","フジノタカフミ","フジノタカフミ","立山秋航"],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/176542/?target=composer", [
    ["What's going on ?","渡辺未来","渡辺未来",""],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/176541/?Aselect=2", [
    ["Time Wave","JackPotBeats","陶山隼・JackPotBeats",""],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/176540/", [
    ["Kiss Me Baby","MEG.ME","MEG.ME","楊慶豪"],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/176539/?target=composer", [
    ["Gravitation","近藤圭一","近藤圭一",""],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/176538/", [
    ["Bye Bye Bye","MEG.ME","MEG.ME",""],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/228271/", [
    ["超ネバギバDANCE","ロマンス倶楽部","ロマンス倶楽部","ロマンス倶楽部"],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/228270/?target=tieup", [
    ["gr8est journey","浅利進吾","浅利進吾","h-wonder"],
  ]],
  ["bullettrain", "https://ftp.uta-net.com/song/228269/", [
    ["PAPAPAPA JUMPERS","ヒゲドライバー","ヒゲドライバー","橘亮祐・ヒゲドライバー"],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/363206/", [
    ["クリスマス・イブ","山下達郎","山下達郎",""],
  ]],
  ["bullettrain", "https://www.uta-net.com/song/363205/", [
    ["JOKER FACE","RIKE","RIKE・SILLY TEMBA","SILLY TEMBA"],
  ]],
  ["bullettrain", "https://www.kinokuniya.co.jp/f/dsg-10-4988031789056", [
    ["NINE LIVES","Aimi Vader、Hiroki Arai、NoQ","pw.a、ERECA、YU-G","SILLY TEMBA"],
    ["ウインクキラー","Aiko Takase","Takumi Karino、Yoma Higano","Yoma Higano"],
    ["スピカ","Yui Kimura","Ryota Fukuoka","Saku"],
  ]],
  ["bullettrain", "https://www.youtube.com/watch?v=9g6R1qdXLWg", [
    ["ガチ夢中！ (feat. 8号車)","新井弘毅、GAKU","新井弘毅、GAKU","新井弘毅、GAKU、Catherine"],
  ]],
  ["bullettrain", "https://api.uta-net.com/song/363207/", [
    ["AwA AwA","MEG.ME、Sota Hanamura","MEG.ME、Louis、Sota Hanamura","MEG.ME、Louis"],
  ]],
  ["milk", "https://utaten.com/artist/lyric/12145?page=2", [
    ["コーヒーが飲めません","岡部波音","岡部波音",""],
    ["夜明け","柴山慧","柴山慧","川口圭太"],
  ]],
  ["milk", "https://www.kinokuniya.co.jp/f/dsg-10-4988002944439", [
    ["On your mark","園田健太郎","JIN","JIN"],
    ["エビバディグッジョブ！","松原さらり","田中俊亮","田中俊亮"],
    ["LUCKY CALL","イワツボコーダイ","イワツボコーダイ、Kuwagata Fukino","イワツボコーダイ、Kuwagata Fukino"],
    ["ハピダン","渡辺拓也","渡辺拓也","渡辺拓也"],
    ["Buffalo Shuffle","YU-G","高田雅矢、YU-G","高田雅矢"],
    ["Kiss Plan","SoichiroK","SoichiroK、Nozomu.S","Soulife"],
    ["Diary","高田雅矢","高田雅矢","高田雅矢"],
    ["ブンブンブン","藤原優樹","コモリタミノル","コモリタミノル"],
    ["ブルーシャワー","渡辺拓也","渡辺拓也","渡辺拓也"],
    ["I CAN DRINK","岡部波音","岡部波音","岡部波音"],
  ]],
  ["milk", "https://www.yodobashi.com/product/100000009003699078/", [
    ["Aiシャンデリア","イワツボコーダイ、uyu","イワツボコーダイ、uno blaqlo","uno blaqlo"],
    ["topaz","SoichiroK","SoichiroK、Nozomu.S","Soulife"],
    ["奇跡が空に恋を響かせた","園田健太郎","江上浩太郎","江上浩太郎"],
    ["ジブンエール","M!LK","塩原大貴","園田健太郎"],
    ["labyrinth","Masaki Fujiwara","RUSH EYE、Masaki Tomiyama","Masaki Tomiyama"],
    ["Break it down","Iren Miyagawa","RUSH EYE、SUNNY-PLAY","RUSH EYE"],
    ["HIKARI","柴山慧","柳沢英樹","柳沢英樹"],
    ["STARS","HIKARI","HIKARI","HIKARI"],
    ["コトノハ","さくらしめじ","さくらしめじ","eimi"],
    ["Milestone","園田健太郎","園田健太郎","園田健太郎"],
  ]],
  ["milk", "https://www.youtube.com/watch?v=S3ptFcm1wXE", [
    ["Ribbon","園田健太郎","すみだしんや","eimi"],
  ]],
  ["milk", "https://www.yodobashi.com/product/100000009004193893/", [
    ["爆裂愛してる","浅野尚志","浅野尚志","浅野尚志"],
    ["好きすぎて滅！","MUTEKI DEAD SNAKE","浅野尚志","浅野尚志"],
    ["まちあわせ","YUUKI SANO","YUUKI SANO、Kyosuke Yamanaka","Kyosuke Yamanaka"],
  ]],
  ["milk", "https://www.yodobashi.com/product/100000009004193894/", [
    ["Love Drive","Sora、ZEN","ZEN、Sora","ZEN"],
  ]],
  ["milk", "https://api.uta-net.com/song/388160/", [
    ["クレッシェンド","YUUKI SANO、玉谷友輝","YUUKI SANO、めんま",""],
  ]],
  ["sakurashimeji", "https://www.uta-net.com/song/247226/", [
    ["いくじなし","川上真樹","矢島直樹","矢島直樹"],
  ]],
  ["sakurashimeji", "https://www.uta-net.com/song/247225/", [
    ["きのうのゆめ","宮崎まゆ","宮崎まゆ","木村有希"],
  ]],
  ["sakurashimeji", "https://www.youtube.com/watch?v=ryBtCy_skpA", [
    ["春が鳴った","髙田彪我","髙田彪我","Naoki Itai"],
  ]],
  ["sakurashimeji", "https://www.youtube.com/watch?v=h3Mx4nTLhCU", [
    ["ガラクタ","田中雅功","田中雅功","島田昌典"],
  ]],
  ["sakurashimeji", "https://www.youtube.com/watch?v=T_R9OqWTBXo", [
    ["明日を","Sakurashimeji","Sakurashimeji",""],
  ]],
  ["sakurashimeji", "https://www.youtube.com/watch?v=OW6r04cfsl4", [
    ["いつかサヨナラ","Sakurashimeji","髙田彪我","オカモトコウキ(OKAMOTO'S)"],
  ]],
  ["sakurashimeji", "https://www.uta-net.com/song/353654/", [
    ["生きるよ","田中雅功","高田彪我","佐々木“コジロー”貴之"],
  ]],
  ["sakurashimeji", "https://www.uta-net.com/song/350373/?target=composer", [
    ["ただ君が","田中雅功","田中雅功","山下洋介"],
  ]],
  ["sakurashimeji", "https://www.uta-net.com/song/382036/", [
    ["スパイス","Sakurashimeji","高田彪我","高田彪我"],
  ]],
  ["sakurashimeji", "https://www.uta-net.com/song/382035/", [
    ["英雄のススメ","田中雅功・新井弘毅","高田彪我・新井弘毅","新井弘毅・キャサリン"],
  ]],
  ["sakurashimeji", "https://api.uta-net.com/song/382034/", [
    ["who!","田中雅功","田中雅功","Sakurashimeji"],
  ]],
  ["sakurashimeji", "https://api.uta-net.com/song/382033/", [
    ["ランドリー","田中雅功","田中雅功","柿澤秀吉"],
  ]],
  ["sakurashimeji", "https://www.uta-net.com/song/382032/?target=arranger", [
    ["normal","田中雅功","田中雅功","永澤和真(agehasprings)"],
  ]],
  ["sakurashimeji", "https://www.uta-net.com/song/354340/", [
    ["大好きだったあの子を嫌いになって","田中雅功","田中雅功",""],
  ]],
  ["super-dragon", "https://www.uta-net.com/song/218844/", [
    ["Pendulum Beat!","Yocke","三村真也","Yocke"],
  ]],
  ["super-dragon", "https://utaten.com/artist/lyric/21975", [
    ["Ooh! Ooh!","Yocke","Yocke",""],
    ["New Rise","LOAR、ジャン海渡、松村和哉","Tiyon'TC'Mack、GIBUM","Tiyon'TC'Mack、GIBUM"],
  ]],
  ["super-dragon", "https://www.uta-net.com/song/351139/?target=tieup", [
    ["Gotta Keep It Going On","CHILLCAT THE BASTET・JEAN KAYTO","Joe Lawrence・Kieran Davis",""],
  ]],
  ["super-dragon", "https://www.uta-net.com/song/351138/", [
    ["Breakdown Anthem","LOAR・JEAN KAYTO","Bad Milk・Jonathan Bratthall Tideman",""],
  ]],
  ["super-dragon", "https://api.uta-net.com/song/360145/", [
    ["Downforce","RIKE・JEAN ・TOMOYA","RIKE","RIKE"],
  ]],
  ["super-dragon", "https://www.uta-net.com/song/368759/", [
    ["Dreamland","CHILLCAT THE BASTET・JEAN・TOMOYA","Nameless A.K.A NL","Nameless A.K.A NL"],
  ]],
  ["super-dragon", "https://www.uta-net.com/song/374394/", [
    ["Hallucination of Love","CHILLCAT THE BASTET・TOMOYA・JEAN","Nameless A.K.A NL","Nameless A.K.A NL"],
  ]],
  ["super-dragon", "https://www.uta-net.com/song/374389/", [
    ["Omaejanai","TSUYOSHI・JEAN・TOMOYA","TSUYOSHI・Yocke","Yocke"],
  ]],
  ["super-dragon", "https://ftp.uta-net.com/song/401386/", [
    ["本能","TSUYOSHI・JEAN・TOMOYA","TSUYOSHI・JEAN・Yocke","TSUYOSHI・Yocke"],
  ]],
  ["super-dragon", "https://api.uta-net.com/song/403369/?target=arranger", [
    ["So Woo (2026 Remix)","KAIKI・JEAN・TOMOYA・Chevy Legato","ES-PLANT・Taku Goto・Chevy Legato","Shinji Miyauchi"],
  ]],
  ["super-dragon", "https://www.uta-net.com/song/382422/?target=lyricist", [
    ["Concealer","JEAN・TOMOYA・ALYSA","JEAN・Noli Stark・KANE・ALYSA","Noli Stark・KANE"],
  ]],
  ["super-dragon", "https://www.uta-net.com/song/403365/?target=arranger", [
    ["FIT CHECK","JEAN・TOMOYA・sheidA","JEAN・HYOMA・sheidA・Yohji Igarashi","Yohji Igarashi"],
  ]],
  ["super-dragon", "https://www.uta-net.com/song/403364/?target=composer", [
    ["Studio","JEAN・TOMOYA","JEAN・KANE・Noli Stark","KANE・Noli Stark"],
  ]],
  ["super-dragon", "https://tower.jp/item/8016925", [
    ["Call Me Asap","Nao'ymt、TOMOYA (SUPER★DRAGON)","Nao'ymt","Nao'ymt"],
    ["NUMBER","Shinji Miyauchi","Shinji Miyauchi","Shinji Miyauchi"],
  ]],
  ["super-dragon", "https://www.youtube.com/watch?v=cGzV77yCqW4", [
    ["Good Times & Tan Lines","TSUYOSHI、JEAN","TSUYOSHI、JEAN、Miyauchi Shinji","Miyauchi Shinji"],
  ]],
  ["ebissh", "https://api.uta-net.com/song/241324/", [
    ["マイ・フレンド","TANTARAS","TANTARAS","TANTARAS"],
  ]],
  ["ebissh", "https://www.uta-net.com/song/241323/", [
    ["キミでいっぱい","TANTARAS","TANTARAS","TANTARAS"],
  ]],
  ["ebissh", "https://utaten.com/artist/lyric/23726", [
    ["今日は家に帰らないで","JUNE、sheep","JUNE",""],
  ]],
  ["ebissh", "https://ameblo.jp/onenonly-blog/entry-12805684770.html", [
    ["恋はタイミング","TANTARAS","TANTARAS",""],
  ]],
  ["satori", "https://www.uta-net.com/song/239090/?Aselect=2", [
    ["ヘルプ ユー","FMY・sheep","FMY","FMY"],
  ]],
  ["satori", "https://ftp.uta-net.com/song/239089/", [
    ["gomenne","FMY","FMY","FMY"],
  ]],
  ["satori", "https://api.uta-net.com/song/248668/?target=composer", [
    ["WE/GO","Hisashi Kondo","Kotaro Kusuno","Kotaro Kusuno"],
  ]],
  ["satori", "https://www.uta-net.com/song/248667/", [
    ["Stay Alive","Hisashi Kondo","Kotaro Kusuno","Kotaro Kusuno"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/259038/", [
    ["Sexy Beach Party Yes!!","JUNE・kyo-hey","JUNE","JUNE"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/259037/", [
    ["What About This?","JUNE","JUNE","JUNE"],
  ]],
  ["one-n-only", "https://api.uta-net.com/song/361201/", [
    ["Fiesta","前迫潤哉","前迫潤哉・ツカダタカシゲ","ツカダタカシゲ"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/361200/", [
    ["R.U.S.H","JUNE・HAYATO","JUNE・HAYATO","JUNE"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/361199/", [
    ["Free Hug","JUNE","JUNE・Ethan Augustin","Ethan Augustin・JUNE"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/352765/", [
    ["DOMINO","JUNE","JUNE・Ethan Augustin","Ethan Augustin・JUNE"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/361198/?target=composer", [
    ["Too Much","JUNE・HAYATO","JUNE・Ethan Augustin・HAYATO","Ethan Augustin・JUNE"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/361197/", [
    ["Burn it out","長谷川大介(SUPA LOVE)","長谷川大介(SUPA LOVE)","長谷川大介(SUPA LOVE)"],
  ]],
  ["one-n-only", "https://api.uta-net.com/song/361196/", [
    ["ALL OUT","HAYATO・KENSHIN・NAOYA・JUNE","JUNE","JUNE"],
  ]],
  ["one-n-only", "https://www.youtube.com/watch?v=b_4j9lyqlpI", [
    ["WARAiNA","JUNE、D&H","JUNE、Ryumei Odagi","Ryumei Odagi、JUNE"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/392332/?target=kashi", [
    ["Samba de Night Fever","岡村洋佑","岡村洋佑","岡村洋佑"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/392331/?target=kashi", [
    ["Beast Mode","小泉果奈","Uio","Uio"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/259039/", [
    ["I’M SWAG","JUNE","JUNE","JUNE"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/259036/", [
    ["Everything’s Changing","Keiko Imaizumi、JUNE","Jang YiJeong","Jang Yijeong"],
  ]],
  ["one-n-only", "https://www.uta-net.com/song/360212/", [
    ["Fight or Die","EMI K. Lynn","Rouno","Rouno"],
  ]],
  ["genjibu", "https://www.uta-net.com/song/275322/", [
    ["ラベンダー","矢野水音","朴優尊","楊慶豪"],
  ]],
  ["genjibu", "https://ftp.uta-net.com/song/381177/", [
    ["パラノイドランデブー","川谷絵音","川谷絵音","川谷絵音"],
  ]],
  ["genjibu", "https://www.youtube.com/watch?v=3h8iVVPlc9A", [
    ["ビネットネット","笹川真生","笹川真生","笹川真生"],
  ]],
  ["genjibu", "https://www.uta-net.com/song/381666/?target=lyricist", [
    ["希望的観測の定義","久下真音","久下真音","久下真音"],
  ]],
  ["genjibu", "https://www.youtube.com/watch?v=5Ag702gj19w", [
    ["火宴","Kiyoki","SARVAL","SARVAL、Orcaにゃん、真白あまね"],
    ["ラブリーズン","syudou","syudou","渡辺壮亮"],
    ["逃光行","Kiyoki","SARVAL","SARVAL、Orcaにゃん、KONPEKi、CS4W、Kiyoki"],
  ]],
  ["genjibu", "https://ftp.uta-net.com/song/400343/", [
    ["逃光行","Kiyoki","SARVAL","SARVAL・Orcaにゃん・KONPEKi・CS4W・Kiyoki"],
  ]],
  ["genjibu", "https://mdb.tower.jp/release/12688422/%E5%A4%9A%E4%B8%96%E7%95%8C%E8%A7%A3%E9%87%88%EF%BC%9C%E9%80%9A%E5%B8%B8%E7%9B%A4%EF%BC%9E", [
    ["柘榴","久下真音","久下真音","久下真音、100回嘔吐"],
    ["嗜好に関する世論調査","久下真音","久下真音","久下真音"],
    ["嘘から始まる自称系","AZUKI、Mayune、福原健太郎、山本メーコ","久下真音","久下真音"],
    ["In the Nude","nqrse、久下真音","久下真音","久下真音"],
    ["スノウダンス","Ayase","Ayase","Ayase"],
    ["夢に唄えば","久下真音","久下真音","久下真音"],
    ["シェイクスピアに学ぶ恋愛定理","久下真音","久下真音","久下真音"],
    ["幽かな夜の夢","久下真音","久下真音","久下真音"],
    ["原因は自分にある。","久下真音","久下真音","久下真音"],
    ["ネバーエンドロール","100回嘔吐","100回嘔吐","100回嘔吐"],
  ]],
  ["buddiis", "https://www.youtube.com/watch?v=i0aivDzCFyw", [
    ["CLICK ME","JUNE","JUNE、Ethan Augustin","Ethan Augustin"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/322856/?target=composer", [
    ["SM:)LE","渡辺拓也","渡辺拓也","渡辺拓也"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/323451/?target=composer", [
    ["RISE IN LOVE","Takahito Nakamura・SNARE COVER・sorano・Ryo Ito","Takahito Nakamura・SNARE COVER・sorano・Ryo Ito","Takahito Nakamura"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/343700/", [
    ["Koi to me","Jay Hong・gratia・Takahito Nakamura・Ryo Ito","Jay Hong・gratia・Takahito Nakamura・Ryo Ito","Takahito Nakamura"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/341246/", [
    ["Glow Gold","UTA・SUNNY BOY","UTA","UTA"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/344618/", [
    ["Brightness","ERECA","pw.a・ERECA","pw.a・MADLEMON"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/344617/?target=composer", [
    ["Mr.Freak Out","RIKE・Funk Uchino","RIKE・Funk Uchino","RIKE"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/337335/", [
    ["Magic","UTA","UTA","UTA"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/344616/?Aselect=2", [
    ["Lack","SARAH","Carlos Okabe・Makoto Nobumasa","Carlos Okabe"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/344615/?target=art", [
    ["P.A.R.T.Y","Yui Kylee・Mai Haylee・Walter Q. Jackson III・Myko ISLAND・Ryo Ito","Yui Kylee・Mai Haylee・Walter Q. Jackson III・Myko ISLAND・Ryo Ito","Myko ISLAND"],
  ]],
  ["buddiis", "https://www.uta-net.com/song/344614/?target=tieup", [
    ["WE HIGH","TSINGTAO・Sorato・Ryo Ito","TSINGTAO・Sorato・Ryo Ito","Sorato"],
  ]],
  ["buddiis", "https://api.uta-net.com/song/344613/", [
    ["BUD","MADLEMON","MADLEMON","MADLEMON"],
  ]],
  ["buddiis", "https://ftp.uta-net.com/song/344612/", [
    ["SUNSHINE","Jay Hong・Tae Mu・Kentarou・Ryo Ito","Jay Hong・Tae Mu・Kentarou・Ryo Ito","Jay Hong"],
  ]],
  ["icex", "https://www.kinokuniya.co.jp/f/dsg-10-4988002932382", [
    ["CANDY","RUSH EYE","KISSY、RUSH EYE","MADLEMON"],
    ["Play The Music","Anna Kusakawa","SILLY TEMBA、Anna Kusakawa","SILLY TEMBA"],
  ]],
  ["icex", "https://www.uta-net.com/song/342016/?Aselect=2", [
    ["Sunny Road","TSINGTAO・YAGO","TSINGTAO・YAGO","TSINGTAO・YAGO"],
  ]],
  ["icex", "https://api.uta-net.com/song/342014/", [
    ["COUNT DOWN","渡辺拓也","渡辺拓也","渡辺拓也"],
  ]],
  ["icex", "https://www.youtube.com/watch?v=NRTKxI8VBwg", [
    ["Retro Toy Pop","","MADLEMON",""],
  ]],
  ["icex", "https://www.uta-net.com/song/360824/", [
    ["Hollywood","ロースケイ","岡村晃志","MADLEMON"],
  ]],
  ["icex", "https://ftp.uta-net.com/song/360823/", [
    ["ダイ キ ライ","カイザー恵理菜","Takahito Nakamura","knoak"],
  ]],
  ["icex", "https://www.uta-net.com/song/347410/", [
    ["シブヤ 午後6時","ユニ(Anddy Mule)","安部純","家原正樹"],
  ]],
  ["icex", "https://www.uta-net.com/song/360822/", [
    ["CARNIVAL","喜介","渡辺拓也・喜介","渡辺拓也・喜介"],
  ]],
  ["icex", "https://www.uta-net.com/song/360821/?Aselect=2", [
    ["listen to your heart","多田慎也","多田慎也","島田尚"],
  ]],
  ["icex", "https://www.uta-net.com/song/360820/", [
    ["Butterfly Echo","松原さらり","高橋亮人","高橋亮人"],
  ]],
  ["icex", "https://www.uta-net.com/song/360819/", [
    ["恋ソーダ","MEG.ME","金崎真士","金崎真士(SUPA LOVE)"],
  ]],
  ["icex", "https://www.uta-net.com/song/360818/", [
    ["Dash and Rush","カイザー恵理菜","西沢文人","伊藤立"],
  ]],
  ["icex", "https://www.youtube.com/watch?v=jW8RYF8lha4", [
    ["ビリミ","miyakei","大智, 伊橋成哉, Suzzy",""],
  ]],
  ["icex", "https://www.uta-net.com/song/360817/?Aselect=2", [
    ["Destiny","RUSH EYE","Masaki Tomiyama・RUSH EYE","Masaki Tomiyama"],
  ]],
  ["lienel", "https://www.uta-net.com/song/356886/?Aselect=2", [
    ["Curry on love","イイジマケン","イイジマケン・おかだともなり","イイジマケン・おかだともなり"],
  ]],
  ["lienel", "https://www.uta-net.com/song/359006/?Aselect=2", [
    ["ギラサマ","山下和彰","山下和彰","山下和彰"],
  ]],
  ["lienel", "https://www.youtube.com/watch?v=fZAF31lip4g", [
    ["Awesome day","Kazuaki Yamashita","Kazuaki Yamashita","Kazuaki Yamashita"],
  ]],
  ["lienel", "https://www.youtube.com/watch?v=0UCOhI9jTOA", [
    ["愛のダバダ","Takashi Asano","Takashi Asano","Takashi Asano"],
  ]],
  ["lienel", "https://www.uta-net.com/song/401049/", [
    ["Shake It Up","Kanata Okajima・Soma Genda","Kanata Okajima・Soma Genda","Soma Genda"],
  ]],
  ["lienel", "https://www.uta-net.com/song/397925/?target=tieup", [
    ["一途な輪舞","浅野尚志・pw.a","pw.a・浅野尚志","pw.a・浅野尚志"],
  ]],
  ["lienel", "https://www.yodobashi.com/product/100000009003720392/", [
    ["Love Me Madly","園田健太郎","園田健太郎","園田健太郎"],
    ["Summer Boy!Summer Girl!","森若香織","成海カズト","YASU"],
    ["Neo ROMANTIC","ムラマサヒロキ","ムラマサヒロキ","ムラマサヒロキ"],
  ]],
  ["iiondo", "https://www.uta-net.com/song/397445/?target=composer", [
    ["はつ恋ONDO","新井弘毅","新井弘毅","キャサリン"],
  ]],
  ["iiondo", "https://api.uta-net.com/song/400596/", [
    ["夢の途中で","新井弘毅・GAKU","新井弘毅・GAKU","村雲順樹"],
  ]],
  ["iiondo", "https://www.uta-net.com/song/400594/", [
    ["未完成ラブソング","小久保祐希","小久保祐希・石黒剛","石黒剛"],
  ]],
  ["dish", "https://www.uta-net.com/song/298373/", [
    ["ルーザー","北村匠海","DISH//","川口圭太・DISH//"],
  ]],
  ["dish", "https://www.uta-net.com/song/298372/", [
    ["QQ","橘柊生","JQ(Nulbarich)",""],
  ]],
  ["dish", "https://www.uta-net.com/song/298371/?target=composer", [
    ["ニューノーマル","長屋晴子(緑黄色社会)","長屋晴子(緑黄色社会)","板井直樹・山本隼人"],
  ]],
  ["dish", "https://api.uta-net.com/song/296514/", [
    ["あたりまえ","北村匠海","北村匠海",""],
  ]],
  ["dish", "https://www.uta-net.com/song/298370/", [
    ["Seagull","新井弘毅","新井弘毅","新井弘毅"],
  ]],
  ["dish", "https://www.uta-net.com/song/270661/?target=composer", [
    ["NOT FLUNKY","新井弘毅","新井弘毅",""],
  ]],
  ["dish", "https://www.uta-net.com/song/298368/", [
    ["君の家しか知らない街で","くじら","くじら","くじら"],
  ]],
  ["dish", "https://www.youtube.com/watch?v=nEmAjJsFeV8", [
    ["僕らが強く。","","hattori","宗本康兵"],
  ]],
  ["dish", "https://www.uta-net.com/song/298367/", [
    ["未完成なドラマ","松尾レミ(GLIM SPANKY)","GLIM SPANKY","亀本寛貴"],
  ]],
  ["dish", "https://www.uta-net.com/song/298366/?target=composer", [
    ["バースデー","新井弘毅","新井弘毅","新井弘毅・村山シベリウス達彦"],
  ]],
  ["dish", "https://tower.jp/item/3233808", [
    ["I Can Hear","磯崎健史","磯崎健史","川端良征"],
    ["こくっちゃえっつーの!","小倉しんこう","小倉しんこう","小倉しんこう、梅原新"],
    ["TENKOUSEI","岡部波音","川副克弥","川副克弥"],
    ["I Can Hear ～Instrumental～","磯崎健史","磯崎健史","川端良征"],
  ]],
  ["prizmax", "https://www.youtube.com/watch?v=L3NY9iW6jbw", [
    ["Mysterious Eyes","Kotaro Egami、DAIKI","Kotaro Egami、Justin Morets","Kotaro Egami、Justin Morets"],
  ]],
  ["prizmax", "https://utaten.com/artist/lyric/12474", [
    ["Mysterious Eyes (New Version)","DAIKI、Kotaro Egami","Justin Morets、Kotaro Egami",""],
  ]],
  ["prizmax", "https://www.uta-net.com/song/266477/?target=art", [
    ["Light The Night","Justin Reinstein・Jeff Miyahara","Justin Reinstein・Jeff Miyahara",""],
  ]],
  ["prizmax", "https://www.uta-net.com/song/266476/", [
    ["DADADADADADA","Jeff Miyahara・U・OHGA","Jeff Miyahara・U・OHGA",""],
  ]],
  ["prizmax", "https://www.uta-net.com/song/266475/", [
    ["BAD LOVE","Jeff Miyahara・U・OHGA","Jeff Miyahara・U・OHGA",""],
  ]],
  ["prizmax", "https://www.uta-net.com/song/266474/?target=tieup", [
    ["WHO","Jeff Miyahara・Oliver Wood・Greg Stainer of Hollaphonic","Jeff Miyahara・Oliver Wood・Greg Stainer of Hollaphonic",""],
  ]],
  ["prizmax", "https://api.uta-net.com/song/266473/", [
    ["Sweet Goodbye","Jeff Miyahara","Jeff Miyahara",""],
  ]],
  ["prizmax", "https://www.uta-net.com/song/255309/", [
    ["Candy","DAIKI","S.KAY",""],
  ]],
  ["prizmax", "https://www.uta-net.com/song/256756/?target=tieup", [
    ["rewind","高杉碧・DAIKI","Nick T Oxley",""],
  ]],
  ["prizmax", "https://www.uta-net.com/song/258522/", [
    ["South Cross","YUUKI","S.KAY",""],
  ]],
  ["prizmax", "https://ftp.uta-net.com/song/259995/", [
    ["I hate you","WIN","WIN",""],
  ]],
  ["prizmax", "https://tower.jp/item/4445742", [
    ["Gradually","","BASSICK","BASSICK"],
    ["Pleasure","wisy","S.KAY","S.KAY"],
    ["Sing it!","田村翔、DAIKI","MORISAKI WIN (森崎ウィン)","江上浩太郎、Justin Morets"],
    ["Angel","田村翔、DAIKI","MORISAKI WIN (森崎ウィン)","S.KAY"],
    ["REBORN","田村翔、DAIKI","susumu-k","susumu-k"],
    ["my girl","wisy","S.KAY","S.KAY"],
    ["UP＜UPBEAT","wisy","S.KAY","S.KAY"],
    ["Never","TIM（黒川ティム）、DAIKI、WIN、YUUKI","WIN（森崎ウィン）","山内雄喜"],
    ["Someday","wisy","S.KAY","S.KAY"],
    ["Just Revolution","wisy","S.KAY","S.KAY"],
    ["It’s Love","wisy","S.KAY","S.KAY"],
    ["FANTASISTA","黒川ティム、DAIKI","susumu-k","susumu-k"],
    ["Three Things","黒川ティム、DAIKI","MORISAKI WIN (森崎ウィン)","Kentaro Ishii"],
  ]],
  ["magic-boyz", "https://www.uta-net.com/song/213524/?Aselect=2", [
    ["Do The D-D-T!!","抹 a.k.a. ナンブヒトシ","mel house","mel house"],
  ]],
  ["magic-boyz", "https://ftp.uta-net.com/song/235128/?target=arranger", [
    ["ハミダス","トーマ・リュウト・マヒロ","nabepro",""],
  ]],
  ["magic-boyz", "https://www.uta-net.com/song/235127/?Aselect=2", [
    ["illson feat.NIPPS、オカモトレイジ(OKAMOTO'S)","NIPPS・VIKN","nabepro",""],
  ]],
  ["magic-boyz", "https://www.uta-net.com/song/235126/?Aselect=2", [
    ["MOTE☆MAGiC 2017","BOO","BOO",""],
  ]],
  ["magic-boyz", "https://www.uta-net.com/song/235125/", [
    ["俺の髪は黒","オカモトレイジ(OKAMOTO'S)","",""],
  ]],
  ["magic-boyz", "https://api.uta-net.com/song/202475/?target=kashi", [
    ["オレでしょ？？","先代 J horse","DJ BAKU(KAIKOO)","DJ BAKU"],
  ]],
  ["magic-boyz", "https://api.uta-net.com/song/235123/?target=tieup", [
    ["DK GO!!!","抹 a.k.a. ナンブヒトシ","Yohji Igarashi",""],
  ]],
  ["magic-boyz", "https://api.uta-net.com/song/235121/?target=composer", [
    ["MAGiC RiDE 2017","夏目悠一郎(High Kick Entertainment inc.)","夏目悠一郎(High Kick Entertainment inc.)",""],
  ]],
  ["magic-boyz", "https://www.uta-net.com/song/221402/", [
    ["Oh!!!受験☆Night Fever","ZEN-LA-ROCK","Sam is Ohm","Sam is Ohm"],
  ]],
  ["magic-boyz", "https://www.uta-net.com/song/235119/", [
    ["でも、ダメ、ゼッタイ","カワムラユキ","Taichi Master",""],
  ]],
  ["magic-boyz", "https://www.uta-net.com/song/202476/", [
    ["ありのままでマジボ","acharu","nabepro","nabepro"],
  ]],
  ["magic-boyz", "https://www.uta-net.com/song/226922/?target=composer", [
    ["3.141592","TOKYO HEALTH CLUB","TOKYO HEALTH CLUB","TOKYO HEALTH CLUB"],
  ]],
  ["magic-boyz", "https://www.uta-net.com/song/235124/", [
    ["MAGiC SPELL〜かけちゃうぞ!ぴっぴっぴっ〜","NIPPS、VIKN","nabepro",""],
    ["MAGiC SPELL〜かけちゃうぞ！ぴっぴっぴっ〜","NIPPS、VIKN","nabepro",""],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/240508_idola", [
    ["序章 -revelation-","","辻村有記、伊藤 賢","辻村有記、伊藤 賢"],
    ["Heroes","辻村有記","辻村有記、伊藤 賢","辻村有記、伊藤 賢"],
    ["Brand New Day","ヤマザキタイキ、RIKI（Jam Fuzz Kid）","ヤマザキタイキ（Jam Fuzz Kid）","日比野裕史（Blue Bird’s Nest）"],
    ["Re:volution","田邊駿一","田邊駿一","BLUE ENCOUNT"],
    ["MEKIMEKI","サトダユーリ（SUPA LOVE）","サトダユーリ（SUPA LOVE）","木下龍平（SUPA LOVE）"],
    ["MONONOFU NIPPON feat. 布袋寅泰","前山田健一","前山田健一","辻村有記、Naoki Itai"],
    ["一味同心","百田夏菜子","百田夏菜子","永澤和真"],
    ["桃照桃神","ポチョムキン（餓鬼レンジャー）","及川千春（鋭児）、ポチョムキン（餓鬼レンジャー）","及川千春（鋭児）"],
    ["Majoram Therapie","只野菜摘","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）"],
    ["追憶のファンファーレ","yonkey","yonkey","yonkey"],
    ["いちごいちえ","CLIEVY（C&K）","CLIEVY（C&K）","小松一也"],
    ["L.O.V.E","栗原 暁（Jazzin’park）、久保田真悟（Jazzin’park）","久保田真悟（Jazzin’park）","久保田真悟（Jazzin’park）"],
    ["Friends Friends Friends","清 竜人","清 竜人","清 竜人"],
    ["誓い未来","北川悠仁","北川悠仁、岡田実音","PRIMAGIC"],
    ["idola","只野菜摘","NARASAKI","NARASAKI"],
  ]],
  ["momoclo", "https://mcz-release.com/sound/mcz_zzs3/", [
    ["ピンキージョーンズ -ZZ ver.-","村野直球","NARASAKI","NARASAKI"],
    ["CONTRADICTION -ZZ ver.-","前田たかひろ","大隅知宇","ゆよゆっぺ"],
    ["Z女戦争 -ZZ ver.-","ティカ・α","ティカ・α","近藤研二"],
    ["黒い週末 -ZZ ver.-","只野菜摘","NARASAKI","NARASAKI"],
    ["空のカーテン -ZZ ver.-","高橋久美子","横山克","宗本康兵"],
    ["仮想ディストピア -ZZ ver.-","只野菜摘","AKIRASTAR","R・O・N"],
    ["Link Link -ZZ ver.-","只野菜摘","小川コータ","生田真心"],
    ["WE ARE BORN -ZZ ver.-","藤林聖子","tatsuo","tatsuo"],
    ["白金の夜明け -ZZ ver.-","前田たかひろ","横山 克","横山 克"],
    ["BLAST！ -ZZ ver.-","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/hikarimichi", [
    ["ヒカリミチ","ももいろクローバーZ","多田慎也","佐々木博史"],
  ]],
  ["momoclo", "https://mcz-release.com/sound/matsukensamba2/", [
    ["マツケンサンバⅡ×行くぜっ！怪盗少女 -TeddyLoid ULTRA MASHUP ver.-","吉峯暁子、前山田健一","菊池俊輔、宮川彬良、前山田健一","TeddyLoid"],
  ]],
  ["momoclo", "https://www.youtube.com/watch?v=_S_5hlNRTe0", [
    ["Cross Dimension","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/news/240627_02", [
    ["レナセールセレナーデ","大森元貴","大森元貴","山下洋介"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/news/240816_01", [
    ["Burn your Beat","只野菜摘","R・O・N","R・O・N"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/241004_%E3%80%8C%E3%82%84%E3%82%8F%E3%81%8F%E6%81%8B%E3%81%97%E3%81%A6-%E3%80%9C%E3%81%9A%E3%81%A3%E3%81%A8%E5%83%95%E3%82%89%E3%81%A7%E3%81%84%E3%82%89%E3%82%8C%E3%81%BE%E3%81%99%E3%82%88%E3%81%86", [
    ["やわく恋して 〜ずっと僕らでいられますように〜","大槻ケンヂ","NARASAKI","特撮、神村紗希（弦編曲）"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/250430_%E3%80%8Cacceleration%E3%80%8D", [
    ["Acceleration","神田ジョン（PENGUIN RESEARCH）","神田ジョン（PENGUIN RESEARCH）","神田ジョン（PENGUIN RESEARCH）"],
  ]],
  ["momoclo", "https://mcz-release.com/sound/event-horizon/", [
    ["Event Horizon","藤林聖子","haruka、齋藤大輝","DJ Mass MAD Izm* & B36（LEONAIR）"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/250716_%E3%80%8Ccosmic-commotion%E3%80%8D", [
    ["Cosmic Commotion","ウ山あまね","PAS TASTA","PAS TASTA"],
  ]],
  ["momoclo", "https://contents.oricon.co.jp/prof/484876/lyrics/261050/", [
    ["可視光線","小林私","小林私","村山☆潤"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/260501_%E3%80%8C%E3%83%A0%E3%83%8D%E3%83%A2%E3%82%B7%E3%83%A5%E3%83%8D%E3%80%8D", [
    ["ムネモシュネ","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）","平田祥一郎（SUPA LOVE）"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/260617_%E3%80%8Csecond-route%E3%80%8D", [
    ["SECOND ROUTE","K2DN.","K2DN.","K2DN.、corin."],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/260703_%E3%80%8C%E4%BC%9A%E5%BF%83%E3%81%AE%E4%B8%80%E5%8A%87%E3%80%8D", [
    ["会心の一劇","zopp、Maho Hamaguchi","豊森裕介、マサ","田中タリラ、マサ"],
  ]],
  ["momoclo", "https://www.momoclo.net/archives/discography/260826_%E3%80%8C%E7%84%A1-%E6%88%91-%E5%A4%A2-%E4%B8%AD%E3%80%8D", [
    ["無 我 夢 中","OCHAN","OCHAN","OCHAN"],
  ]],
];

const discographyCredits = new Map();
for (const [group, source, rows] of creditSources) {
  if (!discographyCredits.has(group)) discographyCredits.set(group, new Map());
  const credits = discographyCredits.get(group);
  for (const [title, ...names] of rows) credits.set(title, [names, source]);
}

if (!discographyCredits.has("ebichu")) discographyCredits.set("ebichu", new Map());
discographyCredits.get("ebichu").set("仮契約のシンデレラ(long ver.)", [["杉山勝彦","杉山勝彦","杉山勝彦"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("梅", [["前山田健一","前山田健一","前山田健一"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("あたしきっと無限ルーパー", [["さつき が てんこもり","さつき が てんこもり","大箭マサヤ"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("R-O-B-O-C-K", [["U-re:x","U-re:x","U-re:x"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("大人はわかってくれない", [["田村歩美","田村歩美","田村歩美"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("体操", [["坂本龍一、Peter Barakan","坂本龍一、YMO","三浦康嗣"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("禁断のカルマ", [["杉山勝彦","杉山勝彦","杉山勝彦"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("誘惑したいや", [["田村歩美","田村歩美","田村歩美"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("いい湯かな？", [["大内正徳","大内正徳","大内正徳"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("手をつなごう", [["柳達基","宅見将典","宅見将典"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("中人DANCE MUSIC", [["シライシ紗トリ","石井竜也","シライシ紗トリ"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("頑張ってる途中", [["池田貴史","池田貴史","池田貴史"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("あるあるフラダンス", [["小川コータ","小川コータ","立山秋航"],"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"]);
discographyCredits.get("ebichu").set("金八DANCE MUSIC", [["前山田健一","前山田健一","さつき が てんこもり"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);
discographyCredits.get("ebichu").set("未確認中学生X(金八ver.)", [["IMAKISASA","IMAKISASA","APAZZI、IMAKISASA"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);
discographyCredits.get("ebichu").set("私立恵比寿中学の日常(Interlude)：早弁ラップ", [["DJみそしるとMCごはん","DJみそしるとMCごはん","DJみそしるとMCごはん"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);
discographyCredits.get("ebichu").set("バタフライエフェクト", [["U-re:x","U-re:x","U-re:x"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);
discographyCredits.get("ebichu").set("フユコイ", [["田仲圭太","田仲圭太","松隈ケンタ"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);
discographyCredits.get("ebichu").set("ハイタテキ！", [["TAKUYA、MEG.ME","TAKUYA","TAKUYA、Keisuke Iizuka"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);
discographyCredits.get("ebichu").set("大漁恵比寿節", [["井手コウジ","井手コウジ","井手コウジ"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);
discographyCredits.get("ebichu").set("買い物しようと町田へ", [["大内正徳","大内正徳","大内正徳"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);
discographyCredits.get("ebichu").set("私立恵比寿中学の日常(Epilogue)：蛍の光(Demo)", [["尾崎世界観","尾崎世界観","尾崎世界観"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);
discographyCredits.get("ebichu").set("ゑびすとてたまわんせむ", [["Oichan","Oichan","Oichan"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("制服”報連相″ファンク", [["corin.","corin.","corin."],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("感情電車", [["田村歩美","田村歩美","田村歩美"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("紅の詩", [["TAKUYA","TAKUYA","TAKUYA、Keisuke Iizuka"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("コミックガール", [["北島康雄","四星球","四星球"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("さよならばいばいまたあした", [["角舘健悟","角舘健悟","角舘健悟"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("なないろ", [["池田貴史","池田貴史","池田貴史、山口寛雄"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("君のままで", [["Hiroyuki Fujino","Hiroyuki Fujino","Hiroyuki Fujino"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("藍色のMonday", [["CMJK","CMJK","CMJK"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("春の嵐", [["照井順政","照井順政","照井順政"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("フォーエバー中坊", [["前山田健一","前山田健一","鈴木雅也"],"https://www.shiritsuebichu.jp/discography/ebicracy/"]);
discographyCredits.get("ebichu").set("Anytime, Anywhere", [["大橋ちっぽけ","大橋ちっぽけ","岩崎隆一"],"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"]);
discographyCredits.get("ebichu").set("きゅるん", [["高橋久美子","COMiNUM、Myko ISLAND、Ryo Ito","TomoLow"],"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"]);
discographyCredits.get("ebichu").set("ハッピーエンドとそれから", [["石原慎也","石原慎也","板井直樹"],"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"]);
discographyCredits.get("ebichu").set("トキメキ的週末論", [["児玉雨子","山﨑佳祐","山﨑佳祐"],"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"]);
discographyCredits.get("ebichu").set("シュガーグレーズ", [["TORIENA","TORIENA","TORIENA"],"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"]);
discographyCredits.get("ebichu").set("さよなら秘密基地", [["けんたあろは","けんたあろは","けんたあろは"],"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"]);
discographyCredits.get("ebichu").set("ナガレボシ", [["Giz’Mo","ArmySlick、Giz’Mo","ArmySlick"],"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"]);
discographyCredits.get("ebichu").set("宇宙は砂時計", [["キタニタツヤ","キタニタツヤ","笹川真生、キタニタツヤ"],"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"]);
discographyCredits.get("ebichu").set("イヤフォン・ライオット", [["児玉雨子","杉山勝彦","野村陽一郎"],"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"]);
if (!discographyCredits.has("bolt")) discographyCredits.set("bolt", new Map());
discographyCredits.get("bolt").set("まわりみち", [["YouSee","松崎兵太","松崎兵太"],"https://evilamag.com/news/post/3083/"]);
discographyCredits.get("bolt").set("Catch The Rainbow", [["ツキダタダシ","ツキダタダシ","ツキダタダシ"],"https://evilamag.com/news/post/3083/"]);
discographyCredits.get("bolt").set("USHIRO-META-I", [["HASEGAWA、Ryo Shiraki","Ryo Shiraki、石川陽泉","石川陽泉"],"https://evilamag.com/news/post/3083/"]);
discographyCredits.get("bolt").set("Yummy!", [["SHUN（TOTALFAT）","SHUN（TOTALFAT）","TOTALFAT"],"https://evilamag.com/news/post/3083/"]);
discographyCredits.get("bolt").set("Don’t Blink", [["Jose（TOTALFAT）","Jose（TOTALFAT）","TOTALFAT"],"https://evilamag.com/news/post/3083/"]);
discographyCredits.get("bolt").set("JUST NOD", [["Chisa（Lucie,Too）、桑原永江","Chisa（Lucie,Too）","Lucie,Too"],"https://evilamag.com/news/post/3083/"]);
discographyCredits.get("bolt").set("未完成呼吸", [["只野菜摘","松崎兵太","松崎兵太"],"https://evilamag.com/news/post/3083/"]);
discographyCredits.get("bolt").set("Hear You", [["渡辺裕貴","渡辺裕貴","SonoSheet"],"https://evilamag.com/news/post/3083/"]);
discographyCredits.get("bolt").set("Please Together", [["服部祐希","服部祐希","服部祐希"],"https://evilamag.com/news/post/3083/"]);
discographyCredits.get("bolt").set("HOT CAKE", [["降谷建志","降谷建志","SpecialThanks"],"https://evilamag.com/news/post/3083/"]);

if (!discographyCredits.get("team-shachi").has("Voyage")) discographyCredits.get("team-shachi").set("Voyage", [["沖聡次郎","沖聡次郎","沖聡次郎"],"https://lp.p.pia.jp/article/news/311424/index.html"]);
if (!discographyCredits.get("team-shachi").has("おとなりさん")) discographyCredits.get("team-shachi").set("おとなりさん", [["ヤマモトショウ","ヤマモトショウ","ヤマモトショウ"],"https://lp.p.pia.jp/article/news/311424/index.html"]);
if (!discographyCredits.get("team-shachi").has("愛のニルバーナ")) discographyCredits.get("team-shachi").set("愛のニルバーナ", [["浅野尚志","浅野尚志","浅野尚志"],"https://lp.p.pia.jp/article/news/311424/index.html"]);
if (!discographyCredits.get("team-shachi").has("沸き曲")) discographyCredits.get("team-shachi").set("沸き曲", [["藤田卓也","藤田卓也","藤田卓也"],"https://lp.p.pia.jp/article/news/311424/index.html"]);
if (!discographyCredits.get("team-shachi").has("FANTASTIC MIRAI")) discographyCredits.get("team-shachi").set("FANTASTIC MIRAI", [["永井葉子（SCRAMBLES）","松隈ケンタ","SCRAMBLES"],"https://lp.p.pia.jp/article/news/311424/index.html"]);
if (!discographyCredits.get("team-shachi").has("舞頂破")) discographyCredits.get("team-shachi").set("舞頂破", [["永澤和真","永澤和真","永澤和真"],"https://lp.p.pia.jp/article/news/311424/index.html"]);
if (!discographyCredits.get("team-shachi").has("勲章")) discographyCredits.get("team-shachi").set("勲章", [["松隈ケンタ、永井葉子（SCRAMBLES）","松隈ケンタ","SCRAMBLES"],"https://lp.p.pia.jp/article/news/311424/index.html"]);
if (!discographyCredits.get("team-shachi").has("江戸女")) discographyCredits.get("team-shachi").set("江戸女", [["川谷絵音","川谷絵音","川谷絵音"],"https://lp.p.pia.jp/article/news/311424/index.html"]);
if (!discographyCredits.get("team-shachi").has("縁爛")) discographyCredits.get("team-shachi").set("縁爛", [["MIMiNARI","本間昭光","本間昭光"],"https://lp.p.pia.jp/article/news/311424/index.html"]);
if (!discographyCredits.get("team-shachi").has("だれかのために生きる今日を")) discographyCredits.get("team-shachi").set("だれかのために生きる今日を", [["浦小雪","浦小雪","浦小雪、清水哲平"],"https://lp.p.pia.jp/article/news/311424/index.html"]);

// Sources for individual recordings checked during the song identity review.
discographyCredits.get("momoclo").set("ももクロの令和ニッポン万歳!", [["前山田健一", "前山田健一", "徳田光希"], "https://www.uta-net.com/song/267772/"]);
discographyCredits.get("momoclo").set("Chai Maxx", [["只野菜摘", "横山克", "横山克"], "https://www.uta-net.com/song/109872/"]);
discographyCredits.get("momoclo").set("Chai Maxx ZERO", [["只野菜摘", "横山克", "横山克"], "https://www.uta-net.com/song/182920/"]);
discographyCredits.get("ebichu").set("トーキョーズ・ウェイ！", [["細井涼介・林武蔵", "細井涼介・林武蔵", "林武蔵・細井涼介"], "https://www.uta-net.com/song/348671/"]);
discographyCredits.get("team-shachi").set("NEO首都移転計画", [["Naoki Takada", "Naoki Takada・Shintaro“Growth”Izutsu", "Shintaro“Growth”Izutsu"], "https://www.uta-net.com/song/350246/"]);
discographyCredits.get("dish").set("猫", [["あいみょん", "あいみょん", "Tomi Yo"], "https://www.uta-net.com/song/234121/"]);
discographyCredits.get("dish").set("東京VIBRATION (in 2022)", [["岡部波音", "岡部波音", ""], "https://www.uta-net.com/song/318127/"]);
discographyCredits.get("dish").set("横浜VIBRATION", [["岡部波音", "岡部波音", "山下洋介"], "https://www.uta-net.com/song/230647/"]);
discographyCredits.get("bullettrain").set("ライオンライフ", [["mampuku・inn・村山智之・Mitsunori Ikeda", "mampuku・inn・村山智之・Mitsunori Ikeda", "Mitsunori Ikeda"], "https://www.uta-net.com/song/217357/"]);
discographyCredits.get("ebichu").set("私立恵比寿中学の日常(Epilogue)：蛍の光(Demo)", [["尾崎世界観","尾崎世界観","尾崎世界観"],"https://www.shiritsuebichu.jp/discography/kinpachi/"]);

// Recording-specific credit sources. Keep original titles for links and search.
discographyCredits.get("momoclo").set("On Your Mark", [["ファンキー加藤","ファンキー加藤・大知正紘・田中隼人",""],"https://www.uta-net.com/song/298290/"]);
discographyCredits.get("momoclo").set("七色のスターダスト", [["伊勢正三・南こうせつ","南こうせつ",""],"https://www.uta-net.com/song/157725/"]);
discographyCredits.get("momoclo").set("あの素晴しい愛をもう一度", [["北山修","加藤和彦",""],"https://www.uta-net.com/song/42579/"]);
discographyCredits.get("momoclo").set("夢の浮世に咲いてみな", [["岩里祐穂・Paul Stanley","Paul Stanley・Greg Collins",""],"https://www.uta-net.com/song/178714/"]);
discographyCredits.get("momoclo").set("Another World", [["AKIRA","岩見直明",""],"https://www.uta-net.com/song/333022/"]);
discographyCredits.get("momoclo").set("じゃないほう", [["橋口洋平(wacci)","橋口洋平(wacci)",""],"https://www.uta-net.com/song/315326/"]);
discographyCredits.get("momoclo").set("赤い幻夜", [["Mio Aoyama・土城温美","鈴木大輔",""],"https://www.uta-net.com/song/299883/"]);
discographyCredits.get("momoclo").set("パーティーは今 / 特撮×ももいろクローバーZ", [["大槻ケンヂ","NARASAKI",""],"https://www.uta-net.com/song/271025/"]);
discographyCredits.get("momoclo").set("太陽とえくぼ", [["渡邉美佳","渡邉美佳",""],"https://www.uta-net.com/song/171510/"]);
discographyCredits.get("momoclo").set("fall into me", [["R・O・N","R・O・N",""],"https://www.uta-net.com/song/171509/"]);
discographyCredits.get("momoclo").set("だって あーりんなんだもーん☆", [["前山田健一","前山田健一",""],"https://www.uta-net.com/song/171507/"]);
discographyCredits.get("momoclo").set("ありがとうのプレゼント", [["ENA☆","河合英嗣",""],"https://www.uta-net.com/song/171506/"]);
discographyCredits.get("momoclo").set("恋は暴れ鬼太鼓", [["ENA☆","樫原伸彦",""],"https://www.uta-net.com/song/171505/"]);
discographyCredits.get("momoclo").set("We are UFI!!!", [["前山田健一","前山田健一",""],"https://www.uta-net.com/song/123779/"]);
discographyCredits.get("momoclo").set("渚のラララ", [["加瀬邦彦","加瀬邦彦",""],"https://www.uta-net.com/song/244528/"]);
discographyCredits.get("momoclo").set("涙目のアリス", [["松井五郎","林哲司",""],"https://www.uta-net.com/song/244527/"]);
discographyCredits.get("momoclo").set("あーりんは反抗期!", [["前山田健一","前山田健一",""],"https://www.uta-net.com/song/244526/"]);
discographyCredits.get("momoclo").set("教育", [["浜野謙太","浜野謙太",""],"https://www.uta-net.com/song/244525/"]);
discographyCredits.get("momoclo").set("津軽半島龍飛崎", [["田久保真見","田尾将実",""],"https://www.uta-net.com/song/244524/"]);
discographyCredits.get("momoclo").set("シングルベッドはせまいのです", [["前山田健一","前山田健一",""],"https://www.uta-net.com/song/244523/"]);
discographyCredits.get("momoclo").set("事務所にもっと推され隊", [["前山田健一","前山田健一",""],"https://www.uta-net.com/song/244522/"]);
discographyCredits.get("momoclo").set("ベターis the Best", [["前山田健一","前山田健一",""],"https://www.uta-net.com/song/134694/"]);
discographyCredits.get("momoclo").set("忘れられぬミュージック", [["松任谷由実・寺岡呼人・ゆず・桜井和寿","松任谷由実",""],"https://www.uta-net.com/song/167042/"]);
discographyCredits.get("momoclo").set("フルーツ5姉妹", [["岡田実音","岡田実音",""],"https://www.uta-net.com/song/228992/"]);
discographyCredits.get("momoclo").set("おどるポンポコリン", [["さくらももこ","織田哲郎",""],"https://www.uta-net.com/song/273190/"]);
discographyCredits.get("momoclo").set("ありがとうのうた", [["うらん","菊谷知樹",""],"https://www.uta-net.com/song/273189/"]);
discographyCredits.get("momoclo").set("私を選んで！花輪くん", [["前山田健一","前山田健一",""],"https://www.uta-net.com/song/273188/"]);
discographyCredits.get("momoclo").set("鉄血†Gravity (feat. ももいろクローバーZ)", [["エンドケイプ","ゆよゆっぺ",""],"https://www.uta-net.com/song/315594/"]);
discographyCredits.get("momoclo").set("One Night Carnival", [["綾小路翔","綾小路翔",""],"https://www.uta-net.com/song/15614/"]);
discographyCredits.get("ebichu").set("風になりたい", [["宮沢和史","宮沢和史",""],"https://www.uta-net.com/song/8221/"]);
discographyCredits.get("ebichu").set("ノーダウト", [["藤原聡","藤原聡",""],"https://www.uta-net.com/song/247316/"]);
discographyCredits.get("ebichu").set("タマシイレボリューション", [["越智志帆","越智志帆",""],"https://www.uta-net.com/song/100570/"]);
discographyCredits.get("ebichu").set("Wonderland", [["iri","iri・ESME MORI",""],"https://www.uta-net.com/song/264241/"]);
discographyCredits.get("ebichu").set("金木犀の夜", [["佐藤千亜妃","佐藤千亜妃",""],"https://www.uta-net.com/song/255448/"]);
discographyCredits.get("ebichu").set("糸", [["中島みゆき","中島みゆき",""],"https://www.uta-net.com/song/10225/"]);
discographyCredits.get("ebichu").set("愛のために", [["奥田民生","奥田民生",""],"https://www.uta-net.com/song/7675/"]);
discographyCredits.get("ebichu").set("シャングリラ", [["高橋久美子","橋本絵莉子",""],"https://www.uta-net.com/song/47975/"]);
discographyCredits.get("ebichu").set("CITRUS", [["工藤大輝・花村想太","Kaz Kuwamura・中山翔吾",""],"https://www.uta-net.com/song/292678/"]);
discographyCredits.get("ebichu").set("黒毛和牛上塩タン焼680円", [["愛","愛",""],"https://www.uta-net.com/song/24311/"]);
discographyCredits.get("ebichu").set("深夜高速", [["鈴木圭介","鈴木圭介",""],"https://www.uta-net.com/song/75483/"]);
discographyCredits.get("ebichu").set("GLAMOROUS SKY", [["AI YAZAWA","HYDE",""],"https://www.uta-net.com/song/29674/"]);
discographyCredits.get("ebichu").set("ナンダカンダ", [["GAKU-MC","浅倉大介",""],"https://www.uta-net.com/song/12359/"]);
discographyCredits.get("ebichu").set("白日", [["Daiki Tsuneta","Daiki Tsuneta",""],"https://www.uta-net.com/song/263550/"]);
discographyCredits.get("ebichu").set("Automatic", [["Utada Hikaru","Utada Hikaru",""],"https://www.uta-net.com/song/10887/"]);
discographyCredits.get("ebichu").set("ワンダーフォーゲル", [["岸田繁","岸田繁",""],"https://www.uta-net.com/song/37920/"]);
discographyCredits.get("ebichu").set("ケダモノのフレンズ", [["にしな","にしな",""],"https://www.uta-net.com/song/295485/"]);
discographyCredits.get("ebichu").set("くちばしにチェリー", [["Yoshie Nakano・Masaki Mori","Yoshie Nakano・Masaki Mori",""],"https://www.uta-net.com/song/15939/"]);
discographyCredits.get("ebichu").set("シンデレラボーイ", [["石原慎也","Saucy Dog",""],"https://www.uta-net.com/song/306236/"]);
discographyCredits.get("ebichu").set("星のかけらを探しに行こう Again", [["杏子","馬場一嘉・杏子",""],"https://www.uta-net.com/song/48159/"]);
discographyCredits.get("ebichu").set("若者のすべて", [["志村正彦","志村正彦",""],"https://www.uta-net.com/song/57940/"]);
discographyCredits.get("ebichu").set("ポンパラ ペコルナ パピヨッタ", [["田中直基","菅野よう子",""],"https://www.uta-net.com/song/196076/"]);
discographyCredits.get("team-shachi").set("まってるね", [["秋本帆華","川嶋あい",""],"https://www.uta-net.com/song/314483/"]);
discographyCredits.get("team-shachi").set("One-One-Love", [["浅野尚志","浅野尚志",""],"https://www.uta-net.com/song/314491/"]);
discographyCredits.get("team-shachi").set("Bunny", [["岩崎慧","岩崎慧",""],"https://www.uta-net.com/song/314481/"]);
discographyCredits.get("team-shachi").set("BURNING FESTIVAL", [["FISHBOY・中田敦彦","宮田'レフティ'リョウ",""],"https://www.uta-net.com/song/253551/"]);
discographyCredits.get("team-shachi").set("七色のスターダスト", [["伊勢正三・南こうせつ","南こうせつ",""],"https://www.uta-net.com/song/157725/"]);
discographyCredits.get("team-shachi").set("おっとりガールの憂鬱", [["浅利進吾","浅利進吾",""],"https://www.uta-net.com/song/190701/"]);
discographyCredits.get("team-shachi").set("私がセンター", [["井上トモノリ","井上トモノリ",""],"https://www.uta-net.com/song/190700/"]);
discographyCredits.get("team-shachi").set("ベイビーミソカツ", [["理姫","奥脇達也",""],"https://www.uta-net.com/song/224855/"]);
discographyCredits.get("team-shachi").set("ら・ら・ら・アイドル", [["浅野尚志","浅野尚志",""],"https://www.uta-net.com/song/224854/"]);
discographyCredits.get("team-shachi").set("泣いてなんかいないよ", [["7th Avenue","7th Avenue・奈緒",""],"https://www.uta-net.com/song/224853/"]);
discographyCredits.get("team-shachi").set("小さな夜のうた", [["氏家エイミー","西川ノブユキ",""],"https://www.uta-net.com/song/224852/"]);
discographyCredits.get("team-shachi").set("翼を授けてグローリア", [["some","井口イチロウ",""],"https://www.uta-net.com/song/224851/"]);
discographyCredits.get("team-shachi").set("レディオにおねがい", [["浅野尚志","いとうりな(Lighter190E)",""],"https://www.uta-net.com/song/224850/"]);
discographyCredits.get("team-shachi").set("太陽神", [["SHiN・藤森慎吾","小松一也・JUVENILE",""],"https://www.uta-net.com/song/253550/"]);
discographyCredits.get("tacoyaki-rainbow").set("七色の風", [["響木アオ","響木アオ",""],"https://www.uta-net.com/song/264966/"]);
discographyCredits.get("tokisen").set("100000000万％愛♡", [["すぅ(SILENT SIREN)","クボナオキ(M-AG)",""],"https://www.uta-net.com/song/385653/"]);
discographyCredits.get("tokisen").set("来世でも誇れる人生をっ！", [["吉川ひより(超ときめき宣伝部)","ONIGAWARA",""],"https://www.uta-net.com/song/378880/"]);
discographyCredits.get("tokisen").set("Happy time", [["MUTEKI DEAD SNAKE","めんま",""],"https://www.uta-net.com/song/374287/"]);
discographyCredits.get("tokisen").set("うぬぼれくらいでいいじゃない", [["常楽寺澪","石黒剛・常楽寺澪",""],"https://www.uta-net.com/song/367124/"]);
discographyCredits.get("tokisen").set("SHINY PINK♡", [["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE",""],"https://www.uta-net.com/song/366822/"]);
discographyCredits.get("rock-a-japonica").set("Memories", [["津波幸平・大塚利恵","津波幸平",""],"https://www.uta-net.com/song/260794/"]);
discographyCredits.get("rock-a-japonica").set("イエロー", [["ENJOY MUSIC CLUB","ENJOY MUSIC CLUB",""],"https://www.uta-net.com/song/260796/"]);
discographyCredits.get("rock-a-japonica").set("SUPER STAR", [["NaNa★MUSiC","D&H",""],"https://www.uta-net.com/song/260795/"]);
discographyCredits.get("rock-a-japonica").set("キミと笑顔", [["IMAKISASA","IMAKISASA",""],"https://www.uta-net.com/song/260793/"]);
discographyCredits.get("rock-a-japonica").set("さよならからはじまりへ", [["堀江晶太","堀江晶太",""],"https://www.uta-net.com/song/260792/"]);
discographyCredits.get("bullettrain").set("MECHA KUCHA", [["北村匠海","橘柊生・泉大智・新井弘毅",""],"https://www.uta-net.com/song/404545/"]);
discographyCredits.get("bullettrain").set("Yes! 東京", [["Y-クルーズ・エンヤ、OHTORA、SYO、Kyono Miyako","Y-クルーズ・エンヤ、maeshima soshi、OHTORA、SYO、Kyono Miyako",""],"https://www.uta-net.com/song/395624/"]);
discographyCredits.get("bullettrain").set("好きだから走れ!!!!!!! (feat. SUPER★DRAGON, Sakurashimeji, ONE N' ONLY, BUDDiiS, ICEx & Lienel)", [["YUUKI SANO・玉谷友輝","YUUKI SANO・7th Avenue・サイトウリョースケ",""],"https://www.uta-net.com/song/397444/"]);
discographyCredits.get("bullettrain").set("Beautiful Chaser", [["jam","山崎燿",""],"https://www.uta-net.com/song/193977/"]);
discographyCredits.get("bullettrain").set("Starlight", [["丸山真由子","丸山真由子",""],"https://www.uta-net.com/song/176537/"]);
discographyCredits.get("milk").set("罪と罰と雨とキス", [["児玉雨子・三好啓太","三好啓太",""],"https://www.uta-net.com/song/396805/"]);
discographyCredits.get("milk").set("しおざきわんだーらんど", [["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE",""],"https://www.uta-net.com/song/395497/"]);
discographyCredits.get("milk").set("真・運命", [["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE",""],"https://www.uta-net.com/song/394421/"]);
discographyCredits.get("milk").set("Yes! 東京", [["Y-クルーズ・エンヤ、OHTORA、SYO、Kyono Miyako","Y-クルーズ・エンヤ、maeshima soshi、OHTORA、SYO、Kyono Miyako",""],"https://www.uta-net.com/song/395624/"]);
discographyCredits.get("milk").set("好きだから走れ!!!!!!! (feat. SUPER★DRAGON, Sakurashimeji, ONE N' ONLY, BUDDiiS, ICEx & Lienel)", [["YUUKI SANO・玉谷友輝","YUUKI SANO・7th Avenue・サイトウリョースケ",""],"https://www.uta-net.com/song/397444/"]);
discographyCredits.get("milk").set("最後の雨", [["夏目純","都志見隆",""],"https://www.uta-net.com/song/362866/"]);
discographyCredits.get("milk").set("マッちょっちょ！", [["塩崎太智","シャリ",""],"https://www.uta-net.com/song/362865/"]);
discographyCredits.get("milk").set("さあ今日も一歩ずつ前へ", [["曽野舜太・Yohei Abe","Yohei Abe・Haruna",""],"https://www.uta-net.com/song/362864/"]);
discographyCredits.get("milk").set("カーテン", [["吉田仁人","吉田仁人",""],"https://www.uta-net.com/song/362862/"]);
discographyCredits.get("milk").set("MUKATSUKI", [["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE",""],"https://www.uta-net.com/song/250539/"]);
discographyCredits.get("milk").set("HYBRID", [["corin.","corin.",""],"https://www.uta-net.com/song/250538/"]);
discographyCredits.get("sakurashimeji").set("Yes! 東京", [["Y-クルーズ・エンヤ、OHTORA、SYO、Kyono Miyako","Y-クルーズ・エンヤ、maeshima soshi、OHTORA、SYO、Kyono Miyako",""],"https://www.uta-net.com/song/395624/"]);
discographyCredits.get("sakurashimeji").set("好きだから走れ!!!!!!! (feat. SUPER★DRAGON, Sakurashimeji, ONE N' ONLY, BUDDiiS, ICEx & Lienel)", [["YUUKI SANO・玉谷友輝","YUUKI SANO・7th Avenue・サイトウリョースケ",""],"https://www.uta-net.com/song/397444/"]);
discographyCredits.get("super-dragon").set("Tomodachi", [["HYOMA・TOMOYA","HYOMA・Yocke・Ace Hashimoto・JEAN",""],"https://www.uta-net.com/song/403368/"]);
discographyCredits.get("super-dragon").set("One More Dance", [["TSUYOSHI・JEAN","TSUYOSHI・JEAN・Noli Stark・KANE",""],"https://www.uta-net.com/song/403366/"]);
discographyCredits.get("super-dragon").set("Yes! 東京", [["Y-クルーズ・エンヤ、OHTORA、SYO、Kyono Miyako","Y-クルーズ・エンヤ、maeshima soshi、OHTORA、SYO、Kyono Miyako",""],"https://www.uta-net.com/song/395624/"]);
discographyCredits.get("super-dragon").set("好きだから走れ!!!!!!! (feat. SUPER★DRAGON, Sakurashimeji, ONE N' ONLY, BUDDiiS, ICEx & Lienel)", [["YUUKI SANO・玉谷友輝","YUUKI SANO・7th Avenue・サイトウリョースケ",""],"https://www.uta-net.com/song/397444/"]);
discographyCredits.get("super-dragon").set("Athena", [["TOMOYA","D3adStock",""],"https://www.uta-net.com/song/374392/"]);
discographyCredits.get("super-dragon").set("Bad Bitter Honey", [["Yocke・Tomoya","Yocke",""],"https://www.uta-net.com/song/344733/"]);
discographyCredits.get("super-dragon").set("Aim So High", [["Kai Otsuka・ES-PLANT・Jean・Tsuyoshi","ES-PLANT・Kai Otsuka",""],"https://www.uta-net.com/song/344732/"]);
discographyCredits.get("super-dragon").set("Rock Tonight", [["MATATABI","Nameless A.K.A NL",""],"https://www.uta-net.com/song/276123/"]);
discographyCredits.get("super-dragon").set("Caravan", [["Yocke","Yocke",""],"https://www.uta-net.com/song/278504/"]);
discographyCredits.get("super-dragon").set("Take It To The Top", [["MATATABI","Nameless A.K.A NL",""],"https://www.uta-net.com/song/278503/"]);
discographyCredits.get("super-dragon").set("パンデミック", [["Yocke","Yocke",""],"https://www.uta-net.com/song/278502/"]);
discographyCredits.get("super-dragon").set("真冬の熱帯夜", [["Yocke・螺子アリサ","Yocke",""],"https://www.uta-net.com/song/278501/"]);
discographyCredits.get("super-dragon").set("Hard Days", [["Yocke","Yocke",""],"https://www.uta-net.com/song/278500/"]);
discographyCredits.get("super-dragon").set("On My Way", [["Yocke","Yocke",""],"https://www.uta-net.com/song/278509/"]);
discographyCredits.get("super-dragon").set("Piranha", [["Yocke","Yocke",""],"https://www.uta-net.com/song/278508/"]);
discographyCredits.get("super-dragon").set("BlackJack", [["Yocke","Yocke",""],"https://www.uta-net.com/song/278507/"]);
discographyCredits.get("super-dragon").set("Drive Me Crazy", [["MATATABI・K-Steelo","Nameless A.K.A NL",""],"https://www.uta-net.com/song/276122/"]);
discographyCredits.get("super-dragon").set("Gong", [["BENA","MISA(from 3LAB)・12(from 3LAB)",""],"https://www.uta-net.com/song/278505/"]);
discographyCredits.get("super-dragon").set("リマカブロ!", [["Yocke","sora",""],"https://www.uta-net.com/song/263445/"]);
discographyCredits.get("super-dragon").set("Get Lite!", [["Yocke・毅・ジャン","Jumi Lite・Yocke",""],"https://www.uta-net.com/song/263440/"]);
discographyCredits.get("super-dragon").set("BIG DIPPER", [["木下智哉","木下智哉",""],"https://www.uta-net.com/song/222519/"]);
discographyCredits.get("super-dragon").set("INAZUMA", [["Yocke","Yocke",""],"https://www.uta-net.com/song/222517/"]);
discographyCredits.get("super-dragon").set("GETSUYOUBI", [["Yocke","緒方洋平",""],"https://www.uta-net.com/song/222516/"]);
discographyCredits.get("super-dragon").set("MIKAZUKI", [["Yocke","Yocke",""],"https://www.uta-net.com/song/222515/"]);
discographyCredits.get("super-dragon").set("ARIGATO", [["Yocke","Yocke",""],"https://www.uta-net.com/song/222514/"]);
discographyCredits.get("one-n-only").set("Yes! 東京", [["Y-クルーズ・エンヤ、OHTORA、SYO、Kyono Miyako","Y-クルーズ・エンヤ、maeshima soshi、OHTORA、SYO、Kyono Miyako",""],"https://www.uta-net.com/song/395624/"]);
discographyCredits.get("one-n-only").set("好きだから走れ!!!!!!! (feat. SUPER★DRAGON, Sakurashimeji, ONE N' ONLY, BUDDiiS, ICEx & Lienel)", [["YUUKI SANO・玉谷友輝","YUUKI SANO・7th Avenue・サイトウリョースケ",""],"https://www.uta-net.com/song/397444/"]);
discographyCredits.get("one-n-only").set("もっと大きな愛で包み込むから...", [["HISASHI KONDO・K","K",""],"https://www.uta-net.com/song/283360/"]);
discographyCredits.get("one-n-only").set("Destiny", [["JUNE","JUNE・Ryumei odagi",""],"https://www.uta-net.com/song/284188/"]);
discographyCredits.get("genjibu").set("Yes! 東京", [["Y-クルーズ・エンヤ、OHTORA、SYO、Kyono Miyako","Y-クルーズ・エンヤ、maeshima soshi、OHTORA、SYO、Kyono Miyako",""],"https://www.uta-net.com/song/395624/"]);
discographyCredits.get("genjibu").set("好きだから走れ!!!!!!! (feat. SUPER★DRAGON, Sakurashimeji, ONE N' ONLY, BUDDiiS, ICEx & Lienel)", [["YUUKI SANO・玉谷友輝","YUUKI SANO・7th Avenue・サイトウリョースケ",""],"https://www.uta-net.com/song/397444/"]);
discographyCredits.get("buddiis").set("Yes! 東京", [["Y-クルーズ・エンヤ、OHTORA、SYO、Kyono Miyako","Y-クルーズ・エンヤ、maeshima soshi、OHTORA、SYO、Kyono Miyako",""],"https://www.uta-net.com/song/395624/"]);
discographyCredits.get("buddiis").set("好きだから走れ!!!!!!! (feat. SUPER★DRAGON, Sakurashimeji, ONE N' ONLY, BUDDiiS, ICEx & Lienel)", [["YUUKI SANO・玉谷友輝","YUUKI SANO・7th Avenue・サイトウリョースケ",""],"https://www.uta-net.com/song/397444/"]);
discographyCredits.get("icex").set("Yes! 東京", [["Y-クルーズ・エンヤ、OHTORA、SYO、Kyono Miyako","Y-クルーズ・エンヤ、maeshima soshi、OHTORA、SYO、Kyono Miyako",""],"https://www.uta-net.com/song/395624/"]);
discographyCredits.get("icex").set("好きだから走れ!!!!!!! (feat. SUPER★DRAGON, Sakurashimeji, ONE N' ONLY, BUDDiiS, ICEx & Lienel)", [["YUUKI SANO・玉谷友輝","YUUKI SANO・7th Avenue・サイトウリョースケ",""],"https://www.uta-net.com/song/397444/"]);
discographyCredits.get("lienel").set("Yes! 東京", [["Y-クルーズ・エンヤ、OHTORA、SYO、Kyono Miyako","Y-クルーズ・エンヤ、maeshima soshi、OHTORA、SYO、Kyono Miyako",""],"https://www.uta-net.com/song/395624/"]);
discographyCredits.get("lienel").set("好きだから走れ!!!!!!! (feat. SUPER★DRAGON, Sakurashimeji, ONE N' ONLY, BUDDiiS, ICEx & Lienel)", [["YUUKI SANO・玉谷友輝","YUUKI SANO・7th Avenue・サイトウリョースケ",""],"https://www.uta-net.com/song/397444/"]);
discographyCredits.get("dish").set("MECHA KUCHA", [["北村匠海","橘柊生・泉大智・新井弘毅",""],"https://www.uta-net.com/song/404545/"]);
discographyCredits.get("dish").set("ラブソングなんて似合わない", [["磯崎健史","磯崎健史",""],"https://www.uta-net.com/song/156170/"]);
discographyCredits.get("prizmax").set("CRYSTAL CHILDREN", [["めけてとにせん","めけて",""],"https://www.uta-net.com/song/65230/"]);
discographyCredits.get("magic-boyz").set("『ずら』との遭遇!", [["YOUNG-G・原田喜照・トーマ・リュウト・マヒロ","YOUNG-G・原田喜照",""],"https://www.uta-net.com/song/226919/"]);
discographyCredits.get("magic-boyz").set("10000000000YEN", [["ポチョムキン・YOSHI・トーマ・リュウト・マヒロ・ジョー","GP",""],"https://www.uta-net.com/song/226921/"]);
discographyCredits.get("magic-boyz").set("ON & ON", [["HUNGER・トーマ・リュウト・マヒロ","DJ Mitsu The Beats",""],"https://www.uta-net.com/song/226920/"]);
discographyCredits.get("magic-boyz").set("パーリーしようよ", [["PES(RIP SLYME)","PES(RIP SLYME)",""],"https://www.uta-net.com/song/235118/"]);
discographyCredits.get("ebichu").set("ebiture", [["前山田健一","前山田健一","前山田健一"],"https://www.gamers.co.jp/pd/10081945/"]);
discographyCredits.get("ebichu").set("ebiture(FAMIEN'18 NIGHT ver.)(Live)", [["Kenichi Maeyamada","Tasuku Maeda","Tasuku Maeda"],"https://www.qobuz.com/us-en/album/famien18-in-yamanakako-day1-shiritsu-ebisu-chugaku/mw0nb1x4fdsoc"]);
discographyCredits.get("super-dragon").set("NUMBER", [["Shinji Miyauchi、TSUYOSHI、JEAN、TOMOYA","Shinji Miyauchi、TSUYOSHI、JEAN","Shinji Miyauchi"],"https://www.youtube.com/watch?v=m-ja4Ri3fNM"]);
discographyCredits.get("bullettrain").set("NINE LIVES", [["Aimi Vader、Hiroki Arai、NoQ","pw.a、ERECA、YU-G、Ryu、Samuel Kim、Sorato、Ryo Ito","SILLY TEMBA"],"https://www.youtube.com/watch?v=EtGVe9gU988"]);
discographyCredits.get("tokisen").set("開花宣言！", [["ケリー","Hayato Yamamoto、YUUKI SANO","Hayato Yamamoto"],"https://www.youtube.com/watch?v=LQCt6sl2PBA"]);
discographyCredits.get("ukka").set("ティーンスピリット", [["タカハシヒョウリ","Dr.Usui","Dr.Usui"],"https://www.uta-net.com/song/344673/"]);
discographyCredits.get("bolt").set("BON-NO BORN", [["桑原永江、GONGON","GONGON","GONGON"],"https://evilamag.com/news/post/1170/"]);
discographyCredits.get("amefurasshi").set("イニミニマニモ", [["MOMONADY","Waker、Tubarão","Tubarão"],"https://www.youtube.com/watch?v=auOBvxPtvhk"]);
discographyCredits.get("tohoku").set("気楽に行こうよ", [["Megu Ensaka","Megu Ensaka、Takayuki Ohta","Megu Ensaka、Takayuki Ohta"],"https://www.youtube.com/watch?v=oPDA3sLyjAY"]);
discographyCredits.get("bolt").set("キミと笑顔", [["IMAKISASA","IMAKISASA",""],"https://www.uta-net.com/song/260793/"]);
discographyCredits.get("rock-a-japonica").set("烈 作朗 ~レッツクロウ~", [["CHI-MEY","CHI-MEY","CHI-MEY"],"https://www.uta-net.com/song/220221/"]);
discographyCredits.get("rock-a-japonica").set("アブラカタブラ アルジェブラ", [["宮下浩司","宮下浩司",""],"https://www.uta-net.com/song/211158/"]);
discographyCredits.get("buddiis").set("LÖVE ME", [["SHOOT","MADLEMON","MADLEMON"],"https://www.uta-net.com/song/373671/"]);
discographyCredits.get("buddiis").set("Ütopia", [["ERECA","MADLEMON","MADLEMON・pw.a"],"https://www.uta-net.com/song/360269/"]);
discographyCredits.get("prizmax").set("Beginning", [["HIRO","Jeff Miyahara・U","U"],"https://www.uta-net.com/song/278901/"]);
discographyCredits.get("ukka").set("We are...", [["Lotus Leaves", "Lotus Leaves、タケダナオキ", "高野 勲"], "https://www.youtube.com/watch?v=PtYj5lKwPaI"]);
discographyCredits.get("ukka").set("We are...（reprise）", [["Lotus Leaves", "タケダナオキ、Lotus Leaves", "高野 勲"], "https://www.youtube.com/watch?v=umaTvJRJVh0"]);
discographyCredits.get("ukka").set("We are... (reprise)", [["Lotus Leaves", "タケダナオキ、Lotus Leaves", "高野 勲"], "https://www.youtube.com/watch?v=umaTvJRJVh0"]);
discographyCredits.get("ukka").set("僕らのハジマリ", [["松下典由","松下典由","松下典由"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("わたしロマンス", [["岡野りほ、永塚健登","矢野博康","矢野博康"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("急なロマンティック", [["金子麻友美","金子麻友美、久下真音","久下真音"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("お年頃distance", [["killa","ピオーネ","ピオーネ、mr. cosmic men"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("オスグッド・コミュニケーション", [["オーノカズナリ","ピオーネ","ピオーネ、mr. cosmic men"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("みしてかしてさわらして", [["PA-NON、オーノカズナリ、四市田松白","四市田松白","四市田松白"],"https://www.youtube.com/watch?v=njmLsiL46_c"]);
discographyCredits.get("ukka").set("こころ予報", [["上田ゆう子","大崎隼人","大崎隼人"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("嘘とライラック", [["大崎隼人、オーノカズナリ","大崎隼人","大崎隼人"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("はっぴースキップ☆ジャンプ", [["上田ゆう子","大崎隼人","大崎隼人"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("エビ・バディ・ワナ・ビー", [["オーノカズナリ","多田慎也","島田尚"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("タリルリラ", [["多田慎也","多田慎也","オーノカズナリ"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);
discographyCredits.get("ukka").set("Believe", [["イノトモ","大崎隼人","大崎隼人"],"https://ameblo.jp/ukka-official/entry-12805740811.html"]);

// Additional song and recording credits. A blank arranger is intentional for covers.
discographyCredits.get("momoclo").set("COLOR feat. ももいろクローバーZ", [["田村歩美(たむらぱん)","田村歩美(たむらぱん)","田村歩美"],"https://www.uta-net.com/song/264401/"]);
discographyCredits.get("momoclo").set("BIRTH Ø BIRTH", [["前田たかひろ","NARASAKI","NARASAKI・ゆよゆっぺ"],"https://www.uta-net.com/song/170953/"]);
discographyCredits.get("momoclo").set("『Z』の誓い", [["森雪之丞","NARASAKI","NARASAKI・ゆよゆっぺ"],"https://www.uta-net.com/song/184323/"]);
discographyCredits.get("dish").set("SING-A-LONG (feat. Aina The End)", [["松隈ケンタ・JxSxK","松隈ケンタ","SCRAMBLES"],"https://www.uta-net.com/song/263280/"]);
discographyCredits.get("momoclo").set("秋桜", [["さだまさし","さだまさし",""],"https://www.uta-net.com/song/1937/"]);
discographyCredits.get("momoclo").set("襟裳岬", [["岡本おさみ","吉田拓郎",""],"https://www.uta-net.com/song/884/"]);
discographyCredits.get("momoclo").set("少女人形", [["浅野裕子","南こうせつ",""],"https://www.uta-net.com/song/5871/"]);
discographyCredits.get("momoclo").set("なごり雪 (w.南こうせつ)", [["伊勢正三","伊勢正三",""],"https://www.uta-net.com/song/3382/"]);
discographyCredits.get("momoclo").set("神田川 (w.南こうせつ)", [["喜多條忠","南こうせつ",""],"https://www.uta-net.com/song/1427/"]);
discographyCredits.get("momoclo").set("あの素晴らしい愛をもう一度 (w.南こうせつ)", [["北山修","加藤和彦",""],"https://www.uta-net.com/song/42579/"]);
discographyCredits.get("momoclo").set("・・・愛ですか?", [["ENA☆","虹音",""],"https://www.uta-net.com/song/171508/"]);
discographyCredits.get("momoclo").set("もりフだョ！全員集合", [["前山田健一","前山田健一",""],"https://utaten.com/lyric/jb71209033/"]);
discographyCredits.get("ebichu").set("真夜中のドア～stay with me", [["三浦徳子","林哲司",""],"https://www.uta-net.com/song/6321/"]);
discographyCredits.get("ebichu").set("ダンデライオン～遅咲きのタンポポ", [["松任谷由実","松任谷由実",""],"https://www.uta-net.com/song/88014/"]);
discographyCredits.get("ebichu").set("情熱", [["UA","朝本浩文",""],"https://www.uta-net.com/song/9360/"]);
discographyCredits.get("ebichu").set("愛の才能", [["川本真琴","岡村靖幸",""],"https://www.uta-net.com/song/9258/"]);
discographyCredits.get("ebichu").set("ペコペコリーヌ", [["YUI","U-re:x","U-re:x"],"https://www.youtube.com/watch?v=dDIDCm0RuqA"]);
discographyCredits.get("ebichu").set("光年の愛", [["Shinquo Ogura","Shinquo Ogura","Arata Umehara"],"https://www.youtube.com/watch?v=v_xjuJ3Tpqk"]);
discographyCredits.get("ebichu").set("そろそろくるぞ", [["前山田健一","前山田健一","前山田健一"],"https://www.youtube.com/watch?v=0taFQeh-Fl4"]);
discographyCredits.get("ebichu").set("トーキョーズ・ウェイ!-TV Size-", [["細井涼介・林武蔵","細井涼介・林武蔵",""],"https://www.uta-net.com/song/348671/"]);
discographyCredits.get("three-b-junior").set("勇気のシルエット", [["古川貴浩","古川貴浩","古川貴浩"],"https://www.furukawa-takahiro.website/works/"]);
discographyCredits.get("rock-a-japonica").set("Dreaming Road", [["古川貴浩","古川貴浩","古川貴浩"],"https://www.furukawa-takahiro.website/works/"]);
discographyCredits.get("bullettrain").set("Fantasy Love Train 〜君の元までつながるRail〜", [["浅利進吾","浅利進吾",""],"https://www.youtube.com/watch?v=BZ1j5fE_m70"]);
discographyCredits.get("bullettrain").set("Fantasy Love Train 〜君の元までつながるRail〜 (新世界 Live ver.)", [["浅利進吾","浅利進吾","h-wonder"],"https://www.youtube.com/watch?v=BZ1j5fE_m70"]);
discographyCredits.get("tokisen").set("すきってむずかしい", [["YUUKI SANO","YUUKI SANO","花村智志"],"https://kmn.tokyo/works/chotokisen-sukitte-muzukashii/"]);
discographyCredits.get("tokisen").set("ときめき♡宣伝部 自己紹介のうた", [["浅利進吾","浅利進吾",""],"https://tokiken.com/songs/ときめき宣伝部%20自己紹介のうた"]);
discographyCredits.get("tokisen").set("私の道", [["金沢知樹","大塚郁",""],"https://tokiken.com/songs/私の道"]);
discographyCredits.get("tokisen").set("ツヨクなる", [["浅利進吾、YOKOOK","浅利進吾",""],"https://tokiken.com/songs/ツヨクなる"]);
discographyCredits.get("tokisen").set("宇宙イチバン!!", [["小田切マーク洋平","小田切マーク洋平","小田切マーク洋平"],"https://www.tokisen-shibu.com/songs/uchuu-ichiban"]);
discographyCredits.get("tokisen").set("最上級にかわいいの!(feat. コレサワ)", [["Koresawa","Koresawa",""],"https://www.uta-net.com/song/349447/"]);
discographyCredits.get("tokisen").set("最上級にかわいいの! (feat. コレサワ)", [["Koresawa","Koresawa",""],"https://www.uta-net.com/song/349447/"]);
discographyCredits.get("prizmax").get("Never").push("https://utaten.com/lyric/ya17032926/");

discographyCredits.get("ebichu").set("ebiture(FAMIEN'18 DAY ver.)(Live)", [["前山田健一","前山田健一","前山田健一"],"https://www.youtube.com/watch?v=52pxtVvOLoM"]);

// Recording-specific sources 35
discographyCredits.get("ebichu").set("宇宙戦争宣戦布告", [["Naoki Kubo", "Naoki Kubo", "Hideyuki DAICHI Suzuki"], "https://www.youtube.com/watch?v=K0vW6mjhaDc"]);
discographyCredits.get("ebichu").set("sky is the limit", [["Kazunori Fujimoto", "Kazunori Fujimoto、Takumi Hayama", "Alka-Line"], "https://www.youtube.com/watch?v=VFi0m_ifsOI"]);
discographyCredits.get("ebichu").set("アパレルダーV", [["Masanori Ouchi", "Masanori Ouchi", "Masanori Ouchi"], "https://www.youtube.com/watch?v=Yd-urH4Ql6Q"]);
discographyCredits.get("ebichu").set("ぁぃぁぃといく日本全国鉄道の旅", [["Kenichi Maeyamada", "Kenichi Maeyamada", "Kenichi Maeyamada"], "https://www.youtube.com/watch?v=0UXsnP8tiWo"]);
discographyCredits.get("ebichu").set("ぁぃぁぃといく日本全国鉄道の旅/廣田あいか", [["Kenichi Maeyamada", "Kenichi Maeyamada", "Kenichi Maeyamada"], "https://www.youtube.com/watch?v=0UXsnP8tiWo"]);
discographyCredits.get("ebichu").set("できるかな？", [["Masanori Ouchi", "Masanori Ouchi", "Masanori Ouchi"], "https://www.youtube.com/watch?v=GHYlFyeMIrA"]);
discographyCredits.get("ebichu").set("Fantastic Baby Love", [["Akihiko Yamaguchi", "Akihiko Yamaguchi", "Akihiko Yamaguchi"], "https://www.youtube.com/watch?v=M6-2m6Oinno"]);
discographyCredits.get("ebichu").set("ぐらりぐら想い", [["Manaka Suzuki", "Manaka Suzuki、Hiroki Sagawa", "Hiroki Sagawa"], "https://www.youtube.com/watch?v=jbm042ijyUc"]);
discographyCredits.get("ebichu").set("for you", [["Masanori Oouchi", "Masanori Oouchi", "Masanori Oouchi"], "https://www.youtube.com/watch?v=F_25Oj6-2pY"]);
discographyCredits.get("ebichu").set("Kindness", [["Susumu Kawaguchi", "Susumu Kawaguchi", "Susumu Kawaguchi"], "https://www.youtube.com/watch?v=wmftr3LKc1o"]);
discographyCredits.get("ebichu").set("たそがれシアター", [["Takeshi Kitamura", "Takeshi Kitamura", "Takeshi Kitamura"], "https://www.youtube.com/watch?v=RxtLeK6ajeY"]);
discographyCredits.get("ebichu").set("老醜ブレイカー", [["Kai Shiono", "Kai Shiono", "Kai Shiono"], "https://www.youtube.com/watch?v=tfrtDLaGV0o"]);
discographyCredits.get("ebichu").set("いつかのメイドインジャピャ～ン", [["Singo Kubota", "Singo Kubota、Satoru Kurihara", "Singo Kubota、Satoru Kurihara"], "https://www.youtube.com/watch?v=0b9lTZQhL2s"]);
discographyCredits.get("ebichu").set("キミに39", [["Shingo Asari", "Shingo Asari", "Shingo Asari"], "https://www.youtube.com/watch?v=9ljoQQQbjew"]);
discographyCredits.get("ebichu").set("アタリメ", [["NA.ZU.NA", "NA.ZU.NA", "NA.ZU.NA"], "https://www.youtube.com/watch?v=CD8YyRNBcEU"]);
discographyCredits.get("ebichu").set("友情ラブレター", [["KOH", "KOH", "KOH"], "https://www.youtube.com/watch?v=0vEOp9Bp-bE"]);
discographyCredits.get("ebichu").set("これでいいのだ!", [["Orito", "Orito", "Akiyuki Tateyama"], "https://www.youtube.com/watch?v=_74EshWYGdI"]);
discographyCredits.get("ebichu").set("一生 一緒 いいっしょ？", [["Kenichi Maeyamada", "Kenichi Maeyamada", "Kenichi Maeyamada"], "https://www.youtube.com/watch?v=4ykWFhhOGOA"]);
discographyCredits.get("ebichu").set("アンタ", [["Kenichi Maeyamada", "Kenichi Maeyamada", "Kenichi Maeyamada"], "https://www.youtube.com/watch?v=aigew0Nv5PI"]);
discographyCredits.get("ebichu").set("神さまの言うとおり", [["Junko Tsuji", "Koji Ueda", "Yoshihiro Kusano"], "https://www.youtube.com/watch?v=F4WTb_X79kA"]);
discographyCredits.get("ebichu").set("またあえるかな", [["Shintaro Kikuchi", "Shintaro Kikuchi", "Shintaro Kikuchi"], "https://www.youtube.com/watch?v=-Q8FrVB1uc0"]);
discographyCredits.get("ebichu").set("埋めてあげたい(Interlude)", [["Ryoichi Tsuchiya", "Ryoichi Tsuchiya", "Ryoichi Tsuchiya"], "https://www.youtube.com/watch?v=Ivb-Geud1XM"]);
discographyCredits.get("ebichu").set("あな秋いんざ夕景(Interlude)", [["Hirohisa Maruyama", "Hirohisa Maruyama", "Hirohisa Maruyama"], "https://www.youtube.com/watch?v=7VzgKwToZWc"]);
discographyCredits.get("ebichu").set("吟遊詩人", [["Koharu", "Koharu", "Koharu"], "https://www.youtube.com/watch?v=x4hW2xWAaZs"]);
discographyCredits.get("ebichu").set("私立恵比寿中学の日常(Prologue)：二乗の事情", [["Kotobuki Shiriagari", "", ""], "https://www.youtube.com/watch?v=M9YxpAy5xQI"]);
discographyCredits.get("ebichu").set("私立恵比寿中学の日常(Prologue):二乗の事情", [["Kotobuki Shiriagari", "", ""], "https://www.youtube.com/watch?v=M9YxpAy5xQI"]);
discographyCredits.get("ebichu").set("蛍の光(Demo)", [["Sekaikan Ozaki", "Sekaikan Ozaki", "Sekaikan Ozaki"], "https://www.youtube.com/watch?v=cgZcxGtMV38"]);
discographyCredits.get("bullettrain").set("Re-Booster", [["zin、Toru Ishikawa", "zin、Toru Ishikawa", "zin、Catherine"], "https://www.youtube.com/watch?v=8tZI-Ict6N8"]);
discographyCredits.get("bullettrain").set("Re-ライオンライフ", [["mampuku、inn、Tomoyuki Murayama、NoQ", "mampuku、inn、Tomoyuki Murayama、Mitsunori Ikeda", "Mitsunori Ikeda"], "https://www.youtube.com/watch?v=aTc9unsXERM"]);
discographyCredits.get("bullettrain").set("Re-Superstar", [["Nobuyoshi Suzuki、Toru Ishikawa", "Nobuyoshi Suzuki、Toru Ishikawa", "Nobuyoshi Suzuki、Catherine、MADLEMON"], "https://www.youtube.com/watch?v=Oo0IBRHpJtU"]);
discographyCredits.get("super-dragon").set("So Woo", [["KAIKI、ES-PLANT、Chevy Legato、Jean、Tomoya", "Chevy Legato、Taku Goto、ES-PLANT", "ES-PLANT、Taku Goto"], "https://www.youtube.com/watch?v=N5GKo8dl6xQ"]);
discographyCredits.get("bullettrain").set("Booster", [["zin", "zin", ""], "https://ftp.uta-net.com/song/258718/"]);
discographyCredits.get("dish").set("Pa Pa Pa パンティー!", [["Takeshi Isozaki", "Takeshi Isozaki", "Takeshi Isozaki"], "https://www.youtube.com/watch?v=W6Ux1Bxuiks"]);
discographyCredits.get("dish").set("HipPopCorn", [["Naoto Okabe", "Naoto Okabe", "Naoto Okabe"], "https://www.youtube.com/watch?v=GccAYnf1JFg"]);
discographyCredits.get("dish").set("かっとび!バリバリーゼント", [["Takeshi Isozaki", "Takeshi Isozaki", "Takeshi Isozaki"], "https://www.youtube.com/watch?v=4OF9T5bkWQg"]);
discographyCredits.get("dish").set("こんな僕に舞い降りた魔法", [["JackPotBeats", "JackPotBeats", "JackPotBeats"], "https://www.youtube.com/watch?v=oaw3I73ntgM"]);
discographyCredits.get("dish").set("俺のアモール", [["Shingo Asari", "Shingo Asari", "Shingo Asari"], "https://www.youtube.com/watch?v=GDSLD78EoJQ"]);
discographyCredits.get("bullettrain").set("『Rail is Beautiful』 ステーションメドレー", [["NAOTO OKABE、Miki Watanabe、MEG.ME、SHIBU、Tomoki Tamatani", "NAOTO OKABE、Miki Watanabe、MEG.ME、SHIBU、Masaki Tomiyama、Kazunari Okada、Tomoki Tamatani", "NAOTO OKABE、Miki Watanabe、Sato Yasumasa、YO KEIGO、SHIBU、Masaki Tomiyama"], "https://www.youtube.com/watch?v=JULf5PVBYU0"]);
discographyCredits.get("bullettrain").set("Hero (Re-ver.)", [["Kazuto Narumi", "JukeBoxFriday", "JukeBoxFriday"], "https://www.youtube.com/watch?v=2fxQjKnARY4"]);
discographyCredits.get("bullettrain").set("The End For Beginning (Re-ver.)", [["Koichi Yoshino、Romance Club", "zopp、Alan de boo、Yosen Ishikawa", "Romance Club"], "https://www.youtube.com/watch?v=uWjVYxYs1VE"]);
discographyCredits.get("bullettrain").set("JOKER FACE × POKER FACE (Mashup)", [["RIKE、ERECA", "SILLY TEMBA、RIKE、pw.a、ERECA", "SILLY TEMBA、pw.a、Catherine"], "https://www.youtube.com/watch?v=dRajCI51Pcw"]);
discographyCredits.get("bullettrain").set("BREAK OFF (Re-ver.)", [["Dr. Lingo", "Rock Space", "Yoichiro Yasuoka"], "https://www.youtube.com/watch?v=zvqljSJku5I"]);
discographyCredits.get("bullettrain").set("ESCORT Special Performance メドレー", [["Tomoki Tamatani、Pieru、chloe、Romance Club、SHIBU", "WON AGAIN、Tomoki Tamatani、Pieru、Romance Club、SHIBU", ""], "https://www.youtube.com/watch?v=gLn6jl70xTw"]);
discographyCredits.get("bullettrain").set("ESCORT Special せぶいれ メドレー", [["Swanky haru、Matsuzaki Yasuyuki、issei、Jua", "Hyd Lunch、Richard Alan、issei", ""], "https://www.youtube.com/watch?v=wSj2yswl9So"]);
discographyCredits.get("bullettrain").set("STYLE (Re-ver.)", [["NAOTO OKABE", "NAOTO OKABE、TETSURO NATSUME", "TETSURO NATSUME"], "https://www.youtube.com/watch?v=t7QrLQy5fpg"]);
discographyCredits.get("bullettrain").set("ESCORT Special Parade メドレー", [["Honda Koushiro、OiCHAN、Miki Watanabe、Kanata Okajima、Carlos K", "Honda Koushiro、OiCHAN、Miki Watanabe、Carlos K、Kanata Okajima、Naoki Itai", ""], "https://www.youtube.com/watch?v=-aOGvNjfMaQ"]);
discographyCredits.get("bullettrain").set("EVE Special Performance メドレー", [["Hyoudou Chisaki、Kenji Kabashima、Toru Ishikawa、NAOTO OKABE、SHIKATA", "Tomoyuki Tajiri、Naoyuki Honzawa、BAGUZERO、Kenji Kabashima、NAOTO OKABE、TETSURO NATSUME、SHIKATA、KAY", ""], "https://www.youtube.com/watch?v=I4RZOSMlb_w"]);
discographyCredits.get("bullettrain").set("DJ Dominator (Re-ver.)", [["halyosy", "SiZK、Stephen McNair", "SiZK"], "https://www.youtube.com/watch?v=nTMrQSzYdQU"]);
discographyCredits.get("bullettrain").set("SAY NO (Re-ver.)", [["Higedriver", "Higedriver", "Corin."], "https://www.youtube.com/watch?v=9riFWf5YTA0"]);
discographyCredits.get("bullettrain").set("超越マイウェイ", [["Kimura Atsushi、zopp、Fujita Takuya", "zopp、Fujita Takuya、Kimura Atsushi", "Fujita Takuya"], "https://www.youtube.com/watch?v=jTnICI2g55E"]);
discographyCredits.get("bullettrain").set("SAIKOU KOUSHIN", [["Chotokkyu", "JukeBoxFriday", "corin."], "https://www.youtube.com/watch?v=M16g7B2pNH4"]);
discographyCredits.get("bullettrain").set("SAY NO", [["Higedriver", "Higedriver", "corin"], "https://www.youtube.com/watch?v=hjA6Yz0nMV0"]);
discographyCredits.get("team-shachi").set("Orcinus orca", [["なし（インスト）", "Hidenori Hikage", ""], "https://www.youtube.com/watch?v=Xo8w0stdZnA"]);
discographyCredits.get("milk").set("風が吹く", [["yui", "yui", "Murayama Jun"], "https://www.youtube.com/watch?v=Gu_jmTG3QRw"]);
discographyCredits.get("milk").set("Theme of Juvenilizm-青春主義-", [["", "Nara Yuki", "Nara Yuki"], "https://www.youtube.com/watch?v=ul--wp8j9jY"]);
discographyCredits.get("milk").set("Searchlight-僕らが僕らになる方法-", [["", "Nara Yuki", "Nara Yuki"], "https://www.youtube.com/watch?v=HCBjUQHbA3Q"]);
discographyCredits.get("milk").set("Ordinary-最高の退屈-", [["", "Nara Yuki", "Nara Yuki"], "https://www.youtube.com/watch?v=4K2F9fzMmtM"]);
discographyCredits.get("milk").set("Lost and found-am 0:00-", [["", "Nara Yuki", "Nara Yuki"], "https://www.youtube.com/watch?v=9r3jmoyWiLU"]);
discographyCredits.get("bullettrain").set("SAY NO (新世界 Live ver.)", [["Higedriver", "Higedriver", "Corin."], "https://www.youtube.com/watch?v=srvHzL4YGzw"]);
discographyCredits.get("bullettrain").set("新世界 DANCE TRACK (新世界 Live ver.)", [["", "MADLEMON", "MADLEMON"], "https://www.youtube.com/watch?v=aAzb801IcEQ"]);
discographyCredits.get("bullettrain").set("Introduction -THE EXPRESS to B9-", [["", "Masayuki Nakano", "Masayuki Nakano"], "https://www.youtube.com/watch?v=2J6X96lmgD4"]);
discographyCredits.get("bullettrain").set("Introduction - THE EXPRESS to B9 -", [["", "Masayuki Nakano", "Masayuki Nakano"], "https://www.youtube.com/watch?v=2J6X96lmgD4"]);
discographyCredits.get("bullettrain").set("SAY NO (S.B.N Live ver.)", [["Higedriver", "Higedriver", "Higedriver"], "https://www.youtube.com/watch?v=UgHPXuOBvMA"]);
discographyCredits.get("bullettrain").set("STYLE (S.B.N Live ver.)", [["Okabe Naoto", "Okabe Naoto、Natsume Tetsuro", "ES-PLANT"], "https://www.youtube.com/watch?v=joDkroymyDQ"]);
discographyCredits.get("bullettrain").set("P.S.C Rave Track (Live)", [["", "DJ SHU、Tamaki Chihiro、Nameless A.K.A NL", "DJ SHU、Tamaki Chihiro、Nameless A.K.A NL"], "https://www.youtube.com/watch?v=ebK-n4cjScc"]);
discographyCredits.get("bullettrain").set("DJ Dominator (P.S.C Live ver.)", [["halyosy", "Stephen McNair、SiZK", "SiZK"], "https://www.youtube.com/watch?v=MKo8T770hNw"]);
discographyCredits.get("bullettrain").set("X'mas MED Overture (P.S.C Live ver.)", [["", "Minami Toshikazu", "Minami Toshikazu"], "https://www.youtube.com/watch?v=SwUbB_O1BNI"]);
discographyCredits.get("bullettrain").set("SANTA CLAUS IS COMIN' TO TOWN (P.S.C Live ver.)", [["HAVEN GILLESPIE", "Fred Coots", "Minami Toshikazu"], "https://www.youtube.com/watch?v=O2vcYqruPAs"]);
discographyCredits.get("bullettrain").set("RUDOLPH THE RED NOSED REINDEER (P.S.C Live ver.)", [["Johnny Marks", "Johnny Marks", "Minami Toshikazu"], "https://www.youtube.com/watch?v=_czDfMYHp0Y"]);
discographyCredits.get("bullettrain").set("Happy Holiday (P.S.C Live ver.)", [["Irving Berlin", "Irving Berlin", "Minami Toshikazu"], "https://www.youtube.com/watch?v=pJaAFuzdRH0"]);
discographyCredits.get("bullettrain").set("超越マイウェイ (P.S.C Live ver.)", [["Kimura Atsushi、zopp、Fujita Takuya", "zopp、Fujita Takuya、Kimura Atsushi", "Fujita Takuya"], "https://www.youtube.com/watch?v=vJiNGv5NEac"]);
discographyCredits.get("bullettrain").set("BREAK OFF (GOLDEN EPOCH Live ver.) [Golden Epoch Live Ver.]", [["Dr. Lingo", "Rock Space", "Yasuoka Yoichiro"], "https://www.youtube.com/watch?v=ntfiriVN84Y"]);
discographyCredits.get("bullettrain").set("コーシエンノイ (GOLDEN EPOCH Live ver.) [Golden Epoch Live Ver.]", [["Chevy Legato、Dr. Swing、Sweep", "Sweep、Chevy Legato、Dr. Swing", "Chevy Legato、Dr. Swing"], "https://www.youtube.com/watch?v=Effl8oxhPfg"]);
discographyCredits.get("bullettrain").set("SAIKOU KOUSHIN (GOLDEN EPOCH Live ver.) [Golden Epoch Live Ver.]", [["Chotokkyu", "JukeBoxFriday", "corin."], "https://www.youtube.com/watch?v=OmL7Ypim3Ig"]);
discographyCredits.get("bullettrain").set("SAY NO (GOLDEN EPOCH Live ver.) [Golden Epoch Live Ver.]", [["Hige Driver", "Hige Driver", "corin."], "https://www.youtube.com/watch?v=kQg3p1Qk5vE"]);
discographyCredits.get("bullettrain").set("SAY NO (Live ver.)", [["Higedriver", "Higedriver", "corin."], "https://www.youtube.com/watch?v=WaCcgu9VEmw"]);
discographyCredits.get("bullettrain").set("DJ Dominator (S.B.F Live Edit)", [["halyosy", "Stephen McNair、SiZK", "SiZK"], "https://www.youtube.com/watch?v=oyHDdlJHTUM"]);
discographyCredits.get("bullettrain").set("S.B.F Rave Track (Live ver.)", [["", "Toriumi Takeshi", "Toriumi Takeshi"], "https://www.youtube.com/watch?v=oAz9VkrydSQ"]);
discographyCredits.get("bullettrain").set("BREAK OFF (Live ver.)", [["Dr. Lingo", "Rock Space", "Yasuoka Youichiro"], "https://www.youtube.com/watch?v=1V8OzTBq3Kc"]);
discographyCredits.get("team-shachi").set("CABRIOLET", [["mitsuyuki miyake", "mitsuyuki miyake/W.Monster", "W.Monster"], "https://www.youtube.com/watch?v=2yWxQvMOmFQ"]);
discographyCredits.get("icex").set("FRESH!!", [["", "MADLEMON", ""], "https://www.youtube.com/watch?v=gsLjDLThtek"]);
discographyCredits.get("tohoku").set("微妙", [["Wisteria", "MAGICAL HIMORI", "MAGICAL HIMORI"], "https://www.youtube.com/watch?v=ihdpYR2W6t0"]);
discographyCredits.get("ebichu").set("なかよしになろ なにしよかな", [["児玉雨子", "Hoshibe Sho", "Hoshibe Sho"], "https://www.youtube.com/watch?v=mujrcW_Ke3M"]);
discographyCredits.get("ebichu").set("まだX2売れたいエモーション!", [["Satsuki Ga Tenkomori", "Satsuki Ga Tenkomori", "Satsuki Ga Tenkomori、四市田雲豹"], "https://www.youtube.com/watch?v=vVEng2jROAQ"]);
discographyCredits.get("ebichu").set("きっとインフィニティー! (私立恵比寿中学「新春大学芸会2026 -SEIJIN CHUGAKUSEI GT-Live Version」)", [["土屋亮一", "mampuku", "mampuku"], "https://www.youtube.com/watch?v=aD6Ox3uJKw4"]);
discographyCredits.get("ebichu").set("SEIJIN CHUGAKUSEI GT メドレー (私立恵比寿中学「新春大学芸会2026 -SEIJIN CHUGAKUSEI GT-Live Version」)", [["井上 ジョー、井手コウジ、Kumiko Takahashi、後藤 まりこ、真戸原直人、Penguins、TAKUYA、磯崎 健史、小木岳司、R!N", "井上 ジョー、井手コウジ、Penguins、TAKUYA、磯崎 健史、AxSxE、IMAKISASA、Masanori Takumi、小木岳司、R!N", "井上 ジョー、井手コウジ、TAKUYA、磯崎 健史、Masanori Takumi、小木岳司、Keisuke Iizuka、野村陽一郎"], "https://www.youtube.com/watch?v=BEpMLTlW9AI"]);
discographyCredits.get("ebichu").set("LIFE (feat. bird) [ちゅうおん2021 Live ver.]", [["bird", "MONDO GROSSO", "Shinichi Osawa"], "https://www.youtube.com/watch?v=fZ1eO8omrkw"]);
discographyCredits.get("ebichu").set("蛍の光 (ちゅうおん2021 Live ver.)", [["尾崎世界観", "尾崎世界観", "Sin Hashimoto"], "https://www.youtube.com/watch?v=lbYACJl3o_w"]);
discographyCredits.get("ebichu").set("Life from the sun (ちゅうおん2022 Live ver.)", [["平田 志穂子", "Masanori Morita", ""], "https://www.youtube.com/watch?v=2D0kvvhhKr0"]);
discographyCredits.get("ebichu").set("It’s just love (ちゅうおん2022 Live ver.)", [["MISIA", "MISIA、Satoshi Shimano", ""], "https://www.youtube.com/watch?v=xW0CjCt25ho"]);
discographyCredits.get("ebichu").set("今夜はブギーバック (ちゅうおん2022 Live ver.)", [["K.Ozawa、M.Koshima、S.Matsumoto、Y.Matsumoto", "K.Ozawa、M.Koshima、S.Matsumoto、Y.Matsumoto", ""], "https://www.youtube.com/watch?v=iLYMajrhyck"]);
discographyCredits.get("ebichu").set("蛍の光 (ちゅうおん2022 Live ver.)", [["尾崎世界観", "尾崎世界観", "Sin Hashimoto"], "https://www.youtube.com/watch?v=UYG8Pr9jQgY"]);
discographyCredits.get("ebichu").set("蛍の光(Demo) [ちゅうおん2018 Live ver.]", [["Sekaikan Ozaki", "Sekaikan Ozaki", "Sekaikan Ozaki"], "https://www.youtube.com/watch?v=Z_I_Od_Wpcc"]);
discographyCredits.get("super-dragon").set("CHAPTER1 – X DAY", [["", "Miyauchi Shinji", "Miyauchi Shinji"], "https://www.youtube.com/watch?v=Vh57vMVgu9M"]);
discographyCredits.get("super-dragon").set("CHAPTER1 - X DAY", [["", "Miyauchi Shinji", "Miyauchi Shinji"], "https://www.youtube.com/watch?v=Vh57vMVgu9M"]);
discographyCredits.get("super-dragon").set("CHAPTER2 – X point", [["", "Miyauchi Shinji", "Miyauchi Shinji"], "https://www.youtube.com/watch?v=LuTuZzCMOro"]);
discographyCredits.get("super-dragon").set("CHAPTER2 - X point", [["", "Miyauchi Shinji", "Miyauchi Shinji"], "https://www.youtube.com/watch?v=LuTuZzCMOro"]);
discographyCredits.get("super-dragon").set("CHAPTER3 – you X me", [["", "Miyauchi Shinji", "Miyauchi Shinji"], "https://www.youtube.com/watch?v=hP6sgKxsHAM"]);
discographyCredits.get("super-dragon").set("CHAPTER3 - you X me", [["", "Miyauchi Shinji", "Miyauchi Shinji"], "https://www.youtube.com/watch?v=hP6sgKxsHAM"]);
discographyCredits.get("super-dragon").set("CHAPTER4 – SUPER X", [["", "Miyauchi Shinji", "Miyauchi Shinji"], "https://www.youtube.com/watch?v=V7BkTjdTei0"]);
discographyCredits.get("super-dragon").set("CHAPTER4 - SUPER X", [["", "Miyauchi Shinji", "Miyauchi Shinji"], "https://www.youtube.com/watch?v=V7BkTjdTei0"]);
discographyCredits.get("super-dragon").set("WILD BEAT", [["", "Yocke", "Yocke"], "https://www.youtube.com/watch?v=FnEDFsfOkm4"]);
discographyCredits.get("icex").set("Retro Toy Pop", [["", "MADLEMON", ""], "https://www.youtube.com/watch?v=NRTKxI8VBwg"]);
discographyCredits.get("tohoku").set("オランジェット", [["Shingo Asari", "Shingo Asari", "Shingo Asari"], "https://www.youtube.com/watch?v=05G0rsiIlmw"]);
discographyCredits.get("tohoku").set("アイドルは正義♡", [["Takeshi Isozaki", "Takeshi Isozaki", "Takeshi Isozaki"], "https://www.youtube.com/watch?v=QeKd_o6iHYQ"]);
discographyCredits.get("momoclo").set("SAMURAI SON", [["Paul Stanley", "Paul Stanley、Greg Collins", ""], "https://www.youtube.com/watch?v=gwBc3rsyuE4"]);
discographyCredits.get("milk").set("More", [["YU-G", "SHIBU、YU-G", "SHIBU"], "https://www.youtube.com/watch?v=wtTmsszJZ_o"]);
discographyCredits.get("milk").set("Charge", [["YU-G", "Yiming、YU-G", "Yiming"], "https://www.youtube.com/watch?v=AvNXI-C8Mj4"]);
discographyCredits.get("milk").set("Don’t look back", [["Satoshi Ikezawa", "Satoshi Ikezawa", "Satoshi Ikezawa"], "https://www.youtube.com/watch?v=OF6lpaXI9ZU"]);
discographyCredits.get("milk").set("Bye Bye", [["SHIBU", "SHIBU", "SHIBU"], "https://www.youtube.com/watch?v=OCUMdILU5Ps"]);
discographyCredits.get("one-n-only").set("夏へダイビング / SBC", [["HISASHI KONDO、Diego Shin", "HISASHI KONDO", "THE-ID KAZUYA"], "https://www.youtube.com/watch?v=AFrYiU685b0"]);
discographyCredits.get("one-n-only").set("夏へダイビング", [["HISASHI KONDO、Diego Shin", "HISASHI KONDO", "THE-ID KAZUYA"], "https://www.youtube.com/watch?v=AFrYiU685b0"]);
discographyCredits.get("bullettrain").set("<DDD 10th Anniversary Super Special Medley> (DDD Live ver.)", [["SHIBU、KATSUYA KAWAZOE、TAKAFUMI FUJINO、MAYUKO MARUYAMA、MEG.ME、SHIN FURUYA、Tetsuya Komuro、Maeyamada Kenichi、jam、SHINYA TADA、Romance Club、Ryuj Sakai、A-dream、Dr. Swing、Chevy Legato、Sweep、Mizuno Yoshiki、GROUND-LINE、gb、Sonoda Kentaro", "SHIBU、KATSUYA KAWAZOE、TAKAFUMI FUJINO、MAYUKO MARUYAMA、MEG.ME、Harry Karkland、Tetsuya Komuro、Maeyamada Kenichi、Yamazaki Yo、Takuya Watanabe、SHINYA TADA、Romance Club、DogP、KOUGA、A-dream、Dr. Swing、Chevy Legato、Sweep、Mizuno Yoshiki、GROUND-LINE、Sonoda Kentaro", "SHIBU、KATSUYA KAWAZOE、AKIYUKI TATEYAMA、MAYUKO MARUYAMA、YO KEIGO、MEG.ME、Nick Richards、Tetsuya Komuro、Jockie \"MASTA BASS\"Suama、Yamazaki Yo、Takuya Watanabe、Romance Club、DogP、HIROFUMI SASAKI、A-dream、Dr. Swing、Suzuki Daichi Hideyuki、GROUND-LINE、Sonoda Kentaro"], "https://www.youtube.com/watch?v=mJaSFJc7I0k"]);
discographyCredits.get("bullettrain").set("超フェス2020 Special Medley (超フェス 2020 Live ver.)", [["Asari Shingo、Maeyamada Kenichi、Yuichi Harada、Romance Club、KOUGA", "Asari Shingo、Yuichi Harada、KOUGA、Romance Club、Maeyamada Kenichi", "KOUGA、Romance Club、Jockie MASTA BASS Suama、H wonder、Yuichi Harada"], "https://www.youtube.com/watch?v=HUuyPmuJfxk"]);
discographyCredits.get("bullettrain").set("超フェス 2020 Special Medley (超フェス 2020 Live ver.)", [["Asari Shingo、Maeyamada Kenichi、Yuichi Harada、Romance Club、KOUGA", "Asari Shingo、Yuichi Harada、KOUGA、Romance Club、Maeyamada Kenichi", "KOUGA、Romance Club、Jockie MASTA BASS Suama、H wonder、Yuichi Harada"], "https://www.youtube.com/watch?v=HUuyPmuJfxk"]);
discographyCredits.get("sakurashimeji").set("ぎふと", [["Shimazaki Takamitsu", "Minami Naohiro", "Shimazaki Takamitsu"], "https://www.youtube.com/watch?v=8_trROzzR8g"]);
discographyCredits.get("momoclo").set("Pledge of “Z”", [["EMI K. Lynn（英語詞）", "NARASAKI", ""], "https://lotusong.com/emi-k/"]);
discographyCredits.get("momoclo").set("More & More feat. ももいろクローバーZ", [["サイプレス上野", "ALI-KICK", ""], "https://www.uta-net.com/song/282822/"]);
discographyCredits.get("momoclo").set("ヘンな期待しちゃ駄目だよ…?", [["清竜人", "清竜人", ""], "https://www.uta-net.com/song/242676/"]);
discographyCredits.get("momoclo").set("ヘンな期待しちゃ駄目だよ...？♡／佐々木彩夏 with ももメイツ", [["清竜人", "清竜人", ""], "https://www.uta-net.com/song/242676/"]);
discographyCredits.get("team-shachi").set("かいじん", [["kazuei", "川口進、兼松衆", "Fred Stenson"], "https://utaten.com/lyric/hw23052317/"]);
discographyCredits.get("team-shachi").set("きっと神回クライマックス♡", [["山本玲史", "山本玲史", "山本玲史"], "https://www.uta-net.com/song/381114/"]);
discographyCredits.get("team-shachi").set("秘密のセレナーデ", [["KOSEN", "KOSEN", ""], "https://www.uta-net.com/song/224849/"]);
discographyCredits.get("team-shachi").set("I’s PRIDE", [["kazuei", "Benny Jansson、Kevin Borg", "Benny Jansson"], "https://www.uta-net.com/song/332782/"]);
discographyCredits.get("team-shachi").set("I's PRIDE", [["kazuei", "Benny Jansson、Kevin Borg", "Benny Jansson"], "https://www.uta-net.com/song/332782/"]);
discographyCredits.get("team-shachi").set("超・ワルプルギス", [["永澤和真(agehasprings)", "永澤和真(agehasprings)", "永澤和真(agehasprings)"], "https://www.uta-net.com/song/333250/"]);
discographyCredits.get("team-shachi").set("逆に絶好調 (feat. TEAM SHACHI)", [["mitsuyuki miyake", "本間昭光、AMI、FishMan", ""], "https://linkco.re/G4uq30CX/songs/2602422/lyrics?lang=ja"]);
discographyCredits.get("tokisen").set("どきでび", [["Medansy(TRIFRONTIER)", "Medansy(TRIFRONTIER)", ""], "https://www.joysound.com/web/search/song/1256495"]);
discographyCredits.get("batten-girls").set("ふぁんtasy", [["", "久下真音", ""], "https://battengirls.com/musics/13609"]);
discographyCredits.get("amefurasshi").set("バカップルになりたい!", [["桑原永江", "松浦雄太", "松浦雄太"], "https://wanibooks-newscrunch.com/article/56265?page=3"]);
discographyCredits.get("milk").set("君とスクロール", [["sumeshiii a.k.a.バーチャルお寿司", "sumeshiii a.k.a.バーチャルお寿司", ""], "https://www.youtube.com/watch?v=ePRl0hFn81U"]);
discographyCredits.get("sakurashimeji").set("恋のスタートボタン (feat. さくらしめじ)", [["ひらめ", "ひらめ", ""], "https://www.uta-net.com/song/297835/"]);
discographyCredits.get("one-n-only").set("恋はタイミング", [["TANTARAS", "TANTARAS", ""], "https://ameblo.jp/onenonly-blog/entry-12805684770.html"]);
discographyCredits.get("one-n-only").set("恋はタイミング / EBiSSH", [["TANTARAS", "TANTARAS", ""], "https://ameblo.jp/onenonly-blog/entry-12805684770.html"]);
discographyCredits.get("icex").set("Crazy Drive (IV-y)", [["Xuon", "MADLEMON", "MADLEMON"], "https://www.youtube.com/watch?v=NC1dJtTVKpE"]);
discographyCredits.get("bullettrain").set("같이 가자", [["Romance Club、D&H", "Shaun Kim、BXN", "Shaun Kim、BXN"], "https://www.youtube.com/watch?v=0p6db9hTm3o"]);
discographyCredits.get("bullettrain").set("荣光", [["TON604", "TON604", ""], "https://inspiremusic-web.com/works/index.html"]);
discographyCredits.get("momoclo").set("Z伝説 ～ファンファーレは止まらない～", [["前山田健一","前山田健一","tatsuo"],"https://www.billboard-japan.com/d_news/detail/63073/2"]);
discographyCredits.get("ebichu").set("売れたいエモーション!", [["さつき が てんこもり","さつき が てんこもり",""],"https://www.billboard-japan.com/d_news/detail/118066/2"]);
discographyCredits.get("genjibu").set("原因は君にもある。", [["久下真音","久下真音","久下真音"],"https://www.youtube.com/watch?v=8Az4SQczg8s"]);
