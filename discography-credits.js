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

// Additional song credits by artist and title. Keep recording-specific credits above.
if (!discographyCredits.has("momoclo")) discographyCredits.set("momoclo", new Map());
for (const [title, credit] of [
  ["「stay gold」",[["zopp","藤田卓也","藤田卓也"],"https://www.uta-net.com/song/278161/"]],
  ["ニュームーンに恋して",[["ティカ・α","ティカ・α","やくしまるえつこ・山口元輝"],"https://www.uta-net.com/song/210412/"]],
  ["泣いちゃいそう冬",[["広瀬香美","広瀬香美","ak.homma"],"https://www.uta-net.com/song/157856/"]],
  ["鋼の意志",[["高見沢俊彦","高見沢俊彦","高見沢俊彦"],"https://www.uta-net.com/song/157855/"]],
  ["走れ!",[["INFLAVA","Koji Oba・michitomo","michitomo"],"https://www.uta-net.com/song/94392/"]],
  ["走れ! -Zver.-",[["NOBE・モリモトコージ","KOJI oba・michitomo","michitomo"],"https://www.uta-net.com/song/181195/"]],
  ["走れ！-Z ver.-",[["NOBE・モリモトコージ","KOJI oba・michitomo","michitomo"],"https://www.uta-net.com/song/181195/"]],
  ["DNA狂詩曲",[["前田たかひろ","大隅知宇","横山克"],"https://www.uta-net.com/song/126639/"]],
  ["My Dear Fellow",[["前田たかひろ","しほり","橋本由香利"],"https://www.uta-net.com/song/163586/"]],
  ["勝手に君に",[["ももいろクローバーZ・NAGAE","大隅知宇","大隅知宇"],"https://www.uta-net.com/song/205310/"]],
  ["GET Z, GO!!!!",[["ももいろクローバーZ・田中将大・NAGAE","michitomo",""],"https://www.uta-net.com/song/298293/"]],
  ["GET Z, GO!!!! -ZZ ver.-",[["ももいろクローバーZ・田中将大・NAGAE","michitomo","michitomo"],"https://www.uta-net.com/song/298293/"]],
  ["何時だって挑戦者",[["只野菜摘","ツキダタダシ","R・O・N"],"https://www.uta-net.com/song/233659/"]],
  ["吼えろ",[["ファンキー加藤","ファンキー加藤・サトシ","田中隼人"],"https://www.uta-net.com/song/298292/"]],
  ["背番号",[["GReeeeN","GReeeeN","春日俊亮・高田翼"],"https://www.uta-net.com/song/298291/"]],
  ["きみゆき",[["MIZUE","すみだしんや","華原大輔"],"https://www.uta-net.com/song/171262/"]],
  ["サンタさん",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/122338/"]],
  ["「サンタさん -ZZ ver.-」",[["前山田健一","前山田健一","徳田光希"],"https://www.uta-net.com/song/278246/"]],
  ["サンタさん -ZZ ver.-",[["前山田健一","前山田健一","徳田光希"],"https://www.uta-net.com/song/278246/"]],
  ["白い風",[["多田慎也","多田慎也",""],"https://www.uta-net.com/song/123780/"]],
  ["僕等のセンチュリー",[["ROLLY・長谷川智樹","ROLLY・長谷川智樹","長谷川智樹"],"https://www.uta-net.com/song/140818/"]],
  ["空のカーテン",[["高橋久美子","横山克","横山克"],"https://www.uta-net.com/song/140817/"]],
  ["一粒の笑顔で…",[["小坂明子","小坂明子","小坂明子・渡部チェル"],"https://www.uta-net.com/song/182921/"]],
  ["一粒の笑顔で...",[["小坂明子","小坂明子","小坂明子・渡部チェル"],"https://www.uta-net.com/song/182921/"]],
  ["今宵、ライブの下で",[["只野菜摘","michitomo",""],"https://www.uta-net.com/song/199905/"]],
  ["真冬のサンサンサマータイム",[["前山田健一","前山田健一","長谷川智樹"],"https://www.uta-net.com/song/221447/"]],
  ["SECRET LOVE STORY",[["綾小路翔","綾小路翔・星グランマニエ","長谷川智樹"],"https://www.uta-net.com/song/221446/"]],
  ["Yum-Yum!",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/233662/"]],
  ["Survival of the Fittest -interlude-",[["サイプレス上野","invisible manners",""],"https://www.uta-net.com/song/233661/"]],
  ["BLAST!",[["invisible manners","invisible manners","invisible manners"],"https://www.uta-net.com/song/233660/"]],
  ["BLAST！",[["invisible manners","invisible manners","invisible manners"],"https://www.uta-net.com/song/233660/"]],
  ["境界のペンデュラム",[["藤林聖子","大隅知宇","大隅知宇"],"https://www.uta-net.com/song/233658/"]],
  ["孤独の中で鳴るBeatっ!",[["の子","の子",""],"https://www.uta-net.com/song/318654/"]],
  ["サラバ、愛しき悲しみたちよ",[["岩里祐穂","布袋寅泰","布袋寅泰"],"https://www.uta-net.com/song/138312/"]],
  ["WE ARE BORN",[["藤林聖子","tatsuo","tatsuo"],"https://www.uta-net.com/song/205314/"]],
  ["モノクロデッサン",[["CLIEVY(C&K)","CLIEVY(C&K)","小松一也"],"https://www.uta-net.com/song/205313/"]],
  ["モノクロデッサン -ZZ ver.-",[["CLIEVY(C&K)","CLIEVY(C&K)",""],"https://www.uta-net.com/song/302824/"]],
  ["青春賦",[["桑原永江","しほり","冨田恵一"],"https://www.uta-net.com/song/181196/"]],
  ["マホロバケーション",[["六ツ見純代","invisible manners","invisible manners"],"https://www.uta-net.com/song/205322/"]],
  ["行くぜっ！怪盗少女 -ZZ ver.-",[["前山田健一","前山田健一","invisible manners"],"https://www.uta-net.com/song/249459/"]],
  ["行くぜっ!怪盗少女",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/149426/"]],
  ["行くぜっ！怪盗少女-ZZ ver.-",[["前山田健一","前山田健一","invisible manners"],"https://www.uta-net.com/song/249459/"]],
  ["MOON PRIDE",[["Revo","Revo","Revo"],"https://www.uta-net.com/song/167554/"]],
  ["灰とダイヤモンド",[["只野菜摘","前山田健一","近藤研二"],"https://www.uta-net.com/song/170950/"]],
  ["ゴリラパンチ",[["ANCHANG","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/205312/"]],
  ["武陵桃源なかよし物語",[["前山田健一","前山田健一","橋本由香利"],"https://www.uta-net.com/song/205311/"]],
  ["サボテンとリボン",[["只野菜摘","神前暁","神前暁"],"https://www.uta-net.com/song/205309/"]],
  ["デモンストレーション",[["清竜人","清竜人","清竜人"],"https://www.uta-net.com/song/205308/"]],
  ["仏桑花",[["さだまさし","さだまさし","近藤研二"],"https://www.uta-net.com/song/205307/"]],
  ["泣いてもいいんだよ",[["中島みゆき","中島みゆき","瀬尾一三"],"https://www.uta-net.com/song/163588/"]],
  ["Guns N' Diamond",[["zopp・小林史知・岡村夏彦","zopp・小林史知・岡村夏彦",""],"https://www.uta-net.com/song/205306/"]],
  ["Guns N’ Diamond",[["zopp・小林史知・岡村夏彦","zopp・小林史知・岡村夏彦",""],"https://www.uta-net.com/song/205306/"]],
  ["バイバイでさようなら",[["只野菜摘","エンドウ.(GEEKS)","エンドウ."],"https://www.uta-net.com/song/205305/"]],
  ["HAPPY Re:BIRTHDAY",[["ティカ・α","ティカ・α","やくしまるえつこ・山口元輝"],"https://www.uta-net.com/song/205304/"]],
  ["個のA、始まりのZ -prologue-",[["只野菜摘","NARASAKI","NARASAKI"],"https://www.uta-net.com/song/205325/"]],
  ["桃源郷",[["森由里子","NARASAKI","NARASAKI"],"https://www.uta-net.com/song/205324/"]],
  ["白金の夜明け",[["前田たかひろ","横山克","横山克"],"https://www.uta-net.com/song/205323/"]],
  ["ROCK THE BOAT",[["岩里祐穂","Nicole Morier・Greg Kurstin","グレッグ・カースティン・Nicole Morier"],"https://www.uta-net.com/song/205321/"]],
  ["希望の向こうへ",[["桑原永江","佐藤晃","佐藤晃"],"https://www.uta-net.com/song/205320/"]],
  ["カントリーローズ -時の旅人-",[["NAOTO","NAOTO","NAOTO"],"https://www.uta-net.com/song/205319/"]],
  ["イマジネーション",[["清竜人","清竜人","清竜人"],"https://www.uta-net.com/song/205318/"]],
  ["Zの誓い",[["森雪之丞","NARASAKI","NARASAKI・ゆよゆっぺ"],"https://www.uta-net.com/song/184323/"]],
  ["愛を継ぐもの",[["前山田健一","前山田健一","Tom-H@ck"],"https://www.uta-net.com/song/205317/"]],
  ["もっ黒ニナル果て",[["MURO・BOO","MURO・SUI","SUI・MURO"],"https://www.uta-net.com/song/205316/"]],
  ["桃色空",[["堂本剛","堂本剛","十川ともじ・堂本剛"],"https://www.uta-net.com/song/205315/"]],
  ["ももいろパンチ",[["tzk","斎藤悠弥",""],"https://www.uta-net.com/song/121294/"]],
  ["未来へススメ！",[["yozuca*","黒須克彦","黒須克彦"],"https://www.uta-net.com/song/118510/"]],
  ["未来へススメ!",[["yozuca*","黒須克彦","黒須克彦"],"https://www.uta-net.com/song/118510/"]],
  ["D’の純情",[["只野菜摘","横山克","横山克"],"https://www.uta-net.com/song/115609/"]],
  ["D´の純情",[["只野菜摘","横山克","横山克"],"https://www.uta-net.com/song/115609/"]],
  ["労働讃歌",[["大槻ケンヂ","Ian Parton","イアン・パートン"],"https://www.uta-net.com/song/122339/"]],
  ["猛烈宇宙交響曲・第七楽章「無限の愛」",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/126641/"]],
  ["Z女戦争",[["ティカ・α","ティカ・α","近藤研二"],"https://www.uta-net.com/song/130824/"]],
  ["Ｚ女戦争",[["ティカ・α","ティカ・α","近藤研二"],"https://www.uta-net.com/song/130824/"]],
  ["GOUNN",[["只野菜摘","しほり","木村篤史"],"https://www.uta-net.com/song/154663/"]],
  ["PUSH",[["久保田洋司","大隅知宇","橋本由香利"],"https://www.uta-net.com/song/130823/"]],
  ["笑一笑 ～シャオイーシャオ！～",[["只野菜摘","invisible manners","invisible manners"],"https://www.uta-net.com/song/247366/"]],
  ["笑一笑 ~シャオイーシャオ!~",[["只野菜摘","invisible manners","invisible manners"],"https://www.uta-net.com/song/247366/"]],
  ["笑一笑 〜シャオイーシャオ！〜",[["只野菜摘","invisible manners","invisible manners"],"https://www.uta-net.com/song/247366/"]],
  ["Nightmare Before Catharsis",[["只野菜摘","tatsuo",""],"https://www.uta-net.com/song/271879/"]],
  ["DECORATION",[["invisible manners","invisible manners","invisible manners"],"https://www.uta-net.com/song/213826/"]],
  ["ムーンライト伝説",[["小田佳奈子","小諸鉄矢","近藤研二・Ko Hirano"],"https://www.uta-net.com/song/173176/"]],
  ["タキシードミラージュ",[["武内直子","小坂明子","菊田大介"],"https://www.uta-net.com/song/173170/"]],
  ["ラフスタイル",[["馬原美穂","馬原美穂",""],"https://www.uta-net.com/song/121293/"]],
  ["MILKY WAY",[["相木清久","相木清久",""],"https://www.uta-net.com/song/118509/"]],
  ["気分はSuper Girl！",[["AZUKI七","徳永暁人",""],"https://www.uta-net.com/song/121295/"]],
  ["気分はSuper Girl",[["AZUKI七","徳永暁人",""],"https://www.uta-net.com/song/121295/"]],
  ["ココ☆ナツ",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/104471/"]],
  ["「ココ☆ナツ -ZZ ver.-」",[["前山田健一","前山田健一","宗本康兵"],"https://www.uta-net.com/song/278247/"]],
  ["ココ☆ナツ -ZZ ver.-",[["前山田健一","前山田健一","宗本康兵"],"https://www.uta-net.com/song/278247/"]],
  ["キミとセカイ",[["松田綾子","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/104470/"]],
  ["Believe",[["西尾佐栄子","あおい吉勇","齋藤真也"],"https://www.uta-net.com/song/171263/"]],
  ["words of the mind -brandnew journey-",[["motsu","t-kimura",""],"https://www.uta-net.com/song/171264/"]],
  ["words of the mind-brandnew journey-",[["motsu","t-kimura",""],"https://www.uta-net.com/song/171264/"]],
  ["最強パレパレード",[["畑亜貴","田代智一",""],"https://www.uta-net.com/song/171266/"]],
  ["最強パレパレード（ももクロVer.）",[["畑亜貴","田代智一",""],"https://www.uta-net.com/song/171266/"]],
  ["全力少女",[["琴織・前山田健一","千葉直樹・michitomo","michitomo"],"https://www.uta-net.com/song/109871/"]],
  ["ワニとシャンプー -ZZ ver.-",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/302826/"]],
  ["BIONIC CHERRY",[["只野菜摘","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/122337/"]],
  ["LOST CHILD",[["岩里祐穂","NARASAKI","NARASAKI"],"https://www.uta-net.com/song/126640/"]],
  ["みてみて☆こっちっち",[["戸田昭吾","たなかひろかず","たなかひろかず"],"https://www.uta-net.com/song/130822/"]],
  ["ニッポン笑顔百景",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/302825/"]],
  ["ニッポン笑顔百景 -ZZ ver.-",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/302825/"]],
  ["黒い週末",[["只野菜摘","NARASAKI","NARASAKI"],"https://www.uta-net.com/song/138311/"]],
  ["Wee-Tee-Wee-Tee",[["CHI-MEY","CHI-MEY","大久保友裕"],"https://www.uta-net.com/song/138310/"]],
  ["Neo STARGATE",[["森由里子","大隅知宇","TeddyLoid"],"https://www.uta-net.com/song/143640/"]],
  ["仮想ディストピア",[["只野菜摘","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/170957/"]],
  ["5 The POWER",[["いとうせいこう","MURO・SUI","SUI・MURO"],"https://www.uta-net.com/song/170956/"]],
  ["ゲッダーン!",[["下地悠","Damian J.Kulash Jr.","Damian J.Kulash Jr."],"https://www.uta-net.com/song/170955/"]],
  ["月と銀紙飛行船",[["岩里祐穂","永井ルイ","永井ルイ"],"https://www.uta-net.com/song/170954/"]],
  ["上球物語 -Carpe diem-",[["zopp","横山克","横山克"],"https://www.uta-net.com/song/170952/"]],
  ["宙飛ぶ！お座敷列車",[["桑原永江","佐藤晃","長谷川智樹"],"https://www.uta-net.com/song/170951/"]],
  ["宙飛ぶ!お座敷列車",[["桑原永江","佐藤晃","長谷川智樹"],"https://www.uta-net.com/song/170951/"]],
  ["あの空へ向かって",[["ももいろクローバー","久保田真悟(jazzin'park)","久保田真悟(Jazzin'park)"],"https://www.uta-net.com/song/171270/"]],
  ["だいすき!!",[["Mikiko Tagata","Hideo Saito","Hideo Saito"],"https://www.uta-net.com/song/171269/"]],
  ["Dream Wave",[["為岡そのみ","為岡そのみ","清水行"],"https://www.uta-net.com/song/171268/"]],
  ["Hello･･･goodbye",[["麻越さとみ","間島和伸",""],"https://www.uta-net.com/song/171267/"]],
  ["ツヨクツヨク",[["湯汲哲也・HIROKO","湯汲哲也","鈴木Daichi秀行"],"https://www.uta-net.com/song/171265/"]],
  ["ももいろ太鼓どどんが節",[["増子直純","上原子友康","怒髪天"],"https://www.uta-net.com/song/155016/"]],
  ["いつか君が",[["ももいろクローバーZ・miwa","miwa","Naoki-T"],"https://www.uta-net.com/song/155017/"]],
  ["堂々平和宣言",[["鎮座DOPENESS","MICHEL☆PUNCH・KEIZOmachine! from HIFANA・EVISBEATS","EVISBEATS・KEIZOmachine!・MICHEL☆PUNCH"],"https://www.uta-net.com/song/163587/"]],
  ["月虹",[["白薔薇・sumire","小坂明子","小坂明子"],"https://www.uta-net.com/song/167553/"]],
  ["Moon Revenge",[["冬杜花代子","小坂明子","橋本由香利"],"https://www.uta-net.com/song/167552/"]],
  ["KONOYUBi TOMALe",[["所ジョージ","所ジョージ","TeddyLoid"],"https://www.uta-net.com/song/182919/"]],
  ["Rock and Roll All Nite",[["Paul Stanley・Gene Simmons","Paul Stanley・Gene Simmons","NARASAKI・ゆよゆっぺ"],"https://www.uta-net.com/song/179401/"]],
  ["行く春来る春",[["久保田洋司","ツキダタダシ","近藤研二"],"https://www.uta-net.com/song/181700/"]],
  ["Link Link",[["只野菜摘","小川コータ","生田真心"],"https://www.uta-net.com/song/181699/"]],
  ["ロマンティックこんがらがってる",[["只野菜摘","invisible manners","invisible manners"],"https://www.uta-net.com/song/184322/"]],
  ["CHA-LA HEAD-CHA-LA",[["森雪之丞","清岡千穂","tatsuo"],"https://www.uta-net.com/song/184321/"]],
  ["ザ・ゴールデン・ヒストリー",[["只野菜摘・浅利進吾","浅利進吾",""],"https://www.uta-net.com/song/213657/"]],
  ["Hanabi",[["岩里祐穂","前山田健一","永井ルイ"],"https://www.uta-net.com/song/213754/"]],
  ["伸ルカ反ルカ",[["前田たかひろ","横山克","横山克"],"https://www.uta-net.com/song/213753/"]],
  ["トリック・オア・ドリーム",[["月蝕會議","月蝕會議",""],"https://www.uta-net.com/song/238080/"]],
  ["天国の名前",[["阿久悠","NARASAKI",""],"https://www.uta-net.com/song/242677/"]],
  ["チントンシャン!",[["invisible manners","invisible manners","invisible manners"],"https://www.uta-net.com/song/247365/"]],
  ["チントンシャン！",[["invisible manners","invisible manners","invisible manners"],"https://www.uta-net.com/song/247365/"]],
  ["パカッポでGO!",[["山下素公・浅川真次・木村貴志","木村貴志","CHI-MEY"],"https://www.uta-net.com/song/247364/"]],
  ["クローバーとダイヤモンド",[["CLIEVY(C&K)","CLIEVY(C&K)","小松一也"],"https://www.uta-net.com/song/249478/"]],
  ["HOLIDAY",[["CHI-MEY","CHI-MEY","大久保友裕・CHI-MEY"],"https://www.uta-net.com/song/278248/"]],
  ["「HOLIDAY」",[["CHI-MEY","CHI-MEY","大久保友裕・CHI-MEY"],"https://www.uta-net.com/song/278248/"]],
  ["やわく恋して ～ずっと僕らでいられますように～",[["大槻ケンヂ","NARASAKI","特撮"],"https://www.uta-net.com/song/361353/"]],
]) discographyCredits.get("momoclo").set(title, credit);
if (!discographyCredits.has("ebichu")) discographyCredits.set("ebichu", new Map());
for (const [title, credit] of [
  ["自由へ道連れ",[["椎名林檎","椎名林檎",""],"https://www.uta-net.com/song/249481/"]],
  ["SHAKE! SHAKE!",[["雫","雫","ポルカドットスティングレイ"],"https://www.uta-net.com/song/278997/"]],
  ["23回目のサマーナイト",[["児玉雨子","猟平・めんま",""],"https://www.uta-net.com/song/289538/"]],
  ["スターダストライト",[["fu_mou","fu_mou","fu_mou"],"https://www.uta-net.com/song/134536/"]],
  ["まっすぐ",[["杉山勝彦","杉山勝彦","杉山勝彦・三谷秀甫"],"https://www.uta-net.com/song/215319/"]],
  ["ちがうの",[["ビッケブランカ","ビッケブランカ","ビッケブランカ・横山裕章"],"https://www.uta-net.com/song/278998/"]],
  ["summer dejavu",[["BOO","大沢伸一","大沢伸一"],"https://www.uta-net.com/song/212919/"]],
  ["朝顔",[["高橋久美子","IMAKISASA",""],"https://www.uta-net.com/song/254140/"]],
  ["朝顔 (2021 ver.)",[["高橋久美子","IMAKISASA",""],"https://www.uta-net.com/song/306361/"]],
  ["トレンディガール",[["川谷絵音","川谷絵音","川谷絵音"],"https://www.uta-net.com/song/268540/"]],
  ["イエローライト",[["田村歩美","田村歩美","田村歩美"],"https://www.uta-net.com/song/316113/"]],
  ["青い青い星の名前",[["高橋久美子","太田雄大","湯浅篤"],"https://www.uta-net.com/song/268538/"]],
  ["約束",[["田形美喜子・POWER AGE","MICHITOMO",""],"https://www.uta-net.com/song/138571/"]],
  ["蛍の光",[["尾崎世界観","尾崎世界観",""],"https://www.uta-net.com/song/180536/"]],
  ["COLOR",[["田村歩美(たむらぱん)","田村歩美(たむらぱん)",""],"https://www.uta-net.com/song/264401/"]],
  ["あなたのダンスで騒がしい",[["川谷絵音","川谷絵音","川谷絵音"],"https://www.uta-net.com/song/268539/"]],
  ["ハイタテキ!",[["TAKUYA・MEG.ME","TAKUYA","Keisuke Iizuka・TAKUYA"],"https://www.uta-net.com/song/174389/"]],
  ["涙は似合わない",[["A.F.R.O","A.F.R.O","A.F.R.O・Yasutaka Kume"],"https://www.uta-net.com/song/176049/"]],
  ["チュパカブラ",[["YUI(バクバクドキン)","YUI(バクバクドキン)","YUI(バクバクドキン)"],"https://www.uta-net.com/song/176048/"]],
  ["I can't stop the loneliness",[["後藤康二","後藤康二","後藤康二(CK510)"],"https://www.uta-net.com/song/176162/"]],
  ["ラブリースマイリーベイビー",[["IMAKISASA","IMAKISASA","APAZZI・IMAKISASA"],"https://www.uta-net.com/song/165171/"]],
  ["PLAYBACK",[["久保田真悟(Jazzin' park)・栗原暁(Jazzin' park)","久保田真悟(Jazzin' park)・栗原暁(Jazzin' park)","久保田真悟"],"https://www.uta-net.com/song/180540/"]],
  ["スーパーヒーロー",[["YuReeNa","kzm","CHOKKAKU"],"https://www.uta-net.com/song/195998/"]],
  ["ポップコーントーン",[["田村歩美(たむらぱん)","田村歩美(たむらぱん)","田村歩美"],"https://www.uta-net.com/song/205121/"]],
  ["HOT UP!!!",[["Jose(TOTALFAT)","Jose(TOTALFAT)","Kuboty・Jose"],"https://www.uta-net.com/song/239495/"]],
  ["シンガロン・シンガソン",[["大森元貴","大森元貴","大森元貴・山下洋介"],"https://www.uta-net.com/song/239371/"]],
  ["ジャンプ",[["石崎ひゅーい","石崎ひゅーい","トオミヨウ"],"https://www.uta-net.com/song/278995/"]],
  ["愛のレンタル",[["はっとり","はっとり","マカロニえんぴつ"],"https://www.uta-net.com/song/278996/"]],
  ["エビ中出席番号の歌 その3",[["前山田健一","前山田健一","さつき が てんこもり"],"https://www.uta-net.com/song/325069/"]],
  ["パクチー",[["シライシ紗トリ","シライシ紗トリ","シライシ紗トリ"],"https://www.uta-net.com/song/140251/"]],
  ["全力☆ランナー",[["杉山勝彦","杉山勝彦","杉山勝彦"],"https://www.uta-net.com/song/205660/"]],
  ["YELL",[["IMAKISASA","IMAKISASA",""],"https://www.uta-net.com/song/326081/"]],
  ["Family Complex -2023-",[["岡崎体育","岡崎体育","岡崎体育・野村陽一郎"],"https://www.uta-net.com/song/341659/"]],
  ["青春ゾンビィィズ",[["TAKUYA","TAKUYA",""],"https://www.uta-net.com/song/318232/"]],
  ["新未来センセーション",[["けんたあろは","けんたあろは","けんたあろは"],"https://www.uta-net.com/song/324012/"]],
  ["Bang Bang Beat",[["Giz'Mo(from Jam9)","ArmySlick・Giz'Mo(from Jam9)","ArmySlick"],"https://www.uta-net.com/song/324013/"]],
  ["ヘロー",[["harha","harha","ササノマリイ"],"https://www.uta-net.com/song/324014/"]],
  ["キャンディロッガー",[["井手コウジ","井手コウジ","井手コウジ"],"https://www.uta-net.com/song/191784/"]],
  ["BLUE DIZZINESS",[["佐藤千亜妃","ESME MORI・BXN・KEEBOMB・YOONSEOK",""],"https://www.uta-net.com/song/347354/"]],
  ["I'll be here",[["iri","iri","ESME MORI"],"https://www.uta-net.com/song/278994/"]],
  ["I’ll be here",[["iri","iri","ESME MORI"],"https://www.uta-net.com/song/278994/"]],
  ["MISSION SURVIVOR",[["首藤義勝(KEYTALK)","首藤義勝(KEYTALK)","鈴木雅也"],"https://www.uta-net.com/song/206631/"]],
  ["えびチリ、はじめました",[["前山田健一","前山田健一","さつき が てんこもり"],"https://www.uta-net.com/song/396324/"]],
  ["キングオブ学芸会のテーマ～Nu Skool Teenage Riot～",[["仮屋一時","吉田哲人","有木竜郎・el poco maro・吉田哲人"],"https://www.uta-net.com/song/180544/"]],
  ["キングオブ学芸会のテーマ〜Nu Skool Teenage Riot〜",[["仮屋一時","吉田哲人","有木竜郎・el poco maro・吉田哲人"],"https://www.uta-net.com/song/180544/"]],
  ["Choose みー!",[["りょたち(ねぐせ。)","りょたち(ねぐせ。)","江口亮"],"https://www.uta-net.com/song/401291/"]],
  ["エビ中一週間",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138579/"]],
  ["えびぞりダイアモンド!!",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138583/"]],
  ["サクラ・ゴーラウンド",[["戸田昭吾","たなかひろかず","たなかひろかず"],"https://www.uta-net.com/song/146871/"]],
  ["どしゃぶりリグレット",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138581/"]],
  ["PANDORA",[["New Nix","PABLO","PABLO"],"https://www.uta-net.com/song/278993/"]],
  ["参枚目のタフガキ",[["前山田健一","前山田健一","CMJK"],"https://www.uta-net.com/song/206629/"]],
  ["CRYSTAL DROP",[["佐藤千亜妃","小内喜文","渡辺亮希"],"https://www.uta-net.com/song/348077/"]],
  ["えび♡バディLOVE",[["Yuta Sakai","Yuta Sakai","Yuta Sakai"],"https://www.uta-net.com/song/389518/"]],
  ["SCHOOL DAYS",[["杉山勝彦","杉山勝彦","杉山勝彦"],"https://www.uta-net.com/song/368872/"]],
  ["元気しかない!",[["宮藤官九郎","KATARU","ニューロティカ"],"https://www.uta-net.com/song/264400/"]],
  ["金八DANCE MUSIC - GOLDEN EIGHT ver. -",[["前山田健一","前山田健一","さつき が てんこもり"],"https://www.uta-net.com/song/397053/"]],
  ["ApaApa",[["長沢知亜紀・永野小織・.Romi.・Rico Sato・SNNJ","長沢知亜紀・永野小織・.Romi.・Rico Sato・SNNJ","長沢知亜紀・Rico Sato・SNNJ"],"https://www.uta-net.com/song/392143/"]],
  ["いろはにODORYANSE",[["みきちゅ","Yoma","Yoma"],"https://www.uta-net.com/song/359376/"]],
  ["明日",[["黒沢薫","黒沢薫・細井涼介",""],"https://www.uta-net.com/song/370508/"]],
  ["君のそーゆーとこ",[["柿沼雅美","木村孝明",""],"https://www.uta-net.com/song/370507/"]],
  ["王様の耳はパンの耳",[["MHRJ","MHRJ",""],"https://www.uta-net.com/song/370506/"]],
  ["すたーてぃん",[["柿沼雅美","湯原聡史・水島康貴",""],"https://www.uta-net.com/song/370505/"]],
  ["Knock You Out!",[["KennyDoes(梅田サイファー)","KennyDoes(梅田サイファー)","KennyDoes・Cosaqu(梅田サイファー)"],"https://www.uta-net.com/song/350930/"]],
  ["Knock You Out !",[["KennyDoes(梅田サイファー)","KennyDoes(梅田サイファー)","KennyDoes・Cosaqu(梅田サイファー)"],"https://www.uta-net.com/song/350930/"]],
  ["Summer Glitter",[["宇野水木・Rico Sato・Hiddie・Rose Blueming・奈良ひより・Ryo Ito","宇野水木・Rico Sato・Hiddie・Rose Blueming・奈良ひより・Ryo Ito","Rico Sato・Hiddie"],"https://www.uta-net.com/song/341049/"]],
  ["TWINKLE WINK",[["佐藤千亜妃","長沢知亜紀・永野小織・奈良ひより・SNNJ","SNNJ"],"https://www.uta-net.com/song/350455/"]],
  ["DRAMA QUEEN",[["OHTORA","OHTORA・maeshima soshi","maeshima soshi"],"https://www.uta-net.com/song/350929/"]],
  ["Hello another world",[["清水葉子","清水葉子","Kuboty"],"https://www.uta-net.com/song/350928/"]],
  ["トーキョーズ・ウェイ!",[["細井涼介・林武蔵","細井涼介・林武蔵","林武蔵・細井涼介"],"https://www.uta-net.com/song/348671/"]],
  ["STAY POP",[["長沢知亜紀・ペンギンス","長沢知亜紀・ペンギンス","ペンギンス"],"https://www.uta-net.com/song/350927/"]],
  ["kyo-do?",[["ヤマモトショウ","ヤマモトショウ","ヤマモトショウ"],"https://www.uta-net.com/song/335848/"]],
  ["U.B.U.",[["池田貴史・マネキン先生","池田貴史","池田貴史"],"https://www.uta-net.com/song/155543/"]],
  ["日記",[["吉澤嘉代子","吉澤嘉代子",""],"https://www.uta-net.com/song/243185/"]],
  ["お願いジーザス",[["加藤慎一(フジファブリック)","加藤慎一(フジファブリック)","フジファブリック"],"https://www.uta-net.com/song/206630/"]],
  ["また明日",[["mizue","すみだしんや",""],"https://www.uta-net.com/song/138570/"]],
  ["幸せの貼り紙はいつも背中に",[["平野航","平野航","WK1"],"https://www.uta-net.com/song/180539/"]],
  ["サドンデス",[["岡崎体育","岡崎体育","岡崎体育"],"https://www.uta-net.com/song/218925/"]],
  ["サドンデス -FAMIEN 2023-",[["岡崎体育","岡崎体育","岡崎体育"],"https://www.uta-net.com/song/341658/"]],
  ["ジブンアップデート",[["NA.ZU.NA","NA.ZU.NA","NA.ZU.NA"],"https://www.uta-net.com/song/336804/"]],
  ["はみだせGirls",[["SHIBU","SHIBU","SHIBU"],"https://www.uta-net.com/song/336803/"]],
  ["ボイジャー",[["ペンギンス・小木岳司・R!N","ペンギンス・小木岳司・R!N","小木岳司"],"https://www.uta-net.com/song/329373/"]],
  ["ちちんぷい",[["あだるとゆうくん","ウイ・ビトン","魔法少女になり隊"],"https://www.uta-net.com/song/180542/"]],
  ["オメカシ・フィーバー",[["児玉雨子","加藤肇","大西省吾"],"https://www.uta-net.com/song/278991/"]],
  ["アンコールの恋",[["真戸原直人","宅見将典","宅見将典"],"https://www.uta-net.com/song/164979/"]],
  ["EBINOMICS",[["栗原暁(Jazzin'park)・久保田真悟(Jazzin'park)・Tasuku Maeda","栗原暁(Jazzin'park)・久保田真悟(Jazzin'park)・Tasuku Maeda","久保田真悟・栗原暁"],"https://www.uta-net.com/song/239497/"]],
  ["響",[["後藤まりこ","AxSxE",""],"https://www.uta-net.com/song/250046/"]],
  ["ご存知!エビ中音頭",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138577/"]],
  ["ご存知！エビ中音頭",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138577/"]],
  ["ナチュメロらんでぶー",[["田村歩美(たむらぱん)","田村歩美(たむらぱん)","田村歩美"],"https://www.uta-net.com/song/191729/"]],
  ["いい湯かな?",[["大内正徳","大内正徳",""],"https://www.uta-net.com/song/149886/"]],
  ["Sweet of Sweet ~君に届くまで~",[["ラブ・ウォ太郎","ヒャダイン",""],"https://www.uta-net.com/song/289537/"]],
  ["シングルTONEでお願い",[["ポセイドン・石川","ポセイドン・石川","ポセイドン・石川"],"https://www.uta-net.com/song/278992/"]],
  ["HISTORY",[["私立恵比寿中学","徐賢眞","谷村庸平"],"https://www.uta-net.com/song/278990/"]],
  ["結ばれた想い",[["さなり","さなり","さなり"],"https://www.uta-net.com/song/268537/"]],
  ["明日もきっと70点",[["さつき が てんこもり","さつき が てんこもり・四市田雲豹",""],"https://www.uta-net.com/song/264405/"]],
  ["スウィーテスト・多忙。",[["西寺郷太","野井洋児","佐藤優介"],"https://www.uta-net.com/song/250047/"]],
  ["靴紐とファンファーレ",[["fu_mou","fu_mou","fu_mou"],"https://www.uta-net.com/song/239496/"]],
  ["I'm your MANAGER!!!",[["前山田健一・Twitterのみなさん","前山田健一","前山田健一"],"https://www.uta-net.com/song/155542/"]],
  ["オーマイゴースト?〜わたしが悪霊になっても〜",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138578/"]],
  ["オーマイゴースト?～わたしが悪霊になっても～",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138578/"]],
  ["オーマイゴースト？～わたしが悪霊になっても～",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138578/"]],
  ["CHAN-CHARA-CHAN",[["井上ジョー","井上ジョー","井上ジョー"],"https://www.uta-net.com/song/215317/"]],
  ["放課後ゲタ箱ロッケンロールMX(中卒ver.)",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/219165/"]],
  ["熟女になっても",[["SUSHIBOYS・さつき が てんこもり","さつき が てんこもり",""],"https://www.uta-net.com/song/250048/"]],
  ["熟女になっても (feat. SUSHIBOYS)",[["SUSHIBOYS・さつき が てんこもり","さつき が てんこもり",""],"https://www.uta-net.com/song/250048/"]],
  ["マブいラガタイフーン(Interlude)",[["MTG(CASIOトルコ温泉)・PKNY(CASIOトルコ温泉)","MTG(CASIOトルコ温泉)","MTG"],"https://www.uta-net.com/song/206632/"]],
  ["ほぼブラジル",[["さつき が てんこもり","さつき が てんこもり","さつき が てんこもり"],"https://www.uta-net.com/song/134537/"]],
  ["夏だぜジョニー",[["RYO from ORANGE RANGE・シライシ紗トリ","RYO from ORANGE RANGE・シライシ紗トリ","シライシ紗トリ・RYO"],"https://www.uta-net.com/song/188385/"]],
  ["揚げろ!エビフライ",[["渡辺和紀","渡辺和紀","渡辺和紀"],"https://www.uta-net.com/song/129425/"]],
  ["ザ・ティッシュ〜とまらない青春〜",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138580/"]],
  ["ザ・ティッシュ～とまらない青春～",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138580/"]],
  ["Go!Go!Here We Go!ロック・リー",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/134182/"]],
  ["ゼッテーアナーキー",[["ABEDON","ABEDON","ABEDON"],"https://www.uta-net.com/song/205122/"]],
  ["イイトモ",[["いしわたり淳治","Kon-K","APAZZI"],"https://www.uta-net.com/song/215318/"]],
  ["制服\"報連相\"ファンク",[["corin.","corin.","corin."],"https://www.uta-net.com/song/230182/"]],
  ["未確認中学生X",[["IMAKISASA","IMAKISASA","APAZZI・IMAKISASA"],"https://www.uta-net.com/song/155544/"]],
  ["フレ!フレ!サイリウム",[["ヤナガワタカオ","ヤナガワタカオ",""],"https://www.uta-net.com/song/218924/"]],
  ["フレ!フレ!サイリウム(中辛ver.)",[["ヤナガワタカオ","ヤナガワタカオ","ヤナガワタカオ"],"https://www.uta-net.com/song/218924/"]],
  ["こりゃめでてぇな",[["さつき が てんこもり","さつき が てんこもり",""],"https://www.uta-net.com/song/196074/"]],
  ["春休みモラトリアム中学生",[["尾形回帰(HERE)","尾形回帰(HERE)","尾形回帰・西井慶太"],"https://www.uta-net.com/song/202106/"]],
  ["面皰",[["吉澤嘉代子","吉澤嘉代子","石崎光"],"https://www.uta-net.com/song/206634/"]],
  ["エビ中出席番号の歌 その2",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/206633/"]],
  ["キラキラネスキラネス",[["後藤まりこ","後藤まりこ","オオルタイチ"],"https://www.uta-net.com/song/196075/"]],
  ["脳漿炸裂ガール",[["れるりり","れるりり","れるりり"],"https://www.uta-net.com/song/188384/"]],
  ["永遠に中学生",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138574/"]],
  ["テブラデスキー～青春リバティ～",[["田村歩美(たむらぱん)","池住祥平","田村歩美"],"https://www.uta-net.com/song/180545/"]],
  ["テブラデスキー〜青春リバティ〜",[["田村歩美(たむらぱん)","池住祥平","田村歩美"],"https://www.uta-net.com/song/180545/"]],
  ["私立恵比寿中学の日常(Interlude):早弁ラップ",[["DJみそしるとMCごはん","DJみそしるとMCごはん","DJみそしるとMCごはん"],"https://www.uta-net.com/song/180543/"]],
  ["使ってポートフォリオ",[["さつき が てんこもり","さつき が てんこもり","大箭マサヤ"],"https://www.uta-net.com/song/155541/"]],
  ["Thanks! Merry Christmas K",[["辻純更・磯崎健史","上田晃司・磯崎健史","上田晃司・川端良征"],"https://www.uta-net.com/song/155540/"]],
  ["Chuning!!(Interlude)",[["U-re:x","U-re:x",""],"https://www.uta-net.com/song/149891/"]],
  ["Lon de Don",[["磯崎健史","磯崎健史","磯崎健史"],"https://www.uta-net.com/song/146870/"]],
  ["Another Day",[["フミ","ハヤシ・フミ","Hiroyuki Hayashi"],"https://www.uta-net.com/song/146869/"]],
  ["大好きだよ",[["飯田清澄","飯田清澄","飯田清澄"],"https://www.uta-net.com/song/140250/"]],
  ["踊るガリ勉中学生",[["杉山勝彦","杉山勝彦","杉山勝彦"],"https://www.uta-net.com/song/140249/"]],
  ["なにがなんでも",[["川島だりあ","織田哲郎",""],"https://www.uta-net.com/song/138585/"]],
  ["なにがなんでも(エビ中ver.)",[["川島だりあ","織田哲郎",""],"https://www.uta-net.com/song/138585/"]],
  ["なにがなんでも（エビ中 ver.）",[["川島だりあ","織田哲郎",""],"https://www.uta-net.com/song/138585/"]],
  ["大爆発NO.1",[["和田勝彦","和田克比古",""],"https://www.uta-net.com/song/138584/"]],
  ["大爆発No.1",[["和田勝彦","和田克比古",""],"https://www.uta-net.com/song/138584/"]],
  ["チャイム!",[["MIZUE","すみだしんや",""],"https://www.uta-net.com/song/138582/"]],
  ["チャイム！",[["MIZUE","すみだしんや",""],"https://www.uta-net.com/song/138582/"]],
  ["もっと走れっ!!",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138576/"]],
  ["エビ中出席番号の歌 その1",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/138573/"]],
  ["イッショウトモダチ",[["山田竜平","山田竜平",""],"https://www.uta-net.com/song/138572/"]],
  ["新・青春そのもの",[["磯崎健史","磯崎健史","磯崎健史"],"https://www.uta-net.com/song/134538/"]],
  ["歌え!踊れ!エビーダダ!",[["さつき が てんこもり","さつき が てんこもり","さつき が てんこもり"],"https://www.uta-net.com/song/129426/"]],
]) discographyCredits.get("ebichu").set(title, credit);
if (!discographyCredits.has("team-shachi")) discographyCredits.set("team-shachi", new Map());
for (const [title, credit] of [
  ["J.A.N.A.I.C.A.",[["NAOKI TAKADA","tofubeats","Tofubeats"],"https://www.uta-net.com/song/196205/"]],
  ["ラリラリホー",[["いつか(Charisma.com)","ユイ(バクバクドキン)","ユイ"],"https://www.uta-net.com/song/196204/"]],
  ["Shanga Lang",[["Felix Buxton・日本語詞：ユイ(バクバクドキン)","Felix Buxton",""],"https://www.uta-net.com/song/196203/"]],
  ["無重力で〜と",[["KERA","KERA","CMJK"],"https://www.uta-net.com/song/196202/"]],
  ["無重力で～と",[["KERA","KERA","CMJK"],"https://www.uta-net.com/song/196202/"]],
  ["ノッてけめんそーれ",[["きいやま商店","きいやま商店","きいやま商店"],"https://www.uta-net.com/song/196201/"]],
  ["BASYAUMA ROCK",[["箭内道彦","浅野尚志(SUPA LOVE)","浅野尚志"],"https://www.uta-net.com/song/194543/"]],
  ["JOINT",[["RYO-Z・ILMARI・PES・SU","DJ FUMIYA","浅野尚志"],"https://www.uta-net.com/song/194542/"]],
  ["NIGI2 WONDERLAND",[["浅野尚志(SUPA LOVE)","浅野尚志(SUPA LOVE)","CMJK"],"https://www.uta-net.com/song/194541/"]],
  ["ちぐはぐ・ランナーズ・ハイ",[["浅野尚志(SUPA LOVE)","浅野尚志(SUPA LOVE)","浅野尚志"],"https://www.uta-net.com/song/194540/"]],
  ["夢の途中",[["浅野尚志(SUPA LOVE)","浅野尚志(SUPA LOVE)","浅野尚志"],"https://www.uta-net.com/song/194539/"]],
  ["お願い！unBORDE",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/137372/"]],
  ["お願い!unBORDE",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/137372/"]],
  ["お願い！ｕｎＢＯＲＤＥ",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/137372/"]],
  ["大好きっ！",[["浅利進吾","浅利進吾","h-wonder"],"https://www.uta-net.com/song/163375/"]],
  ["あなたのトリコ～究極の愛～",[["松隈ケンタ","松隈ケンタ","SCRAMBLES"],"https://www.uta-net.com/song/338524/"]],
  ["晴れ晴れ",[["youth case","youth case","花村智志"],"https://www.uta-net.com/song/381115/"]],
  ["のんあるすいけん feat. 炒飯",[["ANDW","ANDW","ANDW"],"https://www.uta-net.com/song/356602/"]],
  ["のんあるすいけん feat.炒飯",[["ANDW","ANDW","ANDW"],"https://www.uta-net.com/song/356602/"]],
  ["TEAM SHACHIのソーラン節(南中ソーラン）",[["伊藤多喜雄","北海道民謡","伊藤多喜雄・浅野尚志"],"https://www.uta-net.com/song/358466/"]],
  ["TEAM SHACHIのソーラン節(南中ソーラン)",[["伊藤多喜雄","北海道民謡","伊藤多喜雄・浅野尚志"],"https://www.uta-net.com/song/358466/"]],
  ["まつりびと～カキツバタ～",[["ユミエダタクミ","W.Monster","FishMan(W.Monster)"],"https://www.uta-net.com/song/357601/"]],
  ["光",[["秋本帆華","岩瀬晃二郎","山下洋介"],"https://www.uta-net.com/song/326679/"]],
  ["東海コンプライアンス",[["安藤正基","永澤和真","永澤和真"],"https://www.uta-net.com/song/328518/"]],
  ["解凍ガール",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/328517/"]],
  ["POSITIVE BEAUTIFUL!～後ろ向きま宣言～",[["おかもとえみ","PARKGOLF","PARKGOLF"],"https://www.uta-net.com/song/314489/"]],
  ["Rocket Queen feat.MCU",[["新藤晴一・RAP詞：MCU(KICK THE CAN CREW)","ak.homma","山森大輔"],"https://www.uta-net.com/song/273990/"]],
  ["Hello,TEAM SHACHI",[["TEAM SHACHI・浅野尚志","山森大輔・浅野尚志","山森大輔"],"https://www.uta-net.com/song/262899/"]],
  ["You！",[["小川貴史","youth case","山森大輔"],"https://www.uta-net.com/song/262897/"]],
  ["わたしフィーバー",[["おかもとえみ","ひろせひろせ",""],"https://www.uta-net.com/song/269394/"]],
  ["恋人はスナイパー",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/171939/"]],
  ["ULTRA超MIRACLE SUPER VERY POWER BALL",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/212308/"]],
  ["トリプルセブン",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/171942/"]],
  ["いけいけハリウッド",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/185384/"]],
  ["シャンプーハット",[["川谷絵音","川谷絵音","CMJK"],"https://www.uta-net.com/song/176047/"]],
  ["勝手にハイブリッド",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/154315/"]],
  ["ザ・スターダストボウリング",[["浅野尚志","浅野尚志",""],"https://www.uta-net.com/song/137373/"]],
  ["カラカラ",[["杉山勝彦","杉山勝彦","杉山勝彦"],"https://www.uta-net.com/song/243874/"]],
  ["We are...",[["SAKRA","SAKRA","SAKRA"],"https://www.uta-net.com/song/238180/"]],
  ["We are…",[["SAKRA","SAKRA","SAKRA"],"https://www.uta-net.com/song/238180/"]],
  ["Chérie!",[["SAKRA","SAKRA",""],"https://www.uta-net.com/song/205231/"]],
  ["Cherie！",[["SAKRA","SAKRA","CMJK"],"https://www.uta-net.com/song/205231/"]],
  ["眠れないナイNIGHT!",[["池窪浩一・岡本愛梨","池窪浩一・岡本愛梨","池窪浩一"],"https://www.uta-net.com/song/212306/"]],
  ["ごぶれい！しゃちほこでらックス",[["Orito","Orito","Orito"],"https://www.uta-net.com/song/171938/"]],
  ["待つわ～ＤＤ大歓迎！～",[["フジノタカフミ","フジノタカフミ",""],"https://www.uta-net.com/song/171941/"]],
  ["待つわ～DD大歓迎！～",[["フジノタカフミ","フジノタカフミ",""],"https://www.uta-net.com/song/171941/"]],
  ["ピザです！",[["芳賀政哉","芳賀政哉","芳賀政哉"],"https://www.uta-net.com/song/171940/"]],
  ["でらディスコ",[["池澤聡","池澤聡","池澤聡"],"https://www.uta-net.com/song/137371/"]],
  ["いただきっニッポン！～おみそれしましたなごやめし～",[["生田真心","生田真心","原田ナオ"],"https://www.uta-net.com/song/137370/"]],
  ["もーちょっと走れ!!!",[["村カワ基成","村カワ基成","村カワ基成"],"https://www.uta-net.com/song/238161/"]],
  ["もーちょっと走れ！！！",[["村カワ基成","村カワ基成","村カワ基成"],"https://www.uta-net.com/song/238161/"]],
  ["そこそこプレミアム",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/147914/"]],
  ["マジ感謝",[["川副克弥","川副克弥","川副克弥・Kon-K"],"https://www.uta-net.com/song/147913/"]],
  ["尾張の華",[["SAKRA","SAKRA","CMJK"],"https://www.uta-net.com/song/154314/"]],
  ["OEOEO",[["あだちみこ","浅利進吾",""],"https://www.uta-net.com/song/154313/"]],
  ["エンジョイ人生",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/163376/"]],
  ["チームしゃちほこの野菜生活体操",[["田尻知之(note native)・本澤尚之・Kon-K","田尻知之(note native)・本澤尚之・Kon-K","田尻知之・本澤尚之"],"https://www.uta-net.com/song/163374/"]],
  ["んだって!!",[["千原ジュニア","蔦谷好位置","蔦谷好位置"],"https://www.uta-net.com/song/168460/"]],
  ["Sweet Memories",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/176046/"]],
  ["It's New 世界",[["井上トモノリ","井上トモノリ","youth case"],"https://www.uta-net.com/song/176045/"]],
  ["天才バカボン",[["東京ムービー企画部","渡辺岳夫","CMJK"],"https://www.uta-net.com/song/185385/"]],
  ["Twilight",[["松本由宇","あおい吉勇","あおい吉勇"],"https://www.uta-net.com/song/185383/"]],
  ["怪獣トットト",[["浅井みなみ","江並哲志","原田ナオ"],"https://www.uta-net.com/song/214848/"]],
  ["じりじり夏活委員会 feat. しまじろう",[["朝日恵里","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/214847/"]],
  ["Wow Oh! Oh!",[["Ginger Squat","youth case","CHOKKAKU"],"https://www.uta-net.com/song/205975/"]],
  ["Wow Oh！Oh！",[["Ginger Squat","youth case","CHOKKAKU"],"https://www.uta-net.com/song/205975/"]],
  ["Wow Oh！ Oh！",[["Ginger Squat","youth case","CHOKKAKU"],"https://www.uta-net.com/song/205975/"]],
  ["ケモノノハナミチ",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/206741/"]],
  ["最上級の愛の言葉",[["Naoki Takada","Naoki Takada・Shintao“Growth”Izutsu","Shintaro“Growth”Izutsu"],"https://www.uta-net.com/song/212307/"]],
  ["耳をすませば",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/238179/"]],
  ["JUMP MAN",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/243875/"]],
  ["雨天決行",[["浅野尚志・ラップ詞：坂本遥奈","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/243873/"]],
  ["セイジンユニバース",[["SAKRA","youth case","SAKRA"],"https://www.uta-net.com/song/243872/"]],
  ["シャッチーチャンス",[["NAOKI TAKADA","NAOKI TAKADA・AViA (from カルテット.)","AViA"],"https://www.uta-net.com/song/262895/"]],
  ["レースのカーテンを揺らした",[["千野隆尋","千野隆尋","出羽良彰"],"https://www.uta-net.com/song/262894/"]],
  ["友達万博",[["藤田卓也","W.Monster","W.Monster"],"https://www.uta-net.com/song/366420/"]],
  ["翔け抜けてスターマイン",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/377646/"]],
  ["サマラバ",[["川副克弥","川副克弥","Mo'doo-!"],"https://www.uta-net.com/song/147912/"]],
]) discographyCredits.get("team-shachi").set(title, credit);
if (!discographyCredits.has("tacoyaki-rainbow")) discographyCredits.set("tacoyaki-rainbow", new Map());
for (const [title, credit] of [
  ["どっとjpジャパーン！",[["前山田健一","前山田健一","ワイルドアニマルズ"],"https://www.uta-net.com/song/213437/"]],
  ["MBS~家族の歌~",[["前山田健一","前山田健一","h-wonder"],"https://www.uta-net.com/song/213436/"]],
  ["カラフルフェスティバル",[["Shinnosuke(RzC)","Shinnosuke(RzC)","Shinnosuke(RzC)"],"https://www.uta-net.com/song/213434/"]],
  ["サマーゴーランド",[["岡田マリア(RzC)・山森大輔(RzC)","山森大輔(RzC)","HALFBY・山森大輔"],"https://www.uta-net.com/song/213435/"]],
  ["クリぼっち ONEDAY!!",[["Jam9","Jam9・ArmySlick","ArmySlick"],"https://www.uta-net.com/song/199302/"]],
  ["なにわもジングルベル",[["MiNE","MiNE・Atsushi Shimada","Atsushi Shimada"],"https://www.uta-net.com/song/199301/"]],
  ["ナンバでサンバ2",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/199298/"]],
  ["たのしかしまし大阪~おいでやす~",[["浅利進吾","浅利進吾","宮崎誠"],"https://www.uta-net.com/song/199299/"]],
  ["めっちゃPUNK",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/199300/"]],
  ["元気売りの少女~浪花名歌五十選~",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/186198/"]],
  ["叫べ!ガウガール",[["hisakuni","hisakuni","hisakuni"],"https://www.uta-net.com/song/186195/"]],
  ["ジュージューシー!!",[["MEG.ME","MEG.ME","MEG.ME"],"https://www.uta-net.com/song/186196/"]],
  ["たこ虹物語~オーバー・ザ・関ヶ原~",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/186197/"]],
  ["たこ虹物語～オーバー・ザ・関ヶ原～",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/186197/"]],
  ["絶唱!なにわで生まれた少女たち",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/189048/"]],
  ["絶唱！なにわで生まれた少女たち",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/189048/"]],
  ["みんなのうた",[["MEG.ME","MEG.ME","MEG.ME"],"https://www.uta-net.com/song/189045/"]],
  ["踊れ!青春カルナバル",[["浅利進吾","犬塚たくみ","浅利進吾"],"https://www.uta-net.com/song/189046/"]],
  ["踊れ！青春カルナバル",[["浅利進吾","犬塚たくみ","浅利進吾"],"https://www.uta-net.com/song/189046/"]],
  ["365Go!",[["1010","1010・DJ ARTS a.k.a ALLBACK","DJ ARTS a.k.a ALL BACK・前山田健一"],"https://www.uta-net.com/song/189047/"]],
  ["なにわのはにわ",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/189044/"]],
  ["レインボーレボリューション",[["hisakuini","hisakuini","hisakuni"],"https://www.uta-net.com/song/189043/"]],
  ["めっちゃFUNK",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/189041/"]],
  ["ちゃんと走れ!!!!!!",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/189042/"]],
  ["オーバー・ザ・たこやきレインボー",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/189040/"]],
  ["六甲たこおろし",[["佐藤惣之助","古関裕而","浅利進吾"],"https://www.uta-net.com/song/189039/"]],
  ["あきんどチャチャチャ",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/189038/"]],
  ["恋のダンジョンUME",[["只野菜摘","NOBB-D",""],"https://www.uta-net.com/song/287856/"]],
  ["プレイバックス",[["ARAK","ARAK",""],"https://www.uta-net.com/song/287855/"]],
  ["ナンバサンバイジャー -KiWi - MAD MAGICAL mix-",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/287854/"]],
  ["もっともっともっと話そうよ-Digital Native Generation-",[["前山田健一","前山田健一","福田もなか"],"https://www.uta-net.com/song/276289/"]],
  ["天使のラブソングを",[["jam","zum","KiWi"],"https://www.uta-net.com/song/276288/"]],
  ["Boules de poulpes S'il vous plait",[["Reina Kitada","AKIRA","CMJK"],"https://www.uta-net.com/song/263760/"]],
  ["レインボーロード ~駆け出した靴~",[["KiWi","KiWi","KiWi"],"https://www.uta-net.com/song/244445/"]],
  ["RAINBOW ~私は私やねんから~",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/228856/"]],
  ["RAINBOW~私は私やねんから~",[["前山田健一","前山田健一",""],"https://www.uta-net.com/song/228856/"]],
  ["輝け!おっサンシャイン!",[["前山田健一","津田紀昭","會田茂一・CMJK"],"https://www.uta-net.com/song/244442/"]],
  ["じゆう!そう!フリーダム!",[["前山田健一","前山田健一","CMJK"],"https://www.uta-net.com/song/228855/"]],
  ["サンデーディスカバリー",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/228854/"]],
  ["TACOYAKI's Burning",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/236259/"]],
  ["なれたらなぁ",[["小春(チャラン・ポ・ランタン)","小春(チャラン・ポ・ランタン)","小春"],"https://www.uta-net.com/song/236260/"]],
  ["ほなまたね サマー",[["前山田健一","前山田健一","Masaaki Asada"],"https://www.uta-net.com/song/236261/"]],
  ["ミックスジュース",[["金子麻友美・久下真音","金子麻友美","久下真音"],"https://www.uta-net.com/song/228853/"]],
  ["怒るでしかし!",[["浅利進吾","富樫明生","富樫明生"],"https://www.uta-net.com/song/221079/"]],
  ["One Two Three Four Five!!",[["伊東大和(SUPA LOVE)","伊東大和(SUPA LOVE)","伊東大和"],"https://www.uta-net.com/song/206225/"]],
]) discographyCredits.get("tacoyaki-rainbow").set(title, credit);
if (!discographyCredits.has("three-b-junior")) discographyCredits.set("three-b-junior", new Map());
for (const [title, credit] of [
  ["Fragile Stars",[["瀬名俊介","Tomo.","Tomo."],"https://www.uta-net.com/song/236965/"]],
  ["ひとつよろしくどうぞ",[["オークラ・3B junior","村カワ基成","村カワ基成"],"https://www.uta-net.com/song/236971/"]],
  ["WEE FIGHT OH!!!!!",[["invisible manners","invisible manners",""],"https://www.youtube.com/watch?v=BMAft4zyuxQ"]],
  ["走れ!",[["NOBE、モリモトコージ","KOJI oba、michitomo",""],"https://www.youtube.com/watch?v=BMAft4zyuxQ"]],
]) discographyCredits.get("three-b-junior").set(title, credit);
if (!discographyCredits.has("tokisen")) discographyCredits.set("tokisen", new Map());
for (const [title, credit] of [
  ["私たち、超ときめき♡宣伝部",[["吉川ひより(超ときめき宣伝部)","MUTEKI DEAD SNAKE","ha-j"],"https://www.uta-net.com/song/400513/"]],
  ["大盛りハッピー",[["安部大希-amazuti-","安部大希-amazuti-・宮崎諒-amazuti-","宮崎諒-amazuti-"],"https://www.uta-net.com/song/397816/"]],
  ["やっぱりキミに決めたっ♡",[["nobara kaede","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/400099/"]],
  ["一生青春、一生胸キュン",[["ケリー","塚田耕平","塚田耕平"],"https://www.uta-net.com/song/400098/"]],
  ["どりーむじゃんぼ！",[["敬也-amazuti-","敬也-amazuti-・宮崎諒-amazuti-","宮崎諒-amazuti-"],"https://www.uta-net.com/song/390610/"]],
  ["どりーむじゃんぼ!",[["敬也-amazuti-","敬也-amazuti-・宮崎諒-amazuti-","宮崎諒-amazuti-"],"https://www.uta-net.com/song/390610/"]],
  ["くらえ、乙女泣き！",[["鈴木まなか・MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE・big saito","児山啓介"],"https://www.uta-net.com/song/392353/"]],
  ["くらえ、乙女泣き!",[["鈴木まなか・MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE・big saito","児山啓介"],"https://www.uta-net.com/song/392353/"]],
  ["タフなガール",[["谷口鮪(KANA-BOON)","谷口鮪(KANA-BOON)","ha-j"],"https://www.uta-net.com/song/393506/"]],
  ["絶対的主人公",[["nobara kaede","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/389457/"]],
  ["すきすきすきっぷ!",[["谷口鮪","谷口鮪","久下真音"],"https://www.uta-net.com/song/389124/"]],
  ["開花宣言!",[["ケリー","Hayato Yamamoto・YUUKI SANO","Hayato Yamamoto"],"https://www.uta-net.com/song/387038/"]],
  ["まごころMy Heart",[["スノヒロ","三好啓太","三好啓太"],"https://www.uta-net.com/song/376602/"]],
  ["まごころ My Heart",[["スノヒロ","三好啓太","三好啓太"],"https://www.uta-net.com/song/376602/"]],
  ["初恋サイクリング",[["ジンツチハシ","ジンツチハシ","ジンツチハシ"],"https://www.uta-net.com/song/240230/"]],
  ["TwinkleStart",[["中村瑛彦(SUPA LOVE)・スノヒロ","中村瑛彦(SUPA LOVE)","中村瑛彦(SUPA LOVE)"],"https://www.uta-net.com/song/377937/"]],
  ["セツナリベンジ",[["瀬名航","瀬名航","瀬名航"],"https://www.uta-net.com/song/372227/"]],
  ["こんなあたしはいかがですか",[["コレサワ","コレサワ","ha-j"],"https://www.uta-net.com/song/360993/"]],
  ["発見！ポジティブ☆モンスター！！",[["七条レタス(IOSYS)","D.watt(IOSYS)","D.watt(IOSYS)"],"https://www.uta-net.com/song/364577/"]],
  ["発見!ポジティブ☆モンスター!!",[["七条レタス(IOSYS)","D.watt(IOSYS)","D.watt(IOSYS)"],"https://www.uta-net.com/song/364577/"]],
  ["ちょま",[["yuba寝","yuba寝","竹内聖"],"https://www.uta-net.com/song/364576/"]],
  ["We Can Do It Now！",[["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],"https://www.uta-net.com/song/364575/"]],
  ["We Can Do It Now!",[["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],"https://www.uta-net.com/song/364575/"]],
  ["ときどきセンチメンタル",[["すぅ(SILENT SIREN)","クボナオキ(M-AG)","クボナオキ(M-AG)"],"https://www.uta-net.com/song/364574/"]],
  ["未完成ガール",[["吉川ひより(超ときめき宣伝部)","常楽寺澪・石黒剛","石黒剛"],"https://www.uta-net.com/song/364573/"]],
  ["下書きの恋",[["谷口鮪(KANA-BOON)","谷口鮪(KANA-BOON)","江口亮"],"https://www.uta-net.com/song/364572/"]],
  ["きみにとっての幸せになりたいの",[["真島ゆろ","真島ゆろ","真島ゆろ"],"https://www.uta-net.com/song/357327/"]],
  ["プリンセスヒーロー",[["瀬名航","瀬名航","夜未アガリ"],"https://www.uta-net.com/song/360784/"]],
  ["最上級にかわいいの!",[["Koresawa","Koresawa","ha-j"],"https://www.uta-net.com/song/349447/"]],
  ["ししし!",[["yuba寝","yuba寝","竹内聖"],"https://www.uta-net.com/song/354961/"]],
  ["リトライ、青春!",[["真崎エリカ","本多友紀(Arte Refact)","脇眞富(Arte Refact)"],"https://www.uta-net.com/song/351918/"]],
  ["ハピラブルー!",[["Tomoki Tamatani・youth case","youth case","Hirofumi Sasaki"],"https://www.uta-net.com/song/349448/"]],
  ["大、大、大すきっ!",[["Noko","Noko","ha-j"],"https://www.uta-net.com/song/349445/"]],
  ["夢がとまらない!",[["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE・Ryosuke Saito(Relic Lyric, inc.)","Ryosuke Saito(Relic Lyric, inc.)"],"https://www.uta-net.com/song/349444/"]],
  ["LOVEイヤイヤ期",[["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],"https://www.uta-net.com/song/337447/"]],
  ["ラミラミ",[["tepe(OTOIRO)","tepe(OTOIRO)","tepe(OTOIRO)"],"https://www.uta-net.com/song/349443/"]],
  ["ユラグラブ",[["Mio Jorakuji","Gou Ishikuro・Mio Jorakuji","Gou Ishikuro"],"https://www.uta-net.com/song/349442/"]],
  ["もっともっと もうちょっと",[["Takuya Fujita","Takuya Fujita","Takuya Fujita"],"https://www.uta-net.com/song/343995/"]],
  ["もっともっと　もうちょっと",[["Takuya Fujita","Takuya Fujita","Takuya Fujita"],"https://www.uta-net.com/song/343995/"]],
  ["WANTED",[["Satoru Kurihara(Jazzin'park)","Singo Kubota(Jazzin'park)・Satoru Kurihara(Jazzin'park)","Singo Kubota(Jazzin'park)"],"https://www.uta-net.com/song/343994/"]],
  ["きみと青春",[["Mio Jorakuji","Gou Ishikuro・Mio Jorakuji","Gou Ishikuro"],"https://www.uta-net.com/song/343993/"]],
  ["GAMUSHARA",[["宮崎誠","宮崎誠",""],"https://www.uta-net.com/song/266349/"]],
  ["きみに夢中ガール",[["藤田卓也","藤田卓也","corin."],"https://www.uta-net.com/song/266340/"]],
  ["愛Song!",[["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE",""],"https://www.uta-net.com/song/303690/"]],
  ["すきっ！",[["中村瑛彦(SUPA LOVE)","中村瑛彦(SUPA LOVE)","伊東大和(SUPA LOVE)"],"https://www.uta-net.com/song/247400/"]],
  ["SUKI! English ver.",[["Akihiko Nakamura(SUPA LOVE)・English Lyrics：gb","Akihiko Nakamura(SUPA LOVE)","Akihiko Nakamura(SUPA LOVE)"],"https://www.uta-net.com/song/331676/"]],
  ["すきっ!",[["中村瑛彦(SUPA LOVE)","中村瑛彦(SUPA LOVE)","伊東大和(SUPA LOVE)"],"https://www.uta-net.com/song/247400/"]],
  ["SHIBUYA TSUTAYA前で待ち合わせね！",[["ヨシダタクミ(saji)","ヨシダタクミ(saji)",""],"https://www.uta-net.com/song/292045/"]],
  ["SHIBUYA TSUTAYA前で待ち合わせね!",[["ヨシダタクミ(saji)","ヨシダタクミ(saji)",""],"https://www.uta-net.com/song/292045/"]],
  ["雨上がり",[["知(サイダーガール)","知(サイダーガール)","知"],"https://www.uta-net.com/song/295753/"]],
  ["青春ハートシェイカー",[["ジンツチハシ","ジンツチハシ","ジンツチハシ"],"https://www.uta-net.com/song/266342/"]],
  ["一方通行、恋の罠",[["yuiko","山上智矢","山上 智矢"],"https://www.uta-net.com/song/275420/"]],
  ["ギュッと！",[["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],"https://www.uta-net.com/song/320346/"]],
  ["ギュッと!",[["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],"https://www.uta-net.com/song/320346/"]],
  ["エンドレス",[["谷口鮪(KANA-BOON)","谷口鮪(KANA-BOON)","野村陽一郎"],"https://www.uta-net.com/song/295757/"]],
  ["Cupid in Love",[["Joshua Leung・栗原暁(Jazzin'park)","Joshua Leung・栗原暁(Jazzin'park)",""],"https://www.uta-net.com/song/314078/"]],
  ["cupid in Love",[["Joshua Leung・栗原暁(Jazzin'park)","Joshua Leung・栗原暁(Jazzin'park)",""],"https://www.uta-net.com/song/314078/"]],
  ["きっとスタンダード",[["常楽寺澪","石黒剛・常楽寺澪","石黒剛"],"https://www.uta-net.com/song/320345/"]],
  ["ラヴなのっ♡",[["すぅ","クボナオキ",""],"https://www.uta-net.com/song/306559/"]],
  ["トゥモロー最強説!!",[["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],"https://www.uta-net.com/song/284812/"]],
  ["ドキドキ ドキドキ",[["谷口尚久","辻村有記・伊藤賢","辻村有記・伊藤賢"],"https://www.uta-net.com/song/337494/"]],
  ["ひらり ひらひら",[["佐藤舞花","HINATAspring","HINATAspring"],"https://www.uta-net.com/song/337493/"]],
  ["ゼッタイだよ",[["MUTEKI DEAD SNAKE","めんま","ha-j・めんま"],"https://www.uta-net.com/song/331677/"]],
  ["Springood!",[["ARAKI","ARAKI","ARAKI"],"https://www.uta-net.com/song/266339/"]],
  ["7月のサイダー",[["サクノオクレゲ","サクノオクレゲ","すりぃ"],"https://www.uta-net.com/song/295755/"]],
  ["人生最幸のメロディ",[["Junxix.","松隈ケンタ","SCRAMBLES"],"https://www.uta-net.com/song/275421/"]],
  ["超ステップアップ",[["yumieda takumi・藤田卓也","fu_mou","fu_mou"],"https://www.uta-net.com/song/308413/"]],
  ["Memories",[["谷口鮪","谷口鮪","ha-j"],"https://www.uta-net.com/song/320335/"]],
  ["わがままプリンセス",[["石黒剛","石黒剛","ha-j・石黒剛"],"https://www.uta-net.com/song/327899/"]],
  ["むてきのうた",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/208884/"]],
  ["なんでもいいから",[["鶴崎輝一","鶴崎輝一","AKIRA・前田佑"],"https://www.uta-net.com/song/320344/"]],
  ["Dear friend",[["浅利進吾","浅利進吾","宮田'レフティ'リョウ"],"https://www.uta-net.com/song/320343/"]],
  ["お届け!デリバリースター",[["赤飯・ぽにきんぐだむ","324・赤飯",""],"https://www.uta-net.com/song/293057/"]],
  ["妄想プールデート",[["K2DN.・庄田ゲゲゲ","K2DN.",""],"https://www.uta-net.com/song/271525/"]],
  ["ホップステップジャンプLOVE",[["Eri Osanai","YAGO・Yu-ki Kokbo","YAGO"],"https://www.uta-net.com/song/327898/"]],
  ["ぴょんぴょん",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/198882/"]],
  ["サンタさんが・・・・・やってこない!",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/198880/"]],
  ["サンタさんが・・・・・やってこない!!!!!",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/198880/"]],
  ["サンタさん・・・・・がやってこない!",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/198880/"]],
  ["サンタさんが・・・・・やってこない！",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/198880/"]],
  ["ジャンケンポン",[["katsuki.CF(Relic Lyric, inc.)","須田悦弘・katsuki.CF(Relic Lyric, inc.)","須田悦弘"],"https://www.uta-net.com/song/307673/"]],
  ["恋のシェイプアップ♡",[["MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE","MUTEKI DEAD SNAKE"],"https://www.uta-net.com/song/274523/"]],
  ["いちず色のベンチ",[["ジンツチハシ","ジンツチハシ","ジンツチハシ"],"https://www.uta-net.com/song/286093/"]],
  ["ライオンガール",[["栗原暁(Jazzin'park)","久保田真悟(Jazzin'park)・栗原暁(Jazzin'park)","久保田真悟"],"https://www.uta-net.com/song/295756/"]],
  ["さくら燦々",[["山崎あおい","山崎あおい","鶴崎輝一"],"https://www.uta-net.com/song/295754/"]],
  ["ときめき♡宣伝部のVICTORY STORY",[["allforone・ARAKI","松隈ケンタ","SCRAMBLES"],"https://www.uta-net.com/song/266343/"]],
  ["わたし、ナンバーワンガール！",[["yuiko","山上智矢","山上 智矢"],"https://www.uta-net.com/song/287881/"]],
  ["わたし、ナンバーワンガール!",[["yuiko","山上智矢","山上 智矢"],"https://www.uta-net.com/song/287881/"]],
  ["季節外れのときめき♡サマー",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/198883/"]],
  ["ドンフィクション",[["KOWARA","KOWARA","KOWARA"],"https://www.uta-net.com/song/258765/"]],
  ["恋のジャッカル",[["鶴崎輝一","鶴崎輝一","鶴崎輝一"],"https://www.uta-net.com/song/288606/"]],
  ["DEADHEAT",[["栗原暁(Jazzin'park)・久保田真悟(Jazzin'park)・Tasuku Maeda","栗原暁(Jazzin'park)・久保田真悟(Jazzin'park)・Tasuku Maeda","栗原暁"],"https://www.uta-net.com/song/240233/"]],
  ["ビューティー",[["invisible manners","invisible manners","invisible manners"],"https://www.uta-net.com/song/208882/"]],
  ["遠くであがる花火、二人ならんで見てた",[["坂野上陽介","坂野上陽介","坂野上陽介"],"https://www.uta-net.com/song/247407/"]],
  ["遠くであがる花火 二人ならんで見てた",[["坂野上陽介","坂野上陽介","坂野上陽介"],"https://www.uta-net.com/song/247407/"]],
  ["トウメイ恋心♡",[["多田慎也","多田慎也",""],"https://www.uta-net.com/song/247401/"]],
  ["トウメイ恋心（ハート）",[["多田慎也","多田慎也","生田真心"],"https://www.uta-net.com/song/247401/"]],
  ["トウメイ恋心(ハート)",[["多田慎也","多田慎也","生田真心"],"https://www.uta-net.com/song/247401/"]],
  ["ガンバ!!",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/218308/"]],
  ["Ei-Ei-Oh!",[["サイレンジ!","サイレンジ!","久下真音"],"https://www.uta-net.com/song/275419/"]],
  ["乙女のグロリアス",[["NOBE","藤末樹","藤末樹"],"https://www.uta-net.com/song/247410/"]],
  ["音速（ソニック）アドベンチャー",[["只野菜摘","横山克","横山克"],"https://www.uta-net.com/song/247409/"]],
  ["音速(ソニック)アドベンチャー",[["只野菜摘","横山克","横山克"],"https://www.uta-net.com/song/247409/"]],
  ["どどどどどりーまー",[["ひゃくじゅうのおう たけいそう","前山田健一","板垣祐介"],"https://www.uta-net.com/song/230453/"]],
  ["SWEET SWEET DAYS",[["JxSxK・松隈ケンタ","松隈ケンタ","SCRAMBLES"],"https://www.uta-net.com/song/247408/"]],
  ["プリンセスプリンセスプリンセス",[["栗原暁(Jazzin'park)・久保田真悟(Jazzin'park)","栗原暁(Jazzin'park)・久保田真悟(Jazzin'park)","久保田真悟(Jazzin'park)・栗原暁(Jazzin'park)"],"https://www.uta-net.com/song/247406/"]],
  ["PaPiPoPiポップガール",[["神谷礼・Y☆K☆K","神谷礼","神谷礼"],"https://www.uta-net.com/song/247405/"]],
  ["TRAP",[["栗原暁(Jazzin'park)・久保田真悟(Jazzin'park)・Tasuku Maeda","栗原暁(Jazzin'park)・久保田真悟(Jazzin'park)・Tasuku Maeda","久保田真悟(Jazzin'park)・栗原暁(Jazzin'park)・Tasuku Maeda"],"https://www.uta-net.com/song/247404/"]],
  ["あいにきちゃった",[["ジンツチハシ","ジンツチハシ","ジンツチハシ"],"https://www.uta-net.com/song/247403/"]],
  ["キタコレ!モーニング",[["Ayaka Miyake","Ayaka Miyake・Carlos K.","Carlos K."],"https://www.uta-net.com/song/247402/"]],
  ["そんな毎日",[["金沢知樹・小池樹里杏","山下洋介","山下洋介"],"https://www.uta-net.com/song/247399/"]],
  ["ビッグ☆バン",[["佐藤有紗・藤末樹","藤末樹","藤末樹"],"https://www.uta-net.com/song/240232/"]],
  ["BANBANBAN",[["ANDW・久下真音・かまやつひろし","ANDW・久下真音・かまやつひろし","久下真音"],"https://www.uta-net.com/song/240231/"]],
  ["Chocolate Truffe",[["成本智美(SUPA LOVE)","成本智美(SUPA LOVE)","賀佐泰洋"],"https://www.uta-net.com/song/240229/"]],
  ["せきがえのうた",[["中村瑛彦","中村瑛彦","中村瑛彦"],"https://www.uta-net.com/song/218306/"]],
  ["いざ、大和撫子",[["youth case・鈴木裕哉","youth case","youth case"],"https://www.uta-net.com/song/218305/"]],
  ["大事マン☆フレンズ",[["木下智哉","木下智哉","木下智哉"],"https://www.uta-net.com/song/188655/"]],
  ["レモンジュース",[["サカノウエヨースケ","サカノウエヨースケ","サカノウエヨースケ"],"https://www.uta-net.com/song/208883/"]],
  ["青春アンセム",[["杉山勝彦","杉山勝彦","杉山勝彦・三谷秀甫"],"https://www.uta-net.com/song/218307/"]],
  ["土っキュン♡!!少女",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/188656/"]],
  ["ドンウォーリー！",[["磯崎健史","磯崎健史","磯崎健史"],"https://www.uta-net.com/song/198881/"]],
  ["ドンウォーリー!",[["磯崎健史","磯崎健史","磯崎健史"],"https://www.uta-net.com/song/198881/"]],
  ["フレ!フレ!",[["イワツボコーダイ","GRP・イワツボコーダイ","久下真音"],"https://www.uta-net.com/song/230449/"]],
  ["100％♡オレンジ",[["浅利進吾","山下洋介","山下洋介"],"https://www.uta-net.com/song/208881/"]],
  ["100%♡オレンジ",[["浅利進吾","山下洋介","山下洋介"],"https://www.uta-net.com/song/208881/"]],
  ["僕らの未来",[["近藤キネオ・saname","山下洋介・菊本真広","山下洋介"],"https://www.uta-net.com/song/188654/"]],
  ["キャラメル",[["成本智美","成本智美","高橋修平"],"https://www.uta-net.com/song/230452/"]],
  ["ぐーすかP",[["invisible manners(SUPA LOVE)","invisible manners(SUPA LOVE)","invisible manners"],"https://www.uta-net.com/song/230451/"]],
  ["びりーぶ",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/230450/"]],
]) discographyCredits.get("tokisen").set(title, credit);
if (!discographyCredits.has("batten-girls")) discographyCredits.set("batten-girls", new Map());
for (const [title, credit] of [
  ["バッテンなLOVE",[["山崎あおい","山崎あおい","炭竃智弘"],"https://www.uta-net.com/song/401932/"]],
  ["ちゅぴ",[["ASOBOiSM","PARKGOLF","PARKGOLF"],"https://www.uta-net.com/song/399749/"]],
  ["but endless memories",[["鎌田瑞輝","鎌田瑞輝",""],"https://www.uta-net.com/song/399748/"]],
  ["バイバイちゃくい",[["corin.","corin.","corin."],"https://www.uta-net.com/song/395940/"]],
  ["地球人ごっこ",[["住吉新・Kyono Miyako","住吉新・Kyono Miyako",""],"https://www.uta-net.com/song/399746/"]],
  ["Chu注中毒独占宣言",[["蒼井純人","蒼井純人","蒼井純人"],"https://www.uta-net.com/song/395941/"]],
  ["ハートリンク",[["めんま","めんま",""],"https://www.uta-net.com/song/399747/"]],
  ["森羅ばっしょー",[["ケンモチヒデフミ","ケンモチヒデフミ","ケンモチヒデフミ"],"https://www.uta-net.com/song/394616/"]],
  ["do you jokyo?",[["ヤマモトショウ","ヤマモトショウ","宮野弦士"],"https://www.uta-net.com/song/395942/"]],
  ["びびび美少女",[["ヤマモトショウ","ヤマモトショウ","宮野弦士"],"https://www.uta-net.com/song/231438/"]],
  ["メロきゅんほりっく",[["サトダユーリ","サトダユーリ",""],"https://www.uta-net.com/song/388054/"]],
  ["My神楽",[["ASOBOiSM","PARKGOLF","PARKGOLF"],"https://www.uta-net.com/song/363554/"]],
  ["OiSa",[["渡邊忍","渡邊忍",""],"https://www.uta-net.com/song/292970/"]],
  ["わたし、恋始めたってよ!",[["渡邊忍","渡邊忍",""],"https://www.uta-net.com/song/310422/"]],
  ["こっちみて星☆",[["おかもとえみ","PARKGOLF","PARKGOLF"],"https://www.uta-net.com/song/382477/"]],
  ["ポップアート",[["AKIRASTAR","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/379818/"]],
  ["進め！乙女は止まらない",[["田中隼人・長沢知亜紀","田中隼人・長沢知亜紀","PARKGOLF"],"https://www.uta-net.com/song/377101/"]],
  ["進め!乙女は止まらない",[["田中隼人・長沢知亜紀","田中隼人・長沢知亜紀","PARKGOLF"],"https://www.uta-net.com/song/377101/"]],
  ["トライじん",[["ケンモチヒデフミ","ケンモチヒデフミ","ケンモチヒデフミ"],"https://www.uta-net.com/song/357797/"]],
  ["トライじん",[["ケンモチヒデフミ","ケンモチヒデフミ","ケンモチヒデフミ"],"https://www.uta-net.com/song/357797/"]],
  ["it’s 舞 calling",[["渡邊忍","渡邊忍","渡邊忍"],"https://www.uta-net.com/song/363553/"]],
  ["ureshiino",[["KBSNK","KBSNK","KBSNK"],"https://www.uta-net.com/song/352426/"]],
  ["でんでらりゅーば！",[["Daoko","Guruconnect","Guruconnect"],"https://www.uta-net.com/song/348097/"]],
  ["でんでらりゅーば!",[["Daoko","Guruconnect","Guruconnect"],"https://www.uta-net.com/song/348097/"]],
  ["サニー・サイド・スリープオーバー",[["ウ山あまね","ウ山あまね","ウ山あまね"],"https://www.uta-net.com/song/357796/"]],
  ["あんたがたどこさ〜甘口しょうゆ仕立て〜",[["Rachel(chelmico)","PARKGOLF","PARKGOLF"],"https://www.uta-net.com/song/341924/"]],
  ["あんたがたどこさ〜甘口しょうゆ仕立て〜",[["Rachel(chelmico)","PARKGOLF","PARKGOLF"],"https://www.uta-net.com/song/341924/"]],
  ["ヒナタベル",[["A夏目","Taro Ishida","Taro Ishida"],"https://www.uta-net.com/song/348098/"]],
  ["BAIKA",[["おかもとえみ","PARKGOLF","PARKGOLF"],"https://www.uta-net.com/song/341923/"]],
  ["ばりかたプライド",[["ANDW","ANDW",""],"https://www.uta-net.com/song/302355/"]],
  ["FREE な波に乗って",[["永井葉子","松隈ケンタ",""],"https://www.uta-net.com/song/304765/"]],
  ["FREEな波に乗って",[["永井葉子","松隈ケンタ",""],"https://www.uta-net.com/song/304765/"]],
  ["MILLION SUMMERS",[["小野武正","小野武正",""],"https://www.uta-net.com/song/288411/"]],
  ["Dancer in the night",[["KAKUWA","KAKUWA",""],"https://www.uta-net.com/song/288412/"]],
  ["ジャン!ジャン!ジャン!",[["フジノタカフミ","フジノタカフミ",""],"https://www.uta-net.com/song/292969/"]],
  ["Dear My Blues",[["ANDW","ANDW",""],"https://www.uta-net.com/song/292968/"]],
  ["Just mean it!",[["久下真音","久下真音",""],"https://www.uta-net.com/song/292967/"]],
  ["Happy",[["KAKUWA","KAKUWA",""],"https://www.uta-net.com/song/292966/"]],
  ["BDM",[["小野武正(KEYTALK)","小野武正(KEYTALK)","masasucks"],"https://www.uta-net.com/song/258743/"]],
  ["Killer Killer Smile",[["ユウキ(CHAI)","太田晴之","masasucks"],"https://www.uta-net.com/song/267811/"]],
  ["6STARS",[["TAITAN","ARAKI","masasucks"],"https://www.uta-net.com/song/269354/"]],
  ["崇シ増シ×××物語",[["TAKUYA","TAKUYA","TAKUYA"],"https://www.uta-net.com/song/269353/"]],
  ["己MY self",[["渡邊忍","渡邊忍","渡邊忍"],"https://www.uta-net.com/song/240881/"]],
  ["己MYself",[["渡邊忍","渡邊忍","渡邊忍"],"https://www.uta-net.com/song/240881/"]],
  ["己 MYself",[["渡邊忍","渡邊忍","渡邊忍"],"https://www.uta-net.com/song/240881/"]],
  ["MEGRRY GO ROUND",[["三原康司","三原康司","フレデリック"],"https://www.uta-net.com/song/240883/"]],
  ["無敵のビーナス",[["高橋久美子","阪井一生(flumpool)","鈴木Daichi秀行"],"https://www.uta-net.com/song/248664/"]],
  ["ハカタダンスホールベイベー",[["ユリナダゴールドディッガー","松田岳二","松田岳二"],"https://www.uta-net.com/song/258741/"]],
  ["スターダスト",[["sugarhigh18","4106xxx","4106xxx"],"https://www.uta-net.com/song/258742/"]],
  ["Number Shot",[["masasucks","masasucks","masasucks"],"https://www.uta-net.com/song/269352/"]],
  ["FORCES",[["Tomomi","宗本康兵","宗本康兵"],"https://www.uta-net.com/song/269351/"]],
  ["おっしょい!",[["渡邊忍","渡邊忍","渡邊忍"],"https://www.uta-net.com/song/206628/"]],
  ["よかよかダンス",[["小野武正","小野武正","NARASAKI"],"https://www.uta-net.com/song/211145/"]],
  ["ばってん少女。",[["AKIRASATAR","AKIRASATAR",""],"https://www.uta-net.com/song/194627/"]],
  ["すぺしゃるでい",[["MELON","4106xxx","4106xxx"],"https://www.uta-net.com/song/224274/"]],
  ["ますとばい!",[["AKIRASTAR","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/231435/"]],
  ["ますとばい！",[["AKIRASTAR","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/231435/"]],
  ["乙女ノ手札",[["理姫(アカシック)","4106xxx","4106xxx"],"https://www.uta-net.com/song/231432/"]],
  ["STORM!",[["ノマアキコ","松隈ケンタ","SCRAMBLES"],"https://www.uta-net.com/song/231436/"]],
  ["bye bye bye",[["ヤマモトショウ","ヤマモトショウ","ヤマモトショウ"],"https://www.uta-net.com/song/248663/"]],
  ["ススメ！MIGHTY GIRL",[["クスミヒデオ(赤犬)","クスミヒデオ(赤犬)","クスミヒデオ"],"https://www.uta-net.com/song/248662/"]],
  ["ススメ!MIGHTY GIRL",[["クスミヒデオ(赤犬)","クスミヒデオ(赤犬)","クスミヒデオ"],"https://www.uta-net.com/song/248662/"]],
  ["コトバテニス",[["三原康司","三原康司","フレデリック"],"https://www.uta-net.com/song/224273/"]],
  ["のびしろ行進曲",[["中谷信行・川之上智子","中谷信行","中谷信行"],"https://www.uta-net.com/song/231433/"]],
  ["夢のキャンバス",[["ノマアキコ","AKIRASTAR",""],"https://www.uta-net.com/song/194626/"]],
  ["でてこいとびきりZENKAIパワー!",[["荒川稔久","池毅","NARASAKI"],"https://www.uta-net.com/song/214705/"]],
  ["でてこいとびきりZENKAIパワー",[["荒川稔久","池毅","NARASAKI"],"https://www.uta-net.com/song/214705/"]],
  ["でてこい とびきり ZENKAIパワー!",[["荒川稔久","池毅","NARASAKI"],"https://www.uta-net.com/song/214705/"]],
  ["とーと。",[["松田岳二","松田岳二","松田岳二"],"https://www.uta-net.com/song/231434/"]],
  ["君の手",[["中谷信行・川之上智子","中谷信行","中谷信行"],"https://www.uta-net.com/song/214706/"]],
  ["夢のスコール",[["児玉雨子","吉田哲人","吉澤幸男"],"https://www.uta-net.com/song/231437/"]],
  ["Going My Way",[["麻方詩乃","麻方詩乃","Will Mayfield"],"https://www.uta-net.com/song/240882/"]],
  ["さよなら DESTINY",[["AKIRASTAR","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/206626/"]],
  ["ころりん HAPPY FANTASY",[["麻方詩乃","麻方詩乃","Will Mayfield"],"https://www.uta-net.com/song/224272/"]],
  ["フレッ！フレッ！フレンズ",[["AKIRASTAR","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/214707/"]],
  ["フレッ!フレッ!フレンズ",[["AKIRASTAR","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/214707/"]],
  ["いざゆけ若鷹軍団",[["原田種良・補作詞：森由里子","富山光弘","AKIRASTAR"],"https://www.uta-net.com/song/206625/"]],
  ["アツか夏きたばい！",[["木下智哉","木下智哉",""],"https://www.uta-net.com/song/194625/"]],
]) discographyCredits.get("batten-girls").set(title, credit);
if (!discographyCredits.has("tohoku")) discographyCredits.set("tohoku", new Map());
for (const [title, credit] of [
  ["おねがいテレパシー",[["本田正樹(Dream Monster)","本田正樹(Dream Monster)","本田正樹(Dream Monster)"],"https://www.uta-net.com/song/400512/"]],
  ["天下一品 ～みちのく革命～",[["パンダライオン","パンダライオン",""],"https://www.uta-net.com/song/296650/"]],
  ["天下一品 ～みちのく革命～2020 ver.",[["パンダライオン","パンダライオン",""],"https://www.uta-net.com/song/296650/"]],
  ["天下一品 ~みちのく革命~2020 ver.",[["パンダライオン","パンダライオン",""],"https://www.uta-net.com/song/296650/"]],
  ["天下一品 ~みちのく革命~ 2020ver.",[["パンダライオン","パンダライオン",""],"https://www.uta-net.com/song/296650/"]],
  ["ハイテンションサマー！",[["パンダライオン","パンダライオン",""],"https://www.uta-net.com/song/296623/"]],
  ["Burnin' Heart",[["Yu-ki Kokubo","Kohei Yokono・Yu-ki Kokubo",""],"https://www.uta-net.com/song/296640/"]],
  ["Burnin’Heart",[["Yu-ki Kokubo","Kohei Yokono・Yu-ki Kokubo",""],"https://www.uta-net.com/song/296640/"]],
  ["デコ!",[["corin.","corin.","corin."],"https://www.uta-net.com/song/387392/"]],
  ["この夏のヒロWin！",[["つむぎしゃち","IMAKISASA(Wee's)","小川裕太郎(Wee's)"],"https://www.uta-net.com/song/395501/"]],
  ["この夏のヒロWin!",[["つむぎしゃち","IMAKISASA(Wee's)","小川裕太郎(Wee's)"],"https://www.uta-net.com/song/395501/"]],
  ["BUBBLE POPPIN",[["パンダライオン","パンダライオン",""],"https://www.uta-net.com/song/296643/"]],
  ["うぢらとおめだづ",[["磯崎健史","磯崎健史","磯崎健史"],"https://www.uta-net.com/song/373720/"]],
  ["シャチョサン",[["パンダライオン","パンダライオン","パンダライオン"],"https://www.uta-net.com/song/373755/"]],
  ["I decided",[["YU-G","YU-G・陶山隼","陶山隼"],"https://www.uta-net.com/song/373725/"]],
  ["メタハンマー",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/373791/"]],
  ["わざとあざとエキスパート",[["鈴木裕哉","鈴木裕哉","Yo-SK"],"https://www.uta-net.com/song/373820/"]],
  ["負けないうた",[["the仙台ズブロッカ","the仙台ズブロッカ","the仙台ズブロッカ"],"https://www.uta-net.com/song/373921/"]],
  ["沼れ!マイラバー",[["鈴木裕哉","鈴木裕哉","Yo-SK"],"https://www.uta-net.com/song/373944/"]],
  ["チョコスプレー♡",[["清竜人","清竜人","清竜人"],"https://www.uta-net.com/song/373989/"]],
  ["服を着て、恋したい",[["大森靖子","大森靖子","大久保薫"],"https://www.uta-net.com/song/373790/"]],
  ["世界は君のもの",[["久遠","Tatsuya(Survive Said The Prophet)","Tatsuya(Survive Said The Prophet)"],"https://www.uta-net.com/song/397242/"]],
  ["レベちな、かまちょ☆",[["つむぎしゃち","久下真音","久下真音"],"https://www.uta-net.com/song/397241/"]],
  ["あと3センチ",[["そら(らそんぶる)","そら(らそんぶる)","阿坂亮平"],"https://www.uta-net.com/song/389659/"]],
  ["放課後のおねがい！",[["Emmy Sakura","藤田卓也","カンケ"],"https://www.uta-net.com/song/389658/"]],
  ["放課後のおねがい!",[["Emmy Sakura","藤田卓也","カンケ"],"https://www.uta-net.com/song/389658/"]],
  ["SNSは6時間",[["DE DE MOUSE","DE DE MOUSE","DE DE MOUSE"],"https://www.uta-net.com/song/389657/"]],
  ["さいしょのシングルです!",[["Emmy Sakura","藤田卓也","藤田卓也"],"https://www.uta-net.com/song/381054/"]],
  ["溶ける前に、君に。",[["Ryu","Ryu","BLOCK OUT HATERS"],"https://www.uta-net.com/song/381053/"]],
  ["always無礼講!",[["竹内サティフォ","ONIGAWARA","ONIGAWARA"],"https://www.uta-net.com/song/381052/"]],
  ["Beyond the screen",[["まじかるひもり","まじかるひもり","まじかるひもり"],"https://www.uta-net.com/song/376785/"]],
  ["背徳のエビデンス",[["mitoha","松隈ケンタ","SCRAMBLES"],"https://www.uta-net.com/song/376784/"]],
  ["ツンデレラ",[["YAMATSU","YAMATSU","YAMATSU"],"https://www.uta-net.com/song/374582/"]],
  ["あーぐれす",[["浅井俊樹(SUPA LOVE)","浅井俊樹(SUPA LOVE)","浅井俊樹(SUPA LOVE)"],"https://www.uta-net.com/song/373997/"]],
  ["Viper",[["MOMIKEN","守尾崇","守尾崇"],"https://www.uta-net.com/song/373996/"]],
  ["ナイツオブナインズ",[["パンダライオン","パンダライオン","パンダライオン"],"https://www.uta-net.com/song/373991/"]],
  ["結び",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/373925/"]],
  ["どっち?こっち?どうすっぺ!",[["前山田健一","前山田健一","藤原燈太"],"https://www.uta-net.com/song/373924/"]],
  ["NIWAKA",[["マジカル☆ひもり","マジカル☆ひもり","マジカル☆ひもり"],"https://www.uta-net.com/song/373923/"]],
  ["飛ぶぞ!",[["ユミエダタクミ","森宗秀隆","森宗秀隆"],"https://www.uta-net.com/song/373922/"]],
  ["HiGHER ,HiGHER!!",[["MOMIKEN","守尾崇","守尾崇"],"https://www.uta-net.com/song/373819/"]],
  ["ふたりの答え",[["Wisteria","Giz'Mo・石黒剛","石黒剛"],"https://www.uta-net.com/song/373818/"]],
  ["スズメDANCE",[["the仙台ズブロッカ","the仙台ズブロッカ","the仙台ズブロッカ"],"https://www.uta-net.com/song/373793/"]],
  ["Symphony",[["TATSUNE","原一博","原一博"],"https://www.uta-net.com/song/373817/"]],
  ["ニュートロ",[["渡辺未来","渡辺未来","渡辺未来"],"https://www.uta-net.com/song/373754/"]],
  ["テキーナ",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/373753/"]],
  ["真っ直ぐに、明日がある",[["ARAKI","ARAKI","ARAKI"],"https://www.uta-net.com/song/373729/"]],
  ["線の物語",[["田中俊亮","田中俊亮","田中俊亮"],"https://www.uta-net.com/song/373752/"]],
  ["Action!",[["マジカル☆ひもり","マジカル☆ひもり","マジカル☆ひもり"],"https://www.uta-net.com/song/373716/"]],
  ["ワンダフル東北",[["パンダライオン","パンダライオン",""],"https://www.uta-net.com/song/373712/"]],
  ["Chim Chim Chim Knee",[["木下智哉","木下智哉",""],"https://www.uta-net.com/song/296654/"]],
  ["宇宙に行こう！",[["みきちゅ","みきちゅ",""],"https://www.uta-net.com/song/296653/"]],
  ["宇宙に行こう!",[["みきちゅ","みきちゅ",""],"https://www.uta-net.com/song/296653/"]],
  ["おぼろ花火",[["ヤナガワタカオ","ヤナガワタカオ",""],"https://www.uta-net.com/song/296652/"]],
  ["ウィンターのアゲアゲバッコーン!",[["渡邊孝博","渡邊孝博",""],"https://www.uta-net.com/song/296648/"]],
  ["3000days",[["Wisteria","AKIHIKO IGAME",""],"https://www.uta-net.com/song/296645/"]],
  ["Let's シンガソング",[["NA.ZU.NA","NA.ZU.NA",""],"https://www.uta-net.com/song/296642/"]],
  ["あなたは",[["まじかる☆ひもり","まじかる☆ひもり",""],"https://www.uta-net.com/song/296641/"]],
  ["サンセット",[["Giz'Mo(from Jam9)","YUU for YOU・Giz'Mo(from Jam9)",""],"https://www.uta-net.com/song/296639/"]],
  ["コンビニエント・エゴ",[["halu-note","太田貴之・halu-note",""],"https://www.uta-net.com/song/296638/"]],
  ["Love is here",[["YHANAEL","Masaki Iehara・Yu-ki Kokubo",""],"https://www.uta-net.com/song/296637/"]],
  ["青春修学旅行",[["まじかる☆ひもり","まじかる☆ひもり",""],"https://www.uta-net.com/song/296635/"]],
  ["リライトガール",[["いとうまさる","ジントシオ",""],"https://www.uta-net.com/song/296634/"]],
  ["TOHOKU FUNKY RAIL",[["YHANAEL・小久保祐希","家原正樹・小久保祐希・YHANAEL",""],"https://www.uta-net.com/song/296633/"]],
  ["feeling",[["Giz'Mo(from Jam9)","NA.ZU.NA・Giz'Mo(from Jam9)",""],"https://www.uta-net.com/song/296631/"]],
  ["恋はじめ",[["Lauren Kaori","ArmySlick・Lauren Kaori",""],"https://www.uta-net.com/song/296630/"]],
  ["HOME",[["Giz'Mo(from Jam9)","ArmySlick・Giz'Mo(from Jam9)",""],"https://www.uta-net.com/song/296629/"]],
  ["シャニムニポジティボー",[["小久保祐希","NA.ZU.NA・小久保祐希",""],"https://www.uta-net.com/song/296627/"]],
  ["乾杯ニッポン",[["まじかる☆ひもり","まじかる☆ひもり",""],"https://www.uta-net.com/song/296626/"]],
  ["Papa",[["パンダライオン","パンダライオン",""],"https://www.uta-net.com/song/296624/"]],
  ["妄想方程式",[["渡邊孝博","渡邊孝博",""],"https://www.uta-net.com/song/296622/"]],
]) discographyCredits.get("tohoku").set(title, credit);
if (!discographyCredits.has("crown-pop")) discographyCredits.set("crown-pop", new Map());
for (const [title, credit] of [
  ["alright!",[["IMAKISASA","IMAKISASA",""],"https://www.uta-net.com/song/290253/"]],
  ["LIFE(Album ver.)",[["NOBE","山下智輝",""],"https://www.uta-net.com/song/290249/"]],
  ["Change the world!",[["うちやえゆか","野中博史",""],"https://www.uta-net.com/song/287836/"]],
  ["夏キラリ☆",[["稲葉エミ","高尾奏之介",""],"https://www.uta-net.com/song/287835/"]],
  ["僕らの夢",[["こまつみえ","YAMA-Boo","伊藤ヒロシ"],"https://www.uta-net.com/song/357661/"]],
  ["キミリプホリック",[["稲葉エミ","大畑拓也",""],"https://www.uta-net.com/song/287831/"]],
  ["OMD",[["バグベア","バグベア","バグベア"],"https://www.uta-net.com/song/312816/"]],
  ["たけのこにょっき",[["要田健・鈴木まなか (Relic Lyric, inc.)","要田健(Relic Lyric, inc.)","要田健(Relic Lyric, inc.)"],"https://www.uta-net.com/song/330323/"]],
  ["なりたいガール",[["竹内サティフォ","ONIGAWARA","ONIGAWARA"],"https://www.uta-net.com/song/304258/"]],
  ["夏恋スコール",[["稲葉エミ","大畑拓也","大畑拓也"],"https://www.uta-net.com/song/320972/"]],
  ["恋椿",[["有馬えみり(GOLDTAIL)","michitomo","田中希(GOLDTAIL)"],"https://www.uta-net.com/song/330322/"]],
  ["To Do",[["NOBE","大隅知宇",""],"https://www.uta-net.com/song/295625/"]],
  ["君色ロード",[["CROWN POP","YAMA-Boo","伊藤ヒロシ"],"https://www.uta-net.com/song/312814/"]],
  ["DRINK TIME",[["竹内サティフォ","ONIGAWARA","ONIGAWARA"],"https://www.uta-net.com/song/330321/"]],
  ["応援SONG",[["村カワ基成","村カワ基成","村カワ基成"],"https://www.uta-net.com/song/330320/"]],
  ["NARIYAMANAI",[["竹内サティフォ","ONIGAWARA","ONIGAWARA"],"https://www.uta-net.com/song/304257/"]],
  ["僕らの証",[["こまつみえ","YAMA-Boo","伊藤ヒロシ"],"https://www.uta-net.com/song/322724/"]],
  ["ケセラセラっ!",[["NOBE","michitomo","佐々木侑太(GOLDTAIL)"],"https://www.uta-net.com/song/320971/"]],
  ["Wonder Shutter Chance!",[["稲葉エミ","高尾奏之介","高尾奏之介"],"https://www.uta-net.com/song/320970/"]],
  ["アンビバレント・ハイウェイ",[["児玉雨子","イイジマケン・おかだともなり","イイジマケン・おかだともなり"],"https://www.uta-net.com/song/312815/"]],
  ["踊れ!",[["田辺望","田辺望","田辺望"],"https://www.uta-net.com/song/304256/"]],
  ["Are You Ready To Shine?",[["alura・B swamp・Mikey","alura・B swamp・Mikey",""],"https://www.uta-net.com/song/295624/"]],
  ["横断歩道",[["児玉雨子","イイジマケン","B swamp"],"https://www.uta-net.com/song/295623/"]],
  ["スケジュール帳やめたの",[["児玉雨子","炭竃智弘","炭竃智弘"],"https://www.uta-net.com/song/287871/"]],
  ["告白とスニーカー",[["児玉雨子","炭竃智弘",""],"https://www.uta-net.com/song/287867/"]],
  ["POPPER TIME",[["イイジマケン","イイジマケン",""],"https://www.uta-net.com/song/287865/"]],
  ["Real×live",[["mayuge","YAMA-Boo",""],"https://www.uta-net.com/song/287864/"]],
  ["EGO×search",[["こまつみえ・mayuge","YAMA-Boo",""],"https://www.uta-net.com/song/287863/"]],
  ["Cheerful Butterfly",[["稲葉エミ","小川将基",""],"https://www.uta-net.com/song/287834/"]],
  ["Snowy*Shiny*day",[["稲葉エミ","高尾奏之介",""],"https://www.uta-net.com/song/287833/"]],
  ["またね",[["稲葉エミ","やしきん",""],"https://www.uta-net.com/song/287832/"]],
]) discographyCredits.get("crown-pop").set(title, credit);
if (!discographyCredits.has("ukka")) discographyCredits.set("ukka", new Map());
for (const [title, credit] of [
  ["それは月曜日の9時のように",[["竹内サティフォ","ONIGAWARA",""],"https://www.uta-net.com/song/265462/"]],
  ["AM0805の交差点",[["オーノカズナリ","藤田卓也",""],"https://www.uta-net.com/song/316838/"]],
  ["キラキラ",[["タケダナオキ","タケダナオキ",""],"https://www.uta-net.com/song/261129/"]],
  ["リンドバーグ",[["浅見北斗","浅見北斗",""],"https://www.uta-net.com/song/252335/"]],
  ["WINGS",[["DUFF・UnpRayable・オーノカズナリ","DUFF・UnpRayable",""],"https://www.uta-net.com/song/298666/"]],
  ["恋、いちばんめ",[["MICO・ヤマモトショウ","ヤマモトショウ",""],"https://www.uta-net.com/song/285328/"]],
  ["TOUTOI",[["Mitsuki Taneda","Yuzuru Kusugo","Yuzuru Kusugo"],"https://www.uta-net.com/song/367405/"]],
  ["Trip To The TKY",[["ササノマリイ","ササノマリイ","ササノマリイ"],"https://www.uta-net.com/song/370609/"]],
  ["Tokyo Landed Girl",[["Yuka Goto","WON AGAIN・Yuka Goto","WON AGAIN"],"https://www.uta-net.com/song/370608/"]],
  ["推≒恋",[["さとうもか","さとうもか","kiwano"],"https://www.uta-net.com/song/358093/"]],
  ["結び目",[["Misumi","Misumi","Misumi"],"https://www.uta-net.com/song/360265/"]],
  ["マリオネットガール",[["香椎モイミ","香椎モイミ","Moimi Kashii"],"https://www.uta-net.com/song/360830/"]],
  ["Overnight Rainbow",[["岩崎慧","岩崎慧","岩崎慧"],"https://www.uta-net.com/song/349056/"]],
  ["透明",[["yacco","tee tea","SHINTA"],"https://www.uta-net.com/song/350527/"]],
  ["マーマレード・フレイバー",[["永塚健登","徐賢眞","大沢圭一"],"https://www.uta-net.com/song/351849/"]],
  ["MORE!×3",[["ペンギンス・中村崇人・Mikey","ペンギンス・中村崇人・Mikey",""],"https://www.uta-net.com/song/311180/"]],
  ["ニューフィクション",[["理姫","たなしゅう・Satiee・p.e.t.",""],"https://www.uta-net.com/song/316837/"]],
  ["ファンファーレ",[["太田晴之","太田晴之",""],"https://www.uta-net.com/song/304175/"]],
  ["Shining City Lights",[["金子麻友美","金子麻友美・久下真音",""],"https://www.uta-net.com/song/304174/"]],
  ["ガールズナイト",[["太田晴之","太田晴之",""],"https://www.uta-net.com/song/304173/"]],
  ["Party goes on.",[["永塚健登","永塚健登",""],"https://www.uta-net.com/song/304172/"]],
  ["ウノ-ウノ",[["竹内サティフォ","ONIGAWARA",""],"https://www.uta-net.com/song/288927/"]],
  ["Poppin'love!!!",[["CLARABELL","CLARABELL",""],"https://www.uta-net.com/song/288926/"]],
  ["時間。光り輝く螺旋の球。",[["杉浦英治","藤田卓也",""],"https://www.uta-net.com/song/288925/"]],
  ["can't go back summer",[["ヤマモトショウ","永塚健登",""],"https://www.uta-net.com/song/275130/"]],
  ["帰れない!",[["ヤマモトショウ","太田晴之",""],"https://www.uta-net.com/song/262617/"]],
  ["214",[["sasakure.UK","sasakure.UK",""],"https://www.uta-net.com/song/263755/"]],
  ["Magik Melody",[["杉浦英治","杉浦英治",""],"https://www.uta-net.com/song/256477/"]],
  ["灼熱とアイスクリーム",[["kiila","ピオーネ",""],"https://www.uta-net.com/song/253120/"]],
  ["まわるまわるまわる",[["ヤマモトショウ","藤田卓也",""],"https://www.uta-net.com/song/255314/"]],
  ["おねがいよ",[["理姫","奥脇達也",""],"https://www.uta-net.com/song/258038/"]],
  ["グラジェネ",[["杉浦英治","太田晴之",""],"https://www.uta-net.com/song/259541/"]],
  ["ねぇ、ローファー。",[["鈴木健太朗","鈴木健太朗",""],"https://www.uta-net.com/song/267073/"]],
  ["さいしょのさいしょ",[["ヤマモトショウ","藤田卓也",""],"https://www.uta-net.com/song/268468/"]],
  ["せつないや",[["理姫","DUFF",""],"https://www.uta-net.com/song/273945/"]],
]) discographyCredits.get("ukka").set(title, credit);
if (!discographyCredits.has("rock-a-japonica")) discographyCredits.set("rock-a-japonica", new Map());
for (const [title, credit] of [
  ["WEE FIGHT OH!!!!",[["invisible manners","invisible manners","invisible manners"],"https://www.uta-net.com/song/202643/"]],
  ["ぶっちぎりデイズ!!",[["IMAKISASA","IMAKISASA","AWOKI"],"https://www.uta-net.com/song/240085/"]],
  ["わが輩は乙女である",[["宮下浩司","宮下浩司","Tom-H@ck"],"https://www.uta-net.com/song/211159/"]],
  ["全力大実験!",[["CHI-MEY","CHI-MEY","大久保友裕"],"https://www.uta-net.com/song/241889/"]],
  ["世直しタイムスリップ",[["杏窪彌(アンアミン)","杏窪彌(アンアミン)","長谷川智樹"],"https://www.uta-net.com/song/241888/"]],
  ["NEW CROWN",[["三浦康嗣(□□□)","三浦康嗣(□□□)","三浦康嗣"],"https://www.uta-net.com/song/241887/"]],
  ["神様になれるプログラム",[["前田甘露","植松芳裕","植松芳裕"],"https://www.uta-net.com/song/241886/"]],
  ["MUSIC FANTASY",[["CHI-MEY","CHI-MEY","大久保友裕"],"https://www.uta-net.com/song/220223/"]],
  ["魔法のスープ",[["小島麻由美、R・O・N","橋本由香利、R・O・N","橋本由香利"],"https://www.uta-net.com/song/220222/"]],
  ["腹!筋!録!",[["桑原永江","横山克","横山克"],"https://www.uta-net.com/song/220220/"]],
  ["独特道徳ドクトリン",[["invisible manners","invisible manners・J.S.Bach","invisible manners"],"https://www.uta-net.com/song/220219/"]],
  ["Saint Mental gift",[["只野菜摘","俊龍",""],"https://www.uta-net.com/song/263840/"]],
  ["MUGEN",[["ENJOY MUSIC CLUB・NaNa★MUSiC・津波幸平・大塚利恵・IMAKISASA・堀江晶太・ALI-KICK","ENJOY MUSIC CLUB・D&H・津波幸平・IMAKISASA・堀江晶太",""],"https://www.uta-net.com/song/260797/"]],
  ["最the高",[["杉坂天汰・KLOOZ","小川裕太郎","小川裕太郎"],"https://www.uta-net.com/song/253383/"]],
  ["記憶のサイズ",[["只野菜摘","藤田卓也","藤田卓也"],"https://www.uta-net.com/song/253382/"]],
  ["ダサくなきゃ信じない",[["金子麻友美","久下真音・金子麻友美","久下真音"],"https://www.uta-net.com/song/253381/"]],
  ["タコ感 ロッカジャポニカ",[["高田ひろお","小杉保夫","松坂康司"],"https://www.uta-net.com/song/253380/"]],
  ["忍者ナイン",[["砂守岳史 (未来古代楽団)","二木元太郎","二木元太郎"],"https://www.uta-net.com/song/220218/"]],
  ["ボクタチ、ワタシイロ",[["篠崎隆一","田村信二","百石元"],"https://www.uta-net.com/song/202641/"]],
]) discographyCredits.get("rock-a-japonica").set(title, credit);
if (!discographyCredits.has("hachimitsu-rocket")) discographyCredits.set("hachimitsu-rocket", new Map());
for (const [title, credit] of [
  ["ROCKET FUTURE",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/277766/"]],
  ["Yeehaw!",[["zopp","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/277765/"]],
  ["真夏ミッドナイト",[["渡辺拓也・Kohei by SIMONSAYZ","渡辺拓也",""],"https://www.uta-net.com/song/270647/"]],
  ["ザラメ・オシャベリ",[["児玉雨子","渡辺拓也",""],"https://www.uta-net.com/song/270648/"]],
  ["リトル*フラワーズ",[["橋本由利・eNu","橋本由利","橋本由利"],"https://www.uta-net.com/song/277764/"]],
  ["ある蒼い恋の物語",[["烏屋茶房","Powerless","Powerless"],"https://www.uta-net.com/song/277763/"]],
  ["NO ANSWER!",[["micco","渡辺未来","渡辺未来"],"https://www.uta-net.com/song/277762/"]],
  ["忠犬ハチ公",[["いしわたり淳治","コモリタミノル","コモリタミノル"],"https://www.uta-net.com/song/264917/"]],
  ["なかよしグループ",[["小西康陽","小西康陽","小西康陽"],"https://www.uta-net.com/song/264915/"]],
  ["千年ミラクル",[["許瑛子","千葉“naotyu-”直樹","千葉“naotyu-”直樹"],"https://www.uta-net.com/song/264914/"]],
  ["美味闘伝説ハッピー招拳",[["畑亜貴","設楽哲也","設楽哲也"],"https://www.uta-net.com/song/264916/"]],
  ["WHITE☆FIGHTERS",[["深川琴美","河田貴央",""],"https://www.uta-net.com/song/259537/"]],
  ["Naked Love",[["Yu-ki Kokubo","Kohei Yokono・Yu-ki Kokubo",""],"https://www.uta-net.com/song/259461/"]],
  ["かまわないさ",[["只野菜摘","NARASAKI",""],"https://www.uta-net.com/song/256306/"]],
  ["夜空にきらめく花",[["奥華子","川村結花","湯浅篤"],"https://www.uta-net.com/song/253547/"]],
  ["陰陽 -Yin Yang-",[["中村彼方","ゆよゆっぺ","ゆよゆっぺ"],"https://www.uta-net.com/song/253546/"]],
  ["おかしなわたしとはちみつのきみ",[["前山田健一","前山田健一","浅田将明"],"https://www.uta-net.com/song/245380/"]],
  ["バカイズム",[["zopp","AKIRASTAR","AKIRASTAR"],"https://www.uta-net.com/song/245379/"]],
  ["はちみつロケット ~黄金の七人~",[["zopp","馬飼野康二","生田真心"],"https://www.uta-net.com/song/245383/"]],
  ["放課後リフレイン",[["ツキダタダシ","ツキダタダシ","ツキダタダシ"],"https://www.uta-net.com/song/245382/"]],
  ["ハニートランポリン",[["畑亜貴","松坂康司","松坂康司"],"https://www.uta-net.com/song/245378/"]],
]) discographyCredits.get("hachimitsu-rocket").set(title, credit);
if (!discographyCredits.has("amefurasshi")) discographyCredits.set("amefurasshi", new Map());
for (const [title, credit] of [
  ["CTRL+Me",[["RYOQUCHA・真白あまね・りねあ。・abe Maria・HIMEN0・Kaho Masuda・SARVAL","RYOQUCHA・真白あまね・りねあ。・abe Maria・HIMEN0・Kaho Masuda・SARVAL",""],"https://www.uta-net.com/song/389005/"]],
  ["Love is love",[["sty","sty",""],"https://www.uta-net.com/song/327563/"]],
  ["WILD",[["sty","sty",""],"https://www.uta-net.com/song/373927/"]],
  ["Fly Out",[["sty","Dirty Orange・sty",""],"https://www.uta-net.com/song/335526/"]],
  ["メタモルフォーズ",[["MEG.ME","R・O・N",""],"https://www.uta-net.com/song/291122/"]],
  ["Rain Makers!!",[["宮崎誠","宮崎誠",""],"https://www.uta-net.com/song/285850/"]],
  ["グロウアップ・マイ・ハート",[["eNu","馬渕直純",""],"https://www.uta-net.com/song/285852/"]],
  ["Don't stop the music",[["sty","sty・Mitsu.J",""],"https://www.uta-net.com/song/373928/"]],
  ["Sweetie, Lovely, Yummy",[["sty","sty",""],"https://www.uta-net.com/song/370090/"]],
  ["Love love love",[["sty","sty",""],"https://www.uta-net.com/song/373926/"]],
  ["差し出された手をあの時握ってたら運命変わってたかな?",[["沖理恵子","家原正樹・小久保祐希",""],"https://www.uta-net.com/song/285847/"]],
  ["差し出された手をあの時握ってたら運命変わってたかな",[["沖理恵子","家原正樹・小久保祐希",""],"https://www.uta-net.com/song/285847/"]],
  ["Sneaker's Delight",[["久保田真悟(Jazzin'park)・栗原暁(Jazzin'park)","久保田真悟(Jazzin'park)・栗原暁(Jazzin'park)",""],"https://www.uta-net.com/song/349424/"]],
  ["Sneaker's Delight (AMEFURASSHI version)",[["久保田真悟(Jazzin'park)・栗原暁(Jazzin'park)","久保田真悟(Jazzin'park)・栗原暁(Jazzin'park)","久保田真悟(Jazzin'park)・栗原暁(Jazzin'park)"],"https://www.uta-net.com/song/349424/"]],
  ["Colors",[["AMEFURASSHI・Kyte","Dirty Orange・Mitsu.J",""],"https://www.uta-net.com/song/349047/"]],
  ["Batabata Morning",[["MOMONADY","KORANG-E・ELIXIR",""],"https://www.uta-net.com/song/335525/"]],
  ["Blow Your mind",[["sty","sty",""],"https://www.uta-net.com/song/339882/"]],
  ["Blow Your Mind",[["sty","sty",""],"https://www.uta-net.com/song/339882/"]],
  ["Tongue Twister",[["SHOW・MOMONADY","Dirty Orange・SHOW",""],"https://www.uta-net.com/song/339879/"]],
  ["グラデーション",[["SHOW","SHOW","SHOW"],"https://www.uta-net.com/song/324183/"]],
  ["One More Time",[["MOMONADY","Neckwav・Mikax・jinheo・MOMONADY",""],"https://www.uta-net.com/song/339881/"]],
  ["Magic of love",[["MOMONADY","KORANG-E・ODD-CAT",""],"https://www.uta-net.com/song/339880/"]],
  ["Staring at You",[["藤田卓也","藤田卓也",""],"https://www.uta-net.com/song/299396/"]],
  ["ハイ・カラー・ラッシュ",[["烏屋茶房","Powerless",""],"https://www.uta-net.com/song/285845/"]],
  ["轟音",[["MAKKA","MAKKA",""],"https://www.uta-net.com/song/285853/"]],
  ["月並みファンタジー",[["HASEGAWA","Huge M",""],"https://www.uta-net.com/song/285842/"]],
  ["Dark Face",[["渡辺和紀","渡辺和紀",""],"https://www.uta-net.com/song/285851/"]],
  ["ミクロコスモス・マクロコスモス",[["只野菜摘","Kyota.",""],"https://www.uta-net.com/song/285854/"]],
  ["雑踏の中で",[["藤田卓也","藤田卓也",""],"https://www.uta-net.com/song/291130/"]],
  ["Over the rainbow",[["宮崎誠","宮崎誠",""],"https://www.uta-net.com/song/285848/"]],
  ["STATEMENT",[["藤田卓也","藤田卓也",""],"https://www.uta-net.com/song/285843/"]],
  ["明後日の方向へ走れ",[["藤田卓也","藤田卓也",""],"https://www.uta-net.com/song/285849/"]],
  ["フロムレター",[["eNu","馬渕直純",""],"https://www.uta-net.com/song/285844/"]],
  ["アダムスキーじいさん~ハムとみかん~",[["田形美喜子","松倉サオリ",""],"https://www.uta-net.com/song/285846/"]],
]) discographyCredits.get("amefurasshi").set(title, credit);
if (!discographyCredits.has("bolt")) discographyCredits.set("bolt", new Map());
for (const [title, credit] of [
  ["Accent",[["invisible manners(平山大介・福山整)","invisible manners(平山大介・福山整)","長谷川大介(SUPA LOVE)"],"https://www.uta-net.com/song/328608/"]],
  ["風を抱きしめて",[["Misaki","Misaki","SpecialThanks"],"https://www.uta-net.com/song/329688/"]],
  ["Make Up",[["haruka","Hold Out Hope","Hold Out Hope"],"https://www.uta-net.com/song/329689/"]],
  ["One Life",[["織田","織田","織田"],"https://www.uta-net.com/song/322744/"]],
  ["BY MY SIDE",[["haruka","Hold Out Hope","Hold Out Hope"],"https://www.uta-net.com/song/322049/"]],
  ["New Day Rising",[["どついたるねん","どついたるねん","どついたるねん"],"https://www.uta-net.com/song/321504/"]],
  ["D.T.F.",[["w-shun","KNOCK OUT MONKEY","KNOCK OUT MONKEY"],"https://www.uta-net.com/song/322743/"]],
  ["夜を抜け出して",[["小林辰也","小林辰也","BACK LIFT"],"https://www.uta-net.com/song/322742/"]],
  ["雨のち晴れ",[["開花俊介","開花俊介","開花俊介"],"https://www.uta-net.com/song/322741/"]],
  ["夕日の後の夜に",[["開花俊介・小山哉枝","開花俊介",""],"https://www.uta-net.com/song/304901/"]],
  ["淡い空",[["雪沢実花","開花俊介","開花俊介"],"https://www.uta-net.com/song/294957/"]],
  ["Don't Blink",[["Jose(TOTALFAT)","Jose(TOTALFAT)","TOTALFAT"],"https://www.uta-net.com/song/294958/"]],
  ["More Fantastic",[["クボナオキ","クボナオキ",""],"https://www.uta-net.com/song/310591/"]],
  ["Reborn",[["haruka","Hold Out Hope","Hold Out Hope"],"https://www.uta-net.com/song/311967/"]],
  ["ここから",[["藤田卓也","藤田卓也",""],"https://www.uta-net.com/song/287905/"]],
  ["ここから (ALBUM ver.)",[["藤田卓也","藤田卓也",""],"https://www.uta-net.com/song/287905/"]],
  ["星が降る街",[["安野勇太","安野勇太",""],"https://www.uta-net.com/song/273187/"]],
  ["夜更けのプロローグ",[["磯部正文","磯部正文",""],"https://www.uta-net.com/song/273186/"]],
]) discographyCredits.get("bolt").set(title, credit);
if (!discographyCredits.has("lumiunion")) discographyCredits.set("lumiunion", new Map());
for (const [title, credit] of [
  ["ナツコイ前線",[["YAMATSU","YAMATSU",""],"https://www.uta-net.com/song/380236/"]],
  ["We are the One",[["長谷川大介","長谷川大介",""],"https://www.uta-net.com/song/377249/"]],
  ["バディ・フィルム",[["tobiko","津波幸平","津波幸平"],"https://www.uta-net.com/song/364708/"]],
  ["二十歳",[["矢吹香那","矢吹香那","前口ワタル"],"https://www.uta-net.com/song/364706/"]],
  ["またキミと。",[["仲智唯・chalaza","野中“まさ”雄一",""],"https://www.uta-net.com/song/294320/"]],
  ["桜流し",[["只野菜摘","久下真音","久下真音"],"https://www.uta-net.com/song/338293/"]],
  ["ほれ、あいべ!",[["うらん","菊谷知樹","菊谷知樹"],"https://www.uta-net.com/song/314855/"]],
  ["いつかまた浪江の空を",[["牛来美佳・山本加津彦","山本加津彦","山本加津彦"],"https://www.uta-net.com/song/314853/"]],
  ["つながる、ウンメイ",[["こだまさおり","ツカダタカシゲ(Wee's)・杉坂天汰(Wee's)",""],"https://www.uta-net.com/song/294321/"]],
]) discographyCredits.get("lumiunion").set(title, credit);
if (!discographyCredits.has("re-ge")) discographyCredits.set("re-ge", new Map());
for (const [title, credit] of [
  ["Snow halation",[["畑亜貴","山田高弘","中西亮輔"],"https://www.uta-net.com/song/404354/"]],
  ["青の行方",[["渡辺拓也","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/402760/"]],
  ["どこにいても絶対君を見つけるよ",[["畑亜貴","山口朗彦","山口朗彦"],"https://www.uta-net.com/song/400138/"]],
  ["青春始めませんか？",[["Masafumi Okamoto","Masafumi Okamoto","Masafumi Okamoto"],"https://www.uta-net.com/song/401306/"]],
  ["KIRA dancing LALA dancing",[["畑亜貴","渡辺翔","渡辺拓也"],"https://www.uta-net.com/song/401305/"]],
  ["トリシマリィラリラ・パリィラリラ",[["畑亜貴","スウィーティー白木・澁木風馬","澁木風馬"],"https://www.uta-net.com/song/401304/"]],
  ["STARS, START!",[["畑亜貴","広川恵一",""],"https://www.uta-net.com/song/401303/"]],
  ["君の隣になれたら",[["Masafumi Okamoto","Masafumi Okamoto","Masafumi Okamoto"],"https://www.uta-net.com/song/397461/"]],
  ["夏の栞",[["柴崎あゆみ","井口イチロウ","井口イチロウ"],"https://www.uta-net.com/song/398527/"]],
  ["スペクタクルサマー",[["真崎エリカ","YU-JIN・SHIN","YU-JIN・SHIN"],"https://www.uta-net.com/song/396302/"]],
  ["ひらりワンピース",[["YUKINOS","大濱徹","菊池博人"],"https://www.uta-net.com/song/395126/"]],
]) discographyCredits.get("re-ge").set(title, credit);
if (!discographyCredits.has("bullettrain")) discographyCredits.set("bullettrain", new Map());
for (const [title, credit] of [
  ["エトランス・フィーバー",[["K2DN.","K2DN.","大久保薫"],"https://www.uta-net.com/song/400652/"]],
  ["Next To Ya",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/403928/"]],
  ["STAY GOLD",[["Toru Ishikawa・あいみベイダー・NoQ・新井弘毅","Toru Ishikawa","Toru Ishikawa・SILLY TEMBA"],"https://www.uta-net.com/song/403927/"]],
  ["Seventh Heaven",[["zopp・Alan de boo・福田初・Yossy16・本田正樹","zopp・Alan de boo・福田初・Yossy16・本田正樹","Alan de Boo"],"https://www.uta-net.com/song/217363/"]],
  ["Signal",[["川副克弥","川副克弥",""],"https://www.uta-net.com/song/176535/"]],
  ["need you",[["Nameless A.K.A NL・白井裕紀.","Nameless aka NL","Nameless A.K.A N.L"],"https://www.uta-net.com/song/258719/"]],
  ["FLASHBACK",[["河合英嗣","山口朗彦","山口朗彦"],"https://www.uta-net.com/song/195884/"]],
  ["Love again",[["TETSUYA KOMURO・MARC","TETSUYA KOMURO",""],"https://www.uta-net.com/song/199548/"]],
  ["POLICEMEN",[["SHIBU","SHIBU","SHIBU"],"https://www.uta-net.com/song/195886/"]],
  ["ガチ夢中!",[["新井弘毅・GAKU","新井弘毅・GAKU","新井弘毅・GAKU・キャサリン"],"https://www.uta-net.com/song/392775/"]],
  ["OVER DRIVE",[["喜介","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/203775/"]],
  ["Hey Hey Hey",[["A-dream・Dr.Swing・Chevy Legato・Sweep","A-dream・Dr.Swing・Chevy Legato・Sweep",""],"https://www.uta-net.com/song/268356/"]],
  ["HOPE STEP JUMP",[["PA-NON","Alan de Boo","Alan de Boo"],"https://www.uta-net.com/song/193976/"]],
  ["Never Mine",[["MAKKA(SUPA LOVE)","江上浩太郎(SUPA LOVE)・Justin Moretz(SUPA LOVE)",""],"https://www.uta-net.com/song/292881/"]],
  ["Secret Invitation",[["岡田一成","SILLY TEMBA・岡田一成","SILLY TEMBA"],"https://www.uta-net.com/song/397405/"]],
  ["C'est la vie",[["藤原優樹","平田祥一郎","平田祥一郎"],"https://www.uta-net.com/song/390990/"]],
  ["POKER FACE",[["ERECA","pw.a・ERECA",""],"https://www.uta-net.com/song/388733/"]],
  ["Revival Love",[["水野良樹","水野良樹",""],"https://www.uta-net.com/song/276974/"]],
  ["Clap Our Hands!",[["ヒゲドライバー","ヒゲドライバー","ヒゲドライバー"],"https://www.uta-net.com/song/217356/"]],
  ["Winter Show",[["ロマンス倶楽部","ロマンス倶楽部",""],"https://www.uta-net.com/song/294696/"]],
  ["You Don't Care",[["心之助・Chevy Legato","Chevy Legato・ES-PLANT","ES-PLANT・Chevy Legato"],"https://www.uta-net.com/song/310445/"]],
  ["One/O Signal",[["近藤圭一","近藤圭一","近藤圭一"],"https://www.uta-net.com/song/193974/"]],
  ["REAL",[["Kyosuke Yamanaka","SILLY TEMBA・Kyosuke Yamanaka","SILLY TEMBA"],"https://www.uta-net.com/song/383992/"]],
  ["Kura☆Kura",[["SHIBU","SHIBU","h-wonder"],"https://www.uta-net.com/song/247228/"]],
  ["Drawイッパツ!",[["KOUGA・Yuichi Harada","KOUGA・Yuichi Harada","KOUGA・Yuichi Harada"],"https://www.uta-net.com/song/268902/"]],
  ["Drawイッパツ！",[["KOUGA・Yuichi Harada","KOUGA・Yuichi Harada","KOUGA・Yuichi Harada"],"https://www.uta-net.com/song/268902/"]],
  ["Jesus",[["ロマンス倶楽部","ロマンス倶楽部","ロマンス倶楽部"],"https://www.uta-net.com/song/253605/"]],
  ["What's up!?",[["ヒゲドライバー","ヒゲドライバー","竹上良成・安岡洋一郎"],"https://www.uta-net.com/song/295403/"]],
  ["What’s up!?",[["ヒゲドライバー","ヒゲドライバー","竹上良成・安岡洋一郎"],"https://www.uta-net.com/song/295403/"]],
  ["EVE",[["岡田一成","SILLY TEMBA・岡田一成","SILLY TEMBA"],"https://www.uta-net.com/song/377939/"]],
  ["踊ライナー",[["tepe","TeddyLoid・tepe","TeddyLoid・tepe"],"https://www.uta-net.com/song/372519/"]],
  ["キャラメルハート",[["玉谷友輝","WON AGAIN・玉谷友輝","浪岡真太郎"],"https://www.uta-net.com/song/372518/"]],
  ["メタルなかよし",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/371928/"]],
  ["Velvet Venom",[["諸見里修","諸見里修","挾間美帆"],"https://www.uta-net.com/song/372517/"]],
  ["Big Ta-Da!",[["ロマンス倶楽部","ロマンス倶楽部","ロマンス倶楽部"],"https://www.uta-net.com/song/372516/"]],
  ["Ready?",[["FURUTA","FURUTA・畠舎聖悟","pw.a"],"https://www.uta-net.com/song/372515/"]],
  ["UNKNOWN...",[["IE-MON","MUSOH・IE-MON・DX ISHII","D&H・DX ISHII"],"https://www.uta-net.com/song/233185/"]],
  ["UNKNOWN…",[["IE-MON","MUSOH・IE-MON・DX ISHII","D&H・DX ISHII"],"https://www.uta-net.com/song/233185/"]],
  ["On & On",[["ロマンス倶楽部","ロマンス倶楽部","ロマンス倶楽部"],"https://www.uta-net.com/song/277343/"]],
  ["Shake body",[["川副克弥","川副克弥",""],"https://www.uta-net.com/song/195881/"]],
  ["Fantasista",[["ロマンス倶楽部","ロマンス倶楽部","ロマンス倶楽部"],"https://www.uta-net.com/song/295404/"]],
  ["panipani",[["岡部波音","岡部波音",""],"https://www.uta-net.com/song/195879/"]],
  ["Four Seasons",[["IE-MON","Brad.K・IE-MON・DJ ISHII","DX ISHII"],"https://www.uta-net.com/song/268899/"]],
  ["Body Rock",[["EMI K. Lynn・Chevy Legato","ロマンス倶楽部","ロマンス倶楽部"],"https://www.uta-net.com/song/277345/"]],
  ["Yell",[["多田慎也","渡辺拓也・多田慎也","渡辺拓也"],"https://www.uta-net.com/song/203776/"]],
  ["BakaBakka",[["Pieru・chloe","Pieru","Pieru"],"https://www.uta-net.com/song/326131/"]],
  ["Steal a Kiss",[["岡田一成","SILLY TEMBA・岡田一成","SILLY TEMBA"],"https://www.uta-net.com/song/353200/"]],
  ["MEMORIAる",[["山崎あおい","Jay Hong・Tae Mu","MADLEMON・重永亮介"],"https://www.uta-net.com/song/353199/"]],
  ["Love Song",[["MEG.ME","youth case","youth case"],"https://www.uta-net.com/song/353198/"]],
  ["ジュブナイラー",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/352776/"]],
  ["Spice",[["YU-G","Ryu・YU-G","Ryu"],"https://www.uta-net.com/song/353197/"]],
  ["星屑のダンスフロア",[["渡辺拓也","渡辺拓也","MADLEMON"],"https://www.uta-net.com/song/353196/"]],
  ["Countdown",[["Yuka Niiyama・pw.a","pw.a・Yuka Niiyama","pw.a"],"https://www.uta-net.com/song/353195/"]],
  ["Party Maker",[["IE-MON","MUSOH・IE-MON・DX ISHII","DX ISHII"],"https://www.uta-net.com/song/246907/"]],
  ["Secret Express",[["フジノタカフミ","フジノタカフミ",""],"https://www.uta-net.com/song/195880/"]],
  ["Synchronism",[["古屋真","SiZK(Wee's Inc.)・Stephen McNair","SiZK"],"https://www.uta-net.com/song/203773/"]],
  ["We Can Do It!",[["吉岡大志","吉岡大志","吉岡大志"],"https://www.uta-net.com/song/165355/"]],
  ["Re-TRAIN",[["SHIBU","SHIBU","SHIBU"],"https://www.uta-net.com/song/326129/"]],
  ["My Buddy",[["ロマンス倶楽部・坂井竜二","DogP","DogP・ロマンス倶楽部"],"https://www.uta-net.com/song/233187/"]],
  ["Burn!",[["Kenji Kabashima","Kenji Kabashima・APAZZI","APAZZI"],"https://www.uta-net.com/song/176502/"]],
  ["Burn！",[["Kenji Kabashima","Kenji Kabashima・APAZZI","APAZZI"],"https://www.uta-net.com/song/176502/"]],
  ["NEW WORLD",[["MADLEMON","MADLEMON","MADLEMON"],"https://www.uta-net.com/song/330075/"]],
  ["宇宙ドライブ",[["chloe","MADLEMON","MADLEMON"],"https://www.uta-net.com/song/326132/"]],
  ["宇宙ドライブ",[["chloe","MADLEMON","MADLEMON"],"https://www.uta-net.com/song/326132/"]],
  ["超ネバギバDANCE",[["ロマンス倶楽部","ロマンス倶楽部","ロマンス倶楽部"],"https://www.uta-net.com/song/228271/"]],
  ["Cead Mile Failte",[["KOMU・Irodori Kaoru","Powerless","Powerless"],"https://www.uta-net.com/song/310450/"]],
  ["Feel the light",[["A-dream・Dr.SWING","A-dream・Dr.SWING","A-dream・Dr.SWING"],"https://www.uta-net.com/song/246906/"]],
  ["Snow break",[["SHIKATA","SHIKATA・KAY","KAY"],"https://www.uta-net.com/song/247227/"]],
  ["Sweet Bell",[["DX ISHII","Mahoney・押田誠","江上浩太郎・Justin Moretz"],"https://www.uta-net.com/song/277344/"]],
  ["颯爽とハローマイラヴ",[["ムラマサヒロキ","ムラマサヒロキ","ムラマサヒロキ"],"https://www.uta-net.com/song/326130/"]],
  ["颯爽とハローマイラヴ",[["ムラマサヒロキ","ムラマサヒロキ","ムラマサヒロキ"],"https://www.uta-net.com/song/326130/"]],
  ["超えてアバンチュール",[["浅野尚志","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/217362/"]],
  ["バッタマン",[["前山田健一","前山田健一","Jockie“MASTA BASS”Suama"],"https://www.uta-net.com/song/188507/"]],
  ["Dance Dance Dancing!",[["Ariel 未来・reina・ES-PLANT・Bee Goodman","Ariel 未来・reina・ES-PLANT・A-dream・Bee Goodman","A-dream・ES-PLANT"],"https://www.uta-net.com/song/310447/"]],
  ["Dance Dance Dancing！",[["Ariel 未来・reina・ES-PLANT・Bee Goodman","Ariel 未来・reina・ES-PLANT・A-dream・Bee Goodman","A-dream・ES-PLANT"],"https://www.uta-net.com/song/310447/"]],
  ["走れ!!!!超特急",[["Naoki Itai・B.H","Naoki Itai・B.H","Naoki Itai"],"https://www.uta-net.com/song/247229/"]],
  ["激おこスティックファイナリアリティぷんぷんドリームわ～るど",[["K2DN・shodagegege","K2DN","K2DN."],"https://www.uta-net.com/song/268900/"]],
  ["激おこスティックファイナリアリティぷんぷんドリームわ~るど",[["K2DN・shodagegege","K2DN","K2DN."],"https://www.uta-net.com/song/268900/"]],
  ["浮つきWAVES",[["ロマンス倶楽部","ロマンス倶楽部","ロマンス倶楽部"],"https://www.uta-net.com/song/233186/"]],
  ["No.1",[["鈴木伸嘉","鈴木伸嘉","鈴木伸嘉"],"https://www.uta-net.com/song/247230/"]],
  ["fanfare",[["喜介","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/193975/"]],
  ["Before Dawn",[["Kaneko Mayumi","Park Woo Sung","Kaneko Mayumi"],"https://www.uta-net.com/song/268901/"]],
  ["Beasty Spider",[["EMI K. Lynn・Kazuto Narumi","JukeBoxFriday","JukeBoxFriday"],"https://www.uta-net.com/song/217360/"]],
  ["a kind of love",[["MEG.ME","KOUGA",""],"https://www.uta-net.com/song/246908/"]],
  ["Lesson Ⅱ",[["Yuka Niiyama・pw.a","pw.a・Yuka Niiyama","MADLEMON"],"https://www.uta-net.com/song/344086/"]],
  ["Summer love",[["月丘りあ子(SUPA LOVE)","近藤圭一(SUPA LOVE)","近藤圭一"],"https://www.uta-net.com/song/188506/"]],
  ["Call My Name",[["Kanata Okajima・Carlos K","Carlos K・Kanata Okajima・Naoki Itai","Naoki Itai"],"https://www.uta-net.com/song/337908/"]],
  ["MORA MORA",[["Aimi Vader","INFX・NONE・Aden K.","INFX・MADLEMON"],"https://www.uta-net.com/song/334562/"]],
  ["KNOCK U DOWN",[["her0ism・TSINGTAO・Ryo Ito","her0ism・TSINGTAO・Ryo Ito",""],"https://www.uta-net.com/song/334561/"]],
  ["Thinking of You",[["Monster No.9・Hyung Shin・Jay Hong・Kentaro・Aoi Yamazaki・Ryo Ito","Monster No.9・Hyung Shin・Jay Hong・Kentaro・Ryo Ito",""],"https://www.uta-net.com/song/334560/"]],
  ["シャンディ",[["RIKE・Aimi Vader","INFX・koshin","INFX・MADLEMON"],"https://www.uta-net.com/song/333792/"]],
  ["Winning Run",[["LASTorder","LASTorder","LASTorder"],"https://www.uta-net.com/song/334559/"]],
  ["ラキラキ",[["Tomoki Tamatani","Masaki Tomiyama・Kazunari Okada・Tomoki Tamatani","Masaki Tomiyama"],"https://www.uta-net.com/song/334558/"]],
  ["Typhoon",[["Ucca-Laugh・pw.a","pw.a・Ucca-Laugh","pw.a"],"https://www.uta-net.com/song/334557/"]],
  ["Together As One",[["PENGUINS・Ryo Noguchi・Shun Sakaguchi・Ryo Ito","PENGUINS・Ryo Noguchi・Shun Sakaguchi・Ryo Ito","Ryo Noguchi"],"https://www.uta-net.com/song/334556/"]],
  ["君と、奏で",[["KOH","KOH",""],"https://www.uta-net.com/song/334555/"]],
  ["きみとシンギュラリティ",[["KOTONOHOUSE","KOTONOHOUSE",""],"https://www.uta-net.com/song/326128/"]],
  ["Magnifique",[["ケリー・大智","大智・原田峻輔","原田峻輔"],"https://www.uta-net.com/song/310452/"]],
  ["Table Manners",[["岡部波音","岡部波音",""],"https://www.uta-net.com/song/285944/"]],
  ["霖雨",[["俵頭ちさき","田尻友之(note native)・本澤尚之","Ryo Fujita"],"https://www.uta-net.com/song/258717/"]],
  ["Добрый день",[["ES-PLANT・Chevy Legato","ES-PLANT・Chevy Legato・Bee Goodman","ES-PLANT・Bee Goodman"],"https://www.uta-net.com/song/310453/"]],
  ["Time of GOLD",[["DX ISHII","Dr.Swing・Chevy Legato・Sweep","Chevy Legato・Dr.Swing"],"https://www.uta-net.com/song/258712/"]],
  ["Keyword",[["生田真心","立山秋航","立山秋航"],"https://www.uta-net.com/song/165350/"]],
  ["Te quiero mucho",[["本田光史郎","本田光史郎","本田光史郎"],"https://www.uta-net.com/song/310446/"]],
  ["ウサギミック",[["森若香織","照和ポテト","高橋亮人"],"https://www.uta-net.com/song/321953/"]],
  ["クレッシェンド",[["超特急・村野直球・犬太郎・Kaz Kuwamura","犬太郎・Kaz Kuwamura",""],"https://www.uta-net.com/song/319956/"]],
  ["Yodelic Fire",[["ロマンス倶楽部","ロマンス倶楽部","ロマンス倶楽部"],"https://www.uta-net.com/song/310456/"]],
  ["Sonrisa",[["松原さらり","南田健吾","南田健吾"],"https://www.uta-net.com/song/310455/"]],
  ["Chill out＠JP",[["TATSUNE","原一博","原一博"],"https://www.uta-net.com/song/310451/"]],
  ["Chill out@JP",[["TATSUNE","原一博","原一博"],"https://www.uta-net.com/song/310451/"]],
  ["CARNAVAL",[["浅利進吾","浅利進吾",""],"https://www.uta-net.com/song/305637/"]],
  ["大大大地",[["corin.","corin.","corin."],"https://www.uta-net.com/song/310449/"]],
  ["Holtasoley",[["ヒゲドライバー","ヒゲドライバー","佐々木博史"],"https://www.uta-net.com/song/310448/"]],
  ["Asayake",[["園田健太郎","園田健太郎",""],"https://www.uta-net.com/song/293899/"]],
  ["キズナアルゴリズム",[["MiGi-KiKi","金井奏馬",""],"https://www.uta-net.com/song/294986/"]],
  ["Dear My グッバイ",[["m.shimaya","金井奏馬",""],"https://www.uta-net.com/song/288952/"]],
  ["#いいね",[["OiCHAN","OiCHAN",""],"https://www.uta-net.com/song/285129/"]],
  ["Don’t Stop 恋",[["ロマンス倶楽部","庄田ゲゲゲ・照和ポテト",""],"https://www.uta-net.com/song/276121/"]],
  ["Don't Stop 恋",[["ロマンス倶楽部","庄田ゲゲゲ・照和ポテト",""],"https://www.uta-net.com/song/276121/"]],
  ["Stand up",[["GROUND-LINE・gb","GROUND-LINE","GROUND-LINE"],"https://www.uta-net.com/song/286369/"]],
  ["Peace of LOVE",[["KOUGA","KOUGA","吉岡たく"],"https://www.uta-net.com/song/217358/"]],
  ["My Answer",[["yumieda takumi","川島有真",""],"https://www.uta-net.com/song/293668/"]],
  ["So Crazy",[["KOMU","SHIBU",""],"https://www.uta-net.com/song/293339/"]],
  ["凱歌",[["スワンキーハル・松崎泰之","Hyd Lunch",""],"https://www.uta-net.com/song/293162/"]],
  ["Jasper",[["白井裕紀・大橋莉子(SUPA LOVE)","大橋莉子(SUPA LOVE)",""],"https://www.uta-net.com/song/292530/"]],
  ["PUMP ME UP",[["サイサキ","MUTEKI DEAD SNAKE","MEG.ME"],"https://www.uta-net.com/song/258715/"]],
  ["Full moon",[["issei・Jua","Richard Alan・issei","Richard Aran"],"https://www.uta-net.com/song/258716/"]],
  ["Drive on week",[["オオヤギヒロオ","大久保薫","大久保薫"],"https://www.uta-net.com/song/195885/"]],
  ["Whiteout",[["坂井竜二・Mari-Joe","鈴木盛広","菱川亜希"],"https://www.uta-net.com/song/217359/"]],
  ["超特急です!!!!!!!!",[["ユースケ","ユースケ",""],"https://www.uta-net.com/song/259205/"]],
  ["超特急です!!!!!!!! (AL ver.)",[["ユースケ","ユースケ",""],"https://www.uta-net.com/song/259205/"]],
  ["Fashion",[["田尻知之(note native)・本澤尚之","田尻知之(note native)・本澤尚之","田尻知之・本澤尚之"],"https://www.uta-net.com/song/253603/"]],
  ["LIBIDO",[["白井裕紀","Yippee","山原一浩"],"https://www.uta-net.com/song/217361/"]],
  ["8号車との歌",[["ユースケ","ユースケ","KOUGA"],"https://www.uta-net.com/song/258713/"]],
  ["Make it hot!",[["フジノタカフミ","楊慶豪","楊慶豪"],"https://www.uta-net.com/song/165351/"]],
  ["Make it hot！",[["フジノタカフミ","楊慶豪","楊慶豪"],"https://www.uta-net.com/song/165351/"]],
  ["refrain",[["岡部波音","岡部波音","岡部波音"],"https://www.uta-net.com/song/247231/"]],
  ["Play Back",[["syowa potato・Tomoki Okazawa","Tomoki Okazawa","Keisuke Yamasaki"],"https://www.uta-net.com/song/268898/"]],
  ["TAXI",[["IE-MON","Xisco・IE-MON","Xisco"],"https://www.uta-net.com/song/268897/"]],
  ["小さな光",[["SHOHEI","SHOHEI","Takashige Tsukada・MARKIE"],"https://www.uta-net.com/song/268896/"]],
  ["You know, I know",[["KOUGA・原田雄一","KOUGA・原田雄一","SiZK"],"https://www.uta-net.com/song/258714/"]],
  ["COMP!!COMP!!COMP!!",[["Naoki Itai・B.H","Naoki Itai・B.H","Naoki Itai"],"https://www.uta-net.com/song/247232/"]],
  ["ソレイユ",[["高田漣","高田漣",""],"https://www.uta-net.com/song/263268/"]],
  ["Pretty Girl",[["渡辺未来","渡辺未来","渡辺未来"],"https://www.uta-net.com/song/247233/"]],
  ["One Life",[["SHIBU","SHIBU",""],"https://www.uta-net.com/song/176534/"]],
  ["Turn Up",[["Kenji Kabashima(Wee's Inc.)","BAGUZERO(Wee's Inc.)・Kenji Kabashima(Wee's Inc.)","BAGUZERO"],"https://www.uta-net.com/song/203774/"]],
  ["Rush Hour",[["岡部波音","岡部波音","岡部波音"],"https://www.uta-net.com/song/165353/"]],
  ["up to you",[["古屋真・浅利進吾","浅利進吾","佐々木望"],"https://www.uta-net.com/song/253604/"]],
  ["スターダストLOVE TRAIN",[["Tetsuya Komuro","Tetsuya Komuro","小室哲哉"],"https://www.uta-net.com/song/188508/"]],
  ["スターダスト LOVE TRAIN",[["Tetsuya Komuro","Tetsuya Komuro","小室哲哉"],"https://www.uta-net.com/song/188508/"]],
  ["Always You",[["MEG.ME・KOUGA","KOUGA","生田真心"],"https://www.uta-net.com/song/217355/"]],
  ["Always you",[["MEG.ME・KOUGA","KOUGA","生田真心"],"https://www.uta-net.com/song/217355/"]],
  ["What’s going on ?",[["渡辺未来","渡辺未来",""],"https://www.uta-net.com/song/176542/"]],
]) discographyCredits.get("bullettrain").set(title, credit);
if (!discographyCredits.has("milk")) discographyCredits.set("milk", new Map());
for (const [title, credit] of [
  ["好きすぎて滅!",[["MUTEKI DEAD SNAKE","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/382208/"]],
  ["爆裂愛しすぎて滅!(Crazy Mashup by TeddyLoid)",[["MUTEKI DEAD SNAKE・浅野尚志","浅野尚志","TeddyLoid"],"https://www.uta-net.com/song/401532/"]],
  ["ザッツ!超常",[["山崎あおい","山崎あおい","炭竃智弘"],"https://www.uta-net.com/song/401017/"]],
  ["時空超えてユニバース",[["MUTEKI DEAD SNAKE","浅野尚志","浅野尚志"],"https://www.uta-net.com/song/398415/"]],
  ["You!Joy!Parade!",[["玉谷友輝","玉谷友輝・花村智志","花村智志"],"https://www.uta-net.com/song/396299/"]],
  ["Don’t let me down!",[["玉谷友輝・YUUKI SANO・oni","oni・玉谷友輝・YUUKI SANO","oni"],"https://www.uta-net.com/song/399109/"]],
  ["Don't let me down!",[["玉谷友輝・YUUKI SANO・oni","oni・玉谷友輝・YUUKI SANO","oni"],"https://www.uta-net.com/song/399109/"]],
  ["アイドルパワー",[["渡辺拓也","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/392208/"]],
  ["僕のすべては君のもの",[["YUUKI SANO","YUUKI SANO・Kyosuke Yamanaka","Kyosuke Yamanaka"],"https://www.uta-net.com/song/399108/"]],
  ["アオノオト",[["渡辺拓也","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/376016/"]],
  ["おもちゃのつるぎ",[["前田甘露","ヤナガワタカオ","ヤナガワタカオ"],"https://www.uta-net.com/song/376014/"]],
  ["チラチLOVE",[["藤原優樹","塩原大貴","塩原大貴"],"https://www.uta-net.com/song/376015/"]],
  ["wan",[["ケンモチヒデフミ","TomoLow",""],"https://www.uta-net.com/song/374963/"]],
  ["エビバディグッジョブ!",[["松原さらり","田中俊亮","田中俊亮"],"https://www.uta-net.com/song/361489/"]],
  ["give you",[["木葉あいり","岡澤知輝","山﨑佳祐"],"https://www.uta-net.com/song/362140/"]],
  ["Message",[["MUSOH","MUSOH・Masaki Tomiyama","Masaki Tomiyama"],"https://www.uta-net.com/song/362141/"]],
  ["Bad Liar",[["深川琴美","渡辺未来","渡辺未来"],"https://www.uta-net.com/song/354453/"]],
  ["Sparkle",[["大橋ちっぽけ","大橋ちっぽけ","eimi"],"https://www.uta-net.com/song/354454/"]],
  ["Weekend",[["SPENSR","SPENSR","SPENSR"],"https://www.uta-net.com/song/349035/"]],
  ["ピースサイン",[["園田健太郎","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/349036/"]],
  ["フレ!フレ!オレ!",[["岡部波音","岡部波音","岡部波音"],"https://www.uta-net.com/song/205285/"]],
  ["フレ！フレ！オレ！",[["岡部波音","岡部波音","岡部波音"],"https://www.uta-net.com/song/205285/"]],
  ["反抗期アバンチュール",[["渡辺翔","渡辺翔","清水哲平"],"https://www.uta-net.com/song/192461/"]],
  ["新学期アラカルト",[["深川琴美","倉内達矢","清水哲平"],"https://www.uta-net.com/song/205286/"]],
  ["夏味ランデブー",[["Yuki-Kokubo","Yuki-Kokubo・Masaki lehara","Masaki Iehara"],"https://www.uta-net.com/song/213594/"]],
  ["疾走ペンデュラム",[["本田光史郎","本田光史郎","清水哲平"],"https://www.uta-net.com/song/222182/"]],
  ["テルネロファイター",[["木村有希","木村有希","木村有希"],"https://www.uta-net.com/song/228860/"]],
  ["ボクラなりレボリューション",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/245292/"]],
  ["Over The Storm",[["木下智哉","木下智哉","陶山隼"],"https://www.uta-net.com/song/258711/"]],
  ["かすかに、君だった。",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/270681/"]],
  ["ERA",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/276636/"]],
  ["INFINITY TRY",[["山崎真吾","山崎真吾","浅野尚志"],"https://www.uta-net.com/song/328637/"]],
  ["テレパシー",[["藤原優樹","高橋涼","eimi"],"https://www.uta-net.com/song/328638/"]],
  ["最愛",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/322857/"]],
  ["シアワシェイク",[["イワツボコーダイ","松坂康司","eimi"],"https://www.uta-net.com/song/322858/"]],
  ["夢路",[["M!LK","家原正樹・NA.ZU.NA","浅野尚志"],"https://www.uta-net.com/song/311063/"]],
  ["月明かりの透明",[["大濱健悟","大濱健悟",""],"https://www.uta-net.com/song/305704/"]],
  ["恋がはじまる",[["渡辺拓也","渡辺拓也",""],"https://www.uta-net.com/song/301052/"]],
  ["energy",[["さなり","さなり","さなり"],"https://www.uta-net.com/song/299791/"]],
  ["行けたら行くよ",[["マハラージャン","マハラージャン","マハラージャン"],"https://www.uta-net.com/song/299789/"]],
  ["何処へ",[["KOBASOLO","KOBASOLO","KOBASOLO"],"https://www.uta-net.com/song/299790/"]],
  ["君の知らない世界へ",[["池澤聡","池澤聡",""],"https://www.uta-net.com/song/295169/"]],
  ["リンガベル",[["松室政哉","松室政哉",""],"https://www.uta-net.com/song/295168/"]],
  ["HOME",[["渡辺拓也","渡辺拓也",""],"https://www.uta-net.com/song/290690/"]],
  ["Banzai",[["園田健太郎","園田健太郎",""],"https://www.uta-net.com/song/286180/"]],
  ["HEADBANG!",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/291558/"]],
  ["Amore〜僕は君に愛を叫ぶ〜",[["犬太郎","犬太郎",""],"https://www.uta-net.com/song/286727/"]],
  ["Amore~僕は君に愛を叫ぶ~",[["犬太郎","犬太郎",""],"https://www.uta-net.com/song/286727/"]],
  ["サラブレッド御曹司CITYBOY",[["corin.","corin.","corin."],"https://www.uta-net.com/song/262478/"]],
  ["サラブレッド御曹司 CITY BOY",[["corin.","corin.","corin."],"https://www.uta-net.com/song/262478/"]],
  ["サラブレッド御曹司CITY BOY",[["corin.","corin.","corin."],"https://www.uta-net.com/song/262478/"]],
  ["SDR",[["corin.","corin.",""],"https://www.uta-net.com/song/288338/"]],
  ["Winding Road",[["園田健太郎","園田健太郎",""],"https://www.uta-net.com/song/280955/"]],
  ["晴れのち曇り時々虹",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/282524/"]],
  ["DEAR LIFE",[["喜介","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/282523/"]],
  ["We’re Here!!!",[["ma-saya","徳田光希","徳田光希"],"https://www.uta-net.com/song/282522/"]],
  ["Don’t think, Jump!",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/282521/"]],
  ["last moment",[["丸山真由子","丸山真由子","丸山真由子"],"https://www.uta-net.com/song/282520/"]],
  ["嫌い",[["松室政哉","松室政哉","松室政哉"],"https://www.uta-net.com/song/276633/"]],
  ["君がくれた宝物ならココにある",[["corin.・園田健太郎","corin.",""],"https://www.uta-net.com/song/282426/"]],
  ["パッパラ・シュビドゥ・ヴァァァァァァァ",[["OiCHAN","OiCHAN","OiCHAN"],"https://www.uta-net.com/song/276634/"]],
  ["SAY YEAH",[["鈴木静那","山元祐介","山元祐介"],"https://www.uta-net.com/song/276635/"]],
  ["TOUCH THE SUN",[["喜介","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/270680/"]],
  ["Gotta Get Up",[["ジンツチハシ","ジンツチハシ","ジンツシハシ"],"https://www.uta-net.com/song/270679/"]],
  ["MAGIC CARPET",[["ムラマサヒロキ","ムラマサヒロキ","ムラマサヒロキ"],"https://www.uta-net.com/song/270678/"]],
  ["ハロー！",[["渡辺拓也","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/258709/"]],
  ["ハロー!",[["渡辺拓也","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/258709/"]],
  ["My Treasure",[["渡辺拓也","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/262228/"]],
  ["Goin’ Down",[["前迫潤哉","前迫潤哉・ツカダタカシゲ","ツカダタカシゲ"],"https://www.uta-net.com/song/262480/"]],
  ["Feel Alive",[["YU-G","SHIBU・YU-G","h-wonder"],"https://www.uta-net.com/song/258839/"]],
  ["It’s only LOVE",[["多田慎也","多田慎也","生田真心"],"https://www.uta-net.com/song/262479/"]],
  ["ジャングリズム",[["イイジマケン","イイジマケン","イイジマケン"],"https://www.uta-net.com/song/262477/"]],
  ["Brave Saga",[["Kenji Kabashima","Kenji Kabashima WolfJunk","WolfJunk"],"https://www.uta-net.com/song/258710/"]],
  ["上昇思考クライマー",[["結城アイラ","ichi・小高光太郎","ichi・小高光太郎"],"https://www.uta-net.com/song/262476/"]],
  ["Around The World",[["渡辺拓也","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/262227/"]],
  ["交差点、信号、君と僕",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/262475/"]],
  ["愛と合図",[["おかもとえみ","おかもとえみ","ひろせひろせ"],"https://www.uta-net.com/song/262474/"]],
  ["Special Thanx",[["鈴木裕哉","鈴木裕哉","岡崎宙史"],"https://www.uta-net.com/song/245291/"]],
  ["ハナキン！",[["鈴木静那","倉内達矢","清水哲平"],"https://www.uta-net.com/song/245290/"]],
  ["ハナキン!",[["鈴木静那","倉内達矢","清水哲平"],"https://www.uta-net.com/song/245290/"]],
  ["妄想ドン・キホーテ",[["ma-saya","Kon-K","Kon-K"],"https://www.uta-net.com/song/245289/"]],
  ["白黒Brand New World",[["浅利進吾","浅利進吾",""],"https://www.uta-net.com/song/240108/"]],
  ["約束",[["Ken","宮川麿",""],"https://www.uta-net.com/song/240107/"]],
  ["めちゃモル",[["木下智哉","木下智哉",""],"https://www.uta-net.com/song/240105/"]],
  ["May",[["2ndlifecrew","2ndlifecrew",""],"https://www.uta-net.com/song/240103/"]],
  ["ゲンキデスカ？",[["Giz'Mo(from Jam9)","Masaki lehara・Giz'Mo(from Jam9)",""],"https://www.uta-net.com/song/240102/"]],
  ["ゲンキデスカ?",[["Giz'Mo(from Jam9)","Masaki lehara・Giz'Mo(from Jam9)",""],"https://www.uta-net.com/song/240102/"]],
  ["Milky Snow",[["Ken","宮川麿","宮川麿"],"https://www.uta-net.com/song/222180/"]],
  ["Now Story",[["Yu-ki Kokubo","Yu-ki Kokubo・Masaki lehara","Masaki Iehara"],"https://www.uta-net.com/song/205283/"]],
  ["逢い",[["南直博","南直博","島崎貴光・南直博"],"https://www.uta-net.com/song/222181/"]],
  ["宇宙ジャンボリー",[["NA.ZU.NA","NA.ZU.NA",""],"https://www.uta-net.com/song/240101/"]],
  ["miruku!",[["山崎悠稀","Nieve",""],"https://www.uta-net.com/song/240100/"]],
  ["サンキュー! N・D・K!",[["木下智哉","木下智哉","木下智也"],"https://www.uta-net.com/song/228859/"]],
  ["サンキュー!N・D・K!",[["木下智哉","木下智哉","木下智也"],"https://www.uta-net.com/song/228859/"]],
  ["ボクノアカシ",[["岡本健介","岡本健介","清水哲平"],"https://www.uta-net.com/song/228858/"]],
  ["桜咲く頃には",[["NA.ZU.NA","NA.ZU.NA","NA.ZU.NA"],"https://www.uta-net.com/song/228857/"]],
  ["Good Morning Mr.Mistake",[["宮崎まゆ (SUPA LOVE)","宮崎まゆ (SUPA LOVE)",""],"https://www.uta-net.com/song/222179/"]],
  ["Good Morning Mr.Misstake",[["宮崎まゆ (SUPA LOVE)","宮崎まゆ (SUPA LOVE)","尾下由晃"],"https://www.uta-net.com/song/222179/"]],
  ["サマーガンバ！！",[["NA.ZU.NA","NA.ZU.NA","NA.ZU.NA"],"https://www.uta-net.com/song/213593/"]],
  ["サマーガンバ!!",[["NA.ZU.NA","NA.ZU.NA","NA.ZU.NA"],"https://www.uta-net.com/song/213593/"]],
  ["「好きだ!」って言えない",[["YUTARO (SUPA LOVE)","YUTARO (SUPA LOVE)",""],"https://www.uta-net.com/song/213592/"]],
  ["「好きだ！」っていえない",[["YUTARO (SUPA LOVE)","YUTARO (SUPA LOVE)","金崎真士"],"https://www.uta-net.com/song/213592/"]],
  ["まっしろサンライズ",[["宮崎まゆ (SUPA LOVE)","宮崎まゆ (SUPA LOVE)","Tak Miyazawa"],"https://www.uta-net.com/song/213591/"]],
  ["男子スイーツ部発足します",[["NA.ZU.NA","NA.ZU.NA","NA.ZU.NA"],"https://www.uta-net.com/song/205284/"]],
  ["僕の枕ちょーだいっ！",[["宮崎まゆ","宮崎まゆ","Tak Miyazawa"],"https://www.uta-net.com/song/192460/"]],
  ["僕の枕ちょーだいっ!",[["宮崎まゆ","宮崎まゆ","Tak Miyazawa"],"https://www.uta-net.com/song/192460/"]],
  ["gkbr",[["宮原康平","宮原康平","宮原康平"],"https://www.uta-net.com/song/192459/"]],
]) discographyCredits.get("milk").set(title, credit);
if (!discographyCredits.has("sakurashimeji")) discographyCredits.set("sakurashimeji", new Map());
for (const [title, credit] of [
  ["どこにいても",[["高田彪我","高田彪我","中村エイジ"],"https://www.uta-net.com/song/401572/"]],
  ["また今度",[["田中雅功","田中雅功","中村エイジ"],"https://www.uta-net.com/song/401571/"]],
  ["あなたの声になれたら",[["高田彪我","高田彪我","中村エイジ"],"https://www.uta-net.com/song/400340/"]],
  ["歌えますように",[["田中雅功","田中雅功","中村エイジ"],"https://www.uta-net.com/song/401570/"]],
  ["スタンプ",[["高田彪我","高田彪我","柿澤秀吉・高田彪我"],"https://www.uta-net.com/song/396499/"]],
  ["ハウリング",[["田中雅功","田中雅功","柿澤秀吉"],"https://www.uta-net.com/song/390942/"]],
  ["恋春日和",[["Sakurashimeji","高田彪我","柿澤秀吉・高田彪我"],"https://www.uta-net.com/song/386142/"]],
  ["朝が来る前に",[["キタニタツヤ","キタニタツヤ","島崎貴光"],"https://www.uta-net.com/song/246915/"]],
  ["ふうせんはなび",[["鈴木裕哉","鈴木裕哉","木村有希"],"https://www.uta-net.com/song/212995/"]],
  ["あやまリズム",[["中村瑛彦","中村瑛彦","中村瑛彦"],"https://www.uta-net.com/song/234830/"]],
  ["まよなかぴくにっく",[["大沢圭一","木之下慶行","大沢圭一"],"https://www.uta-net.com/song/200494/"]],
  ["はじまるきせつ",[["中村瑛彦","中村瑛彦","中村瑛彦"],"https://www.uta-net.com/song/200497/"]],
  ["ひだりむね",[["青木健","青木健","大沢圭一"],"https://www.uta-net.com/song/212996/"]],
  ["靴底メモリー",[["さくらしめじ","伊藤一朗(Every Little Thing)","中村康就"],"https://www.uta-net.com/song/245929/"]],
  ["かぜだより",[["青木健","青木健","青木健"],"https://www.uta-net.com/song/246919/"]],
  ["ゆめがさめたら",[["篠山浩生(THURSDAY'S YOUTH)","篠山浩生(THURSDAY'S YOUTH)",""],"https://www.uta-net.com/song/226544/"]],
  ["My Sunshine",[["村木海季男","ソラノアルト","ソラノアルト"],"https://www.uta-net.com/song/259235/"]],
  ["青春の唄",[["さくらしめじ","さくらしめじ","園田健太郎"],"https://www.uta-net.com/song/282435/"]],
  ["ケセラセラララ",[["青木健","青木健","青木健"],"https://www.uta-net.com/song/234828/"]],
  ["simple",[["藤原優樹","柳沢英樹","トミタカズキ"],"https://www.uta-net.com/song/325865/"]],
  ["届けそこねたラブソング",[["コレサワ","コレサワ","コレサワ"],"https://www.uta-net.com/song/259232/"]],
  ["天つ風",[["田中雅功","田中雅功","神佐澄人"],"https://www.uta-net.com/song/344748/"]],
  ["合言葉",[["Shun Naka","Shun Naka","野村陽一郎"],"https://www.uta-net.com/song/282439/"]],
  ["花びら、始まりを告げて",[["高田彪我","高田彪我・田中雅功","神佐澄人"],"https://www.uta-net.com/song/332997/"]],
  ["夕空小道",[["高田彪我","永塚健登","大沢圭一"],"https://www.uta-net.com/song/246917/"]],
  ["かぜいろのめろでぃー",[["中村瑛彦","中村瑛彦",""],"https://www.uta-net.com/song/226547/"]],
  ["ストーリーズ",[["ひらめ","ひらめ",""],"https://www.uta-net.com/song/299166/"]],
  ["ストーリーズ（feat.ひらめ）",[["ひらめ","ひらめ",""],"https://www.uta-net.com/song/299166/"]],
  ["ストーリーズ (feat.ひらめ)",[["ひらめ","ひらめ",""],"https://www.uta-net.com/song/299166/"]],
  ["1・2・3",[["さくらしめじ・久下真音","鈴木裕哉","山下洋介"],"https://www.uta-net.com/song/282440/"]],
  ["1･2･3",[["さくらしめじ・久下真音","鈴木裕哉","山下洋介"],"https://www.uta-net.com/song/282440/"]],
  ["わがままでいたい",[["永塚健登","永塚健登",""],"https://www.uta-net.com/song/305703/"]],
  ["でぃすとーしょん",[["田中雅功","キタニタツヤ","キタニタツヤ"],"https://www.uta-net.com/song/246916/"]],
  ["同じ雲の下",[["阿部広太郎","中村崇人",""],"https://www.uta-net.com/song/272826/"]],
  ["なるため",[["田中雅功","田中雅功","大沢圭一"],"https://www.uta-net.com/song/337334/"]],
  ["お返しの約束",[["阿部広太郎","奥田もとい",""],"https://www.uta-net.com/song/264677/"]],
  ["辛夷のつぼみ",[["田中雅功","高田彪我・田中雅功",""],"https://www.uta-net.com/song/322131/"]],
  ["Iroto-Ridori",[["永塚健登","和泉一弥",""],"https://www.uta-net.com/song/314606/"]],
  ["ブルースター",[["岩越涼大","岩越涼大","眞塩楓"],"https://www.uta-net.com/song/327531/"]],
  ["エンディング",[["高田彪我","高田彪我","Naoki Itai"],"https://www.uta-net.com/song/343702/"]],
  ["コトノハ",[["さくらしめじ","さくらしめじ","園田健太郎"],"https://www.uta-net.com/song/344747/"]],
  ["きみでした",[["中村瑛彦","中村瑛彦","中村瑛彦"],"https://www.uta-net.com/song/188653/"]],
  ["またたび",[["大沢圭一","大沢圭一","大沢圭一"],"https://www.uta-net.com/song/212992/"]],
  ["別れた後に僕が思うこと",[["田中雅功・ニャン・永塚健登","永塚健登",""],"https://www.uta-net.com/song/296580/"]],
  ["会いに行こう",[["さくらしめじ","さくらしめじ","園田健太郎"],"https://www.uta-net.com/song/299165/"]],
  ["風とあるがままに今を歩こう",[["さくらしめじ・鈴木裕哉・磯貝マナト","さくらしめじ・鈴木裕哉・磯貝マナト","鈴木裕哉"],"https://www.uta-net.com/song/282441/"]],
  ["いいじゃん",[["さくらしめじ・長沢知亜紀・永野小織","長沢知亜紀・永野小織","久保田真悟"],"https://www.uta-net.com/song/282438/"]],
  ["Bun! Bun! BuuuN!",[["木下智哉","木下智哉","木下智哉"],"https://www.uta-net.com/song/282437/"]],
  ["たけのこミサイル",[["高田彪我","高田彪我","ナナホシ管弦楽団"],"https://www.uta-net.com/song/282436/"]],
  ["先に言うね",[["阿部広太郎","園田健太郎",""],"https://www.uta-net.com/song/263096/"]],
  ["しめじ体操",[["さくらしめじ・阿部広太郎","さくらしめじ・久下真音",""],"https://www.uta-net.com/song/282142/"]],
  ["てぃーけーじー",[["鈴木裕哉","鈴木裕哉","鈴木裕哉"],"https://www.uta-net.com/song/200495/"]],
  ["菌カツ!",[["さくらしめじ","さくらしめじ","大沢圭一"],"https://www.uta-net.com/song/246920/"]],
  ["菌カツ！",[["さくらしめじ","さくらしめじ","大沢圭一"],"https://www.uta-net.com/song/246920/"]],
  ["スタートダッシュ",[["鈴木裕哉・さくらしめじ","鈴木裕哉","中村瑛彦"],"https://www.uta-net.com/song/246922/"]],
  ["えそらごと",[["磯貝マナト","磯貝マナト","太田貴之・園田健太郎"],"https://www.uta-net.com/song/244424/"]],
  ["恋音と雨空",[["岡村洋佑・ラップ詞：日高光啓","岡村洋佑","白戸佑輔"],"https://www.uta-net.com/song/259234/"]],
  ["スプーンの初恋 〜あゝ、好きだよベイベー〜",[["中村瑛彦・財前汐里","中村瑛彦","中村瑛彦"],"https://www.uta-net.com/song/259233/"]],
  ["スプーンの初恋 ~あゝ、好きだよベイベー~",[["中村瑛彦・財前汐里","中村瑛彦","中村瑛彦"],"https://www.uta-net.com/song/259233/"]],
  ["ねこの16ビート",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/246918/"]],
  ["おもいでくれよん",[["さくらしめじ","さくらしめじ","さくらしめじ"],"https://www.uta-net.com/song/246914/"]],
  ["fragile",[["持田香織","菊池一仁","園田健太郎"],"https://www.uta-net.com/song/234829/"]],
  ["おたまじゃくし",[["永塚健登","永塚健登",""],"https://www.uta-net.com/song/226546/"]],
  ["いーでぃーえむ",[["鈴木裕哉","鈴木裕哉",""],"https://www.uta-net.com/song/226545/"]],
  ["みちくさこうしんきょく",[["中村瑛彦","中村瑛彦",""],"https://www.uta-net.com/song/226543/"]],
  ["せきがえのかみさま",[["川副克弥","川副克弥","川副克弥"],"https://www.uta-net.com/song/188652/"]],
  ["だるまさんがころんだ",[["永塚健登","永塚健登","大沢圭一"],"https://www.uta-net.com/song/212994/"]],
  ["こんこんずし",[["オオヤギヒロオ","オオヤギヒロオ","オオヤギヒロオ"],"https://www.uta-net.com/song/212993/"]],
  ["さんきゅう",[["鈴木裕哉","鈴木裕哉","鈴木裕哉"],"https://www.uta-net.com/song/200496/"]],
]) discographyCredits.get("sakurashimeji").set(title, credit);
if (!discographyCredits.has("super-dragon")) discographyCredits.set("super-dragon", new Map());
for (const [title, credit] of [
  ["Break off",[["JEAN・TOMOYA・Yoshiki Funayama","JUNE・Kengo Ishibashi","Kengo Ishibashi"],"https://www.uta-net.com/song/385823/"]],
  ["She & Me",[["Satoshi Anan・TSUYOSHI・JEAN・TOMOYA","Satoshi Anan・TSUYOSHI・JEAN","Satoshi Anan"],"https://www.uta-net.com/song/403367/"]],
  ["STAR",[["Shinji Miyauchi・TSUYOSHI・JEAN・TOMOYA","Shinji Miyauchi・TSUYOSHI・JEAN","Shinji Miyauchi"],"https://www.uta-net.com/song/403363/"]],
  ["After the summer night",[["TOMOYA・JEAN","JEAN・A.G.O","A.G.O"],"https://www.uta-net.com/song/396087/"]],
  ["Fingerprints",[["TOMOYA・Nao'ymt","Nao'ymt","Nao'ymt"],"https://www.uta-net.com/song/388760/"]],
  ["やっばい",[["TSUYOSHI・JEAN・TOMOYA・Shinji Miyauchi","TSUYOSHI・JEAN・Shinji Miyauchi","Shinji Miyauchi"],"https://www.uta-net.com/song/388759/"]],
  ["Jungle Gym Kings",[["JEAN・TOMOYA","JEAN・Cyprus・MONJOE","MONJOE"],"https://www.uta-net.com/song/384275/"]],
  ["笑い話",[["SUPER★DRAGON","TSUYOSHI・JEAN・KOKI・HYOMA・TOMOYA・Shinji Miyauchi","Shinji Miyauchi"],"https://www.uta-net.com/song/380655/"]],
  ["Sweets",[["CHILLCAT THE BASTET・JEAN","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/357771/"]],
  ["NPC",[["JEAN・TOMOYA","JEAN・Snail's House","Snail's House"],"https://www.uta-net.com/song/374393/"]],
  ["DOG",[["TOMOYA・JEAN","VLOT","VLOT"],"https://www.uta-net.com/song/374390/"]],
  ["Dark Heroes",[["JEAN・TOMOYA","JEAN・Noli Stark・KANE・Ace Hashimoto","Noli Stark・KANE"],"https://www.uta-net.com/song/372732/"]],
  ["Legend",[["CHILLCAT THE BASTET・JEAN・TOMOYA","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/370340/"]],
  ["リトル・ラヴァーズ",[["三島想平","三島想平","三島想平"],"https://www.uta-net.com/song/361587/"]],
  ["Younger Forevermore",[["TSUYOSHI・JEAN・TOMOYA","TSUYOSHI・JEAN・TOMOYA","Yocke"],"https://www.uta-net.com/song/360144/"]],
  ["Reach the sky",[["Bee Goodman・Kiyoki・Tomoya","Bee Goodman・Kiyoki","Bee Goodman"],"https://www.uta-net.com/song/339791/"]],
  ["SAWAGE!!!!",[["Jean・Tomoya","Jean・Tomoya・Bee Goodman・ES-PLANT","Bee Goodman・ES-PLANT"],"https://www.uta-net.com/song/344731/"]],
  ["Do It",[["CHILLCAT THE BASTET・Tomoya","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/344730/"]],
  ["maybe it's you",[["Samuel Kim・p.e.t.・小木岳司・ペンギンス","Samuel Kim・p.e.t.・小木岳司・ペンギンス","p.e.t."],"https://www.uta-net.com/song/344729/"]],
  ["Are U Ready?",[["CHILLCAT THE BASTET","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/333451/"]],
  ["Revolution",[["CHILLCAT THE BASTET","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/333450/"]],
  ["Don't Turn It Down",[["Chevy Legato・Kiyoki・Jean・Tomoya","ES-PLANT・Bee Goodman・Chevy Legato・Kiyoki","ES-PLANT・Bee Goodman"],"https://www.uta-net.com/song/333449/"]],
  ["Pretty Girl",[["EMI K. Lynn・NEXXT・Jean・Tomoya","NEXXT","NEXXT"],"https://www.uta-net.com/song/333448/"]],
  ["Honey Baby",[["Bedroom Cinemas・Jean・Tomoya","Bedroom Cinemas","Bedroom Cinemas"],"https://www.uta-net.com/song/326607/"]],
  ["Not Enough",[["CHILLCAT THE BASTET・Jean・Tomoya","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/328277/"]],
  ["相合傘",[["Jean・BE YOU・Myko ISLAND・TAE・森心言・ペンギンス","BE YOU・Myko ISLAND・TAE・森心言・ペンギンス","Myko ISLAND"],"https://www.uta-net.com/song/333447/"]],
  ["Indelible Magic",[["Taku Goto・ES-PLANT・Chevy Legato・Jean・Tomoya","Taku Goto・ES-PLANT・Chevy Legato・A-dream","ES-PLANT・Taku Goto・A-dream"],"https://www.uta-net.com/song/324371/"]],
  ["Hey, girl",[["CHILLCAT THE BASTET・Nameless A.K.A NL","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/329666/"]],
  ["Tap tap tap!",[["Yocke・Jean・Tomoya","Yocke","Yocke"],"https://www.uta-net.com/song/333446/"]],
  ["Popstar",[["Renjpy・Kaleido・KOHKI・Tsuyoshi・Jean・Tomoya","10pm・Renjpy・Kaleido・KOHKI・Bee Goodman","10pm・Bee Goodmam"],"https://www.uta-net.com/song/333445/"]],
  ["Summer Party",[["HASEGAWA・Jean・Tomoya","Huge M","Huge M"],"https://www.uta-net.com/song/321544/"]],
  ["Cruisin'",[["Amon Hayashi","Amon Hayashi・Rouno",""],"https://www.uta-net.com/song/319955/"]],
  ["Brand New Music",[["鈴木エレカ","鈴木エレカ・JOE",""],"https://www.uta-net.com/song/319900/"]],
  ["Welcome to my hell",[["JEAN","JEAN・KANE・Noli Stark・Fuzzyjuice","KANE・Noli Stark・Fuzzyjuice"],"https://www.uta-net.com/song/316206/"]],
  ["Pioneer (Keep It Real)",[["CHILLCAT THE BASTET","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/316205/"]],
  ["love or like (Tokyo)",[["SAORI・JEAN","Anatomy Rabbit",""],"https://www.uta-net.com/song/316204/"]],
  ["love or like (Tokyo) w/ Anatomy Rabbit",[["SAORI・JEAN","Anatomy Rabbit",""],"https://www.uta-net.com/song/316204/"]],
  ["Purple Moon",[["BE YOU・Myko ISLAND・barbora・Ryo Ito","BE YOU・Myko ISLAND・barbora・Ryo Ito",""],"https://www.uta-net.com/song/313831/"]],
  ["君は1000%",[["有川正沙子","和泉常寛",""],"https://www.uta-net.com/song/302210/"]],
  ["Bad Day",[["Nanako Ashida・JEAN","Nanako Ashida・Shion Miyazaki・JEAN","Kaede Mashio・Shion Miyazaki"],"https://www.uta-net.com/song/316203/"]],
  ["2U",[["maeshima soshi・JEAN・TOMOYA・KOKI","maeshima soshi・JEAN・TOMOYA・KOKI","maeshima soshi"],"https://www.uta-net.com/song/316202/"]],
  ["Shut Up, Shout Out",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/316201/"]],
  ["X",[["JUN・Tsuyoshi・Jean・Tomoya","久保田真悟(Jazzin'park)",""],"https://www.uta-net.com/song/310010/"]],
  ["-Tweedia-",[["Yohei","UTA","UTA"],"https://www.uta-net.com/song/316200/"]],
  ["ダーリング",[["阿久悠","大野克夫",""],"https://www.uta-net.com/song/302211/"]],
  ["BLACK BOX",[["shungo.","Albi Albertsso・Keiichi Kondo・Mashiro Shirakami","MUSSASHI"],"https://www.uta-net.com/song/295668/"]],
  ["SUPER★DRAGON",[["Lugz・Jera","Justin Reinstein",""],"https://www.uta-net.com/song/286539/"]],
  ["SAMURAI",[["shungo.","オリバ",""],"https://www.uta-net.com/song/288837/"]],
  ["Distance",[["OHTORA","OHTORA・maeshima soshi","maeshima soshi"],"https://www.uta-net.com/song/295667/"]],
  ["Burning in the nights",[["Yohei","UTA",""],"https://www.uta-net.com/song/291151/"]],
  ["BROTHERHOOD",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/222512/"]],
  ["Mada' Mada'",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/231656/"]],
  ["Mada’ Mada’",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/231656/"]],
  ["hide-and-seek",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/222513/"]],
  ["WARNING",[["HIROMI","T-SK・Joleen Belle・Drew Ryan Scott",""],"https://www.uta-net.com/song/263448/"]],
  ["La Vida Loca",[["MATATABI・Nameless A.K.A NL","Nameless A.K.A NL","Nameless a.k.a N.L"],"https://www.uta-net.com/song/272210/"]],
  ["Dragonfly",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/272207/"]],
  ["My Playlist",[["TSUYOSHI・Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/272209/"]],
  ["Jacket",[["D&H","D&H","D&H"],"https://www.uta-net.com/song/272211/"]],
  ["Remedy For Love",[["MATATABI","Nameless A.K.A NL","Nameless a.k.a N.L"],"https://www.uta-net.com/song/272204/"]],
  ["雨ノチ晴レ",[["Yocke・螺子アリサ","Yocke","Yocke"],"https://www.uta-net.com/song/272205/"]],
  ["New Game",[["JEAN・MATATABI","Nameless A.K.A NL","Nameless a.k.a N.L"],"https://www.uta-net.com/song/272206/"]],
  ["PANDORA",[["D&H・栗原暁(Jazzin'park)・Joshua Leung","D&H・栗原暁(Jazzin'park)・Joshua Leung","D&H"],"https://www.uta-net.com/song/272213/"]],
  ["Strike Up The Band",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/272208/"]],
  ["Don't Let Me Down",[["MATATABI・Nameless A.K.A NL","Nameless A.K.A NL","Nameless a.k.a N.L"],"https://www.uta-net.com/song/272212/"]],
  ["LRL -Left Right Left-",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/263446/"]],
  ["Untouchable MAX",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/263447/"]],
  ["PAYAPAYA",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/263437/"]],
  ["SHOPPING TIME",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/231655/"]],
  ["Mr.GAME",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/231657/"]],
  ["Monster!",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/243243/"]],
  ["Bring Back",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/263443/"]],
  ["BLOODY LOVE",[["Emi Tawata","T-SK・SIRIUS・Brand Newjiq・BIG-F",""],"https://www.uta-net.com/song/263439/"]],
  ["ゲラゲラ",[["Yocke","楊慶豪・Yocke","Yocke"],"https://www.uta-net.com/song/263434/"]],
  ["Set It Off",[["MATATABI","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/263444/"]],
  ["HACK MY CHOICE",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/222522/"]],
  ["BADASS",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/263441/"]],
  ["Endless Dance",[["前迫潤哉","前迫潤哉・ツカダタカシゲ","ツカダタカシゲ"],"https://www.uta-net.com/song/263436/"]],
  ["+IKUZE+",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/218841/"]],
  ["What a day",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/263438/"]],
  ["ワチャ-ガチャ！",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/231658/"]],
  ["ワチャ-ガチャ!",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/231658/"]],
  ["Song For You",[["螺子アリサ","朴優尊","楊慶豪"],"https://www.uta-net.com/song/263442/"]],
  ["SWEET DEVIL",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/253301/"]],
  ["Cross Counter",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/263435/"]],
  ["NICHIYOUBI",[["緒方洋平","緒方洋平","Yocke"],"https://www.uta-net.com/song/263433/"]],
  ["夢で逢えたら",[["宮嶋淳子(SUPA LOVE)","Yu(SUPA LOVE)","Yu"],"https://www.uta-net.com/song/263432/"]],
  ["AIKOTOBA",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/263431/"]],
  ["Ringing, Love",[["Yocke","Yocke・朴優尊","Yocke"],"https://www.uta-net.com/song/253300/"]],
  ["Summer Breeze",[["螺子アリサ","楊慶豪・Yocke","楊慶豪・Yocke"],"https://www.uta-net.com/song/253299/"]],
  ["City Noise",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/243242/"]],
  ["ゲットレジャーニー",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/243241/"]],
  ["SOUL FLAG",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/243240/"]],
  ["BAD BOY",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/222521/"]],
  ["ZEN-SHIN-ZEN-REI",[["Yocke","Yocke","Yocke"],"https://www.uta-net.com/song/222520/"]],
  ["The Survivor",[["Yocke","Yocke",""],"https://www.uta-net.com/song/222518/"]],
  ["KITTO→ZETTAI",[["川福克弥","川福克弥","川福克弥"],"https://www.uta-net.com/song/218842/"]],
]) discographyCredits.get("super-dragon").set(title, credit);
if (!discographyCredits.has("ebissh")) discographyCredits.set("ebissh", new Map());
for (const [title, credit] of [
  ["GO!!!",[["K・JUNE","K・JUNE・Miz Fukuda",""],"https://www.uta-net.com/song/254061/"]],
  ["HI・KA・RI～君となら～",[["JUNE","JUNE",""],"https://www.uta-net.com/song/254060/"]],
  ["HI・KA・RI~君となら~",[["JUNE","JUNE",""],"https://www.uta-net.com/song/254060/"]],
  ["エビパレ",[["JUNE","JUNE",""],"https://www.uta-net.com/song/254059/"]],
  ["CHANCE",[["K・JUNE・Miz Fukuda","K・JUNE・Miz Fukuda","K"],"https://www.uta-net.com/song/254058/"]],
  ["誓い ～Waiting For Love～",[["JunjiIshiwatari","Koichi Tabo・K","K"],"https://www.uta-net.com/song/241321/"]],
  ["誓い ~Waiting For Love~",[["JunjiIshiwatari","Koichi Tabo・K","K"],"https://www.uta-net.com/song/241321/"]],
  ["Christmas Time Again",[["WAZZ UP","JUNE・K","K・JUNE・Miz"],"https://www.uta-net.com/song/241320/"]],
]) discographyCredits.get("ebissh").set(title, credit);
if (!discographyCredits.has("satori")) discographyCredits.set("satori", new Map());
for (const [title, credit] of [
  ["WE ARE SBC 2018",[["SBC・Hisashi Kondo","Taito","Taito"],"https://www.uta-net.com/song/248666/"]],
  ["パラダイムシフト",[["Aoi Yamazaki","Aoi Yamazaki","Koichi Tsurusaki"],"https://www.uta-net.com/song/248665/"]],
  ["It`s My JK Life",[["大崎隼人","大崎隼人","大崎隼人"],"https://www.uta-net.com/song/239088/"]],
  ["BREAK ME DOWN (rearrange)",[["FMY","FMY","FMY"],"https://www.uta-net.com/song/239087/"]],
  ["BREAK ME DOWN(rearrange)",[["FMY","FMY","FMY"],"https://www.uta-net.com/song/239087/"]],
]) discographyCredits.get("satori").set(title, credit);
if (!discographyCredits.has("one-n-only")) discographyCredits.set("one-n-only", new Map());
for (const [title, credit] of [
  ["Golden Sun",[["岡村洋佑","岡村洋佑","岡村洋佑"],"https://www.uta-net.com/song/399673/"]],
  ["CRUSH ON YOU",[["FAST LANE","8TH BOY・FAST LANE","8TH BOY"],"https://www.uta-net.com/song/400516/"]],
  ["Drip Drop",[["Kanata Okajima・KENTZ・Seann Bowe・ELVYN","Kanata Okajima・KENTZ・Seann Bowe・ELVYN","KENTZ"],"https://www.uta-net.com/song/402500/"]],
  ["MOON TRANCE",[["小泉果奈(SUPA LOVE)","TAN(Relic Lyric, inc.)","TAN(Relic Lyric, inc.)"],"https://www.uta-net.com/song/403303/"]],
  ["Nobody do it like me",[["JUNE・HAYATO・TETTA・EIKU","JUNE","宇佐美宏"],"https://www.uta-net.com/song/403302/"]],
  ["FREEZE",[["TETTA・HAYATO","TETTA・HAYATO・SHIBU","SHIBU"],"https://www.uta-net.com/song/403301/"]],
  ["SCARS",[["MAKKA・Kana Koizumi・yumieda takumi(SUPA LOVE)","MAKKA(SUPA LOVE)","MAKKA(SUPA LOVE)"],"https://www.uta-net.com/song/403300/"]],
  ["INFERNO",[["Rike Kiriyama","Rike Kiriyama","Rike Kiriyama"],"https://www.uta-net.com/song/395484/"]],
  ["Merry Burnin’ Xmas",[["岡村洋佑(SUPA LOVE)","岡村洋佑(SUPA LOVE)","岡村洋佑(SUPA LOVE)"],"https://www.uta-net.com/song/403299/"]],
  ["ネバギバ魂",[["高木貴司","山崎徹・S.KAWAI","S.KAWAI"],"https://www.uta-net.com/song/403298/"]],
  ["Gooey",[["藤原優樹(SUPA LOVE)・uio(SUPA LOVE)・HAYATO","uio(SUPA LOVE)","uio(SUPA LOVE)"],"https://www.uta-net.com/song/381892/"]],
  ["FUEGO",[["TYC","S1CKONE","S1CKONE"],"https://www.uta-net.com/song/384132/"]],
  ["RIDE",[["KOHKI","S1CKONE・KOHKI","S1CKONE"],"https://www.uta-net.com/song/384131/"]],
  ["New Dip!",[["小泉果奈","Siwoo・HEMIAN・LiVi","LiVi"],"https://www.uta-net.com/song/384130/"]],
  ["C'MON",[["Ryusei(ARTribe)","Coid(ARTribe)・Ryusei(ARTribe)","Coid(ARTribe)"],"https://www.uta-net.com/song/384129/"]],
  ["Yum Bite",[["TSINGTAO・Sorato・Ryo Ito","TSINGTAO・Sorato・Ryo Ito","Sorato"],"https://www.uta-net.com/song/384128/"]],
  ["BE FRESH",[["FAST LANE","FAST LANE","FAST LANE"],"https://www.uta-net.com/song/384127/"]],
  ["イタズラSummer",[["RUSH EYE・HAYATO","RUSH EYE","RUSH EYE"],"https://www.uta-net.com/song/384126/"]],
  ["TOKIMEKI",[["Ryusei(ARTribe)","IKUTO・Yuto Takeda(ARTribe)・Ryusei(ARTribe)","IKUTO・Yuto Takeda(ARTribe)"],"https://www.uta-net.com/song/384125/"]],
  ["LUMINA",[["ONE N' ONLY","FAST LANE","FAST LANE"],"https://www.uta-net.com/song/384124/"]],
  ["Zero to One",[["SNNJ・Dvii・sorato・Ryota Ishioka・Ryo Ito","SNNJ・Dvii・sorano, Ryota Ishioka・Ryo Ito","SNNJ"],"https://www.uta-net.com/song/384123/"]],
  ["Map of The Mind",[["JUNE","JUNE・Ethan Augustin","Ethan Augustin・JUNE"],"https://www.uta-net.com/song/368463/"]],
  ["Ring The Bells",[["MAKKA","CONY・Sayaka Inoue","CONY"],"https://www.uta-net.com/song/365593/"]],
  ["SAVIOR",[["JUNE","JUNE・Ethan Augustin","Ethan Augustin"],"https://www.uta-net.com/song/362941/"]],
  ["TALKIN'",[["MAKKA","高橋修平","高橋修平"],"https://www.uta-net.com/song/351096/"]],
  ["You are",[["Kaori Moriwaka","Sean Crawford","Sean Crawford"],"https://www.uta-net.com/song/347037/"]],
  ["Hook Up",[["gb・MAKKA・NEXXT","NEXXT","NEXXT"],"https://www.uta-net.com/song/347036/"]],
  ["I Don’t Know",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/347035/"]],
  ["I Don't Know",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/347035/"]],
  ["Turn it up",[["CHILLCAT THE BASTET","Nameless A.K.A NL","Nameless A.K.A NL"],"https://www.uta-net.com/song/347034/"]],
  ["The Light",[["JUNE","Ethan Augustin・JUNE","Ethan Augustin・JUNE"],"https://www.uta-net.com/song/347033/"]],
  ["EVOL",[["空谷泉身・蛇老","大槻政司","Bedroom Cinemas"],"https://www.uta-net.com/song/342013/"]],
  ["DEJAVU",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/347032/"]],
  ["Nice Guy",[["zin・Jalow","zin","zin"],"https://www.uta-net.com/song/347030/"]],
  ["Colorful",[["Sayuri Horishita","Umuya Aneta","Umuya Aneta"],"https://www.uta-net.com/song/347031/"]],
  ["Freaking Happy",[["山下和彰・蛇老","山下和彰・CONY","CONY"],"https://www.uta-net.com/song/346301/"]],
  ["CIRCLE",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/337186/"]],
  ["OPEN",[["MAKKA(SUPA LOVE)・Uio(SUPA LOVE)","Uio(SUPA LOVE)","Uio(SUPA LOVE)"],"https://www.uta-net.com/song/337028/"]],
  ["We’ll rise again",[["JUNE","JUNE・Ethan Augustin","Ethan Augustin"],"https://www.uta-net.com/song/333760/"]],
  ["We'll rise again",[["JUNE","JUNE・Ethan Augustin","Ethan Augustin"],"https://www.uta-net.com/song/333760/"]],
  ["Step Up",[["JUNE","JUNE・Ethan Augustin","Ethan Augustin"],"https://www.uta-net.com/song/324055/"]],
  ["Set a Fire",[["Bedroom Cinemas","Bedroom Cinemas","Bedroom Cinemas"],"https://www.uta-net.com/song/337185/"]],
  ["Departure",[["JUNE・D&H(PURPLE NIGHT)","JUNE・D&H(PURPLE NIGHT)","JUNE"],"https://www.uta-net.com/song/337184/"]],
  ["Hunt",[["her0ism・TSINGTAO・Ryo Ito","her0ism・TSINGTAO・Ryo Ito","her0ism・Shintaro Yasuda"],"https://www.uta-net.com/song/337183/"]],
  ["Get That",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/337177/"]],
  ["Get That（PR-BR ver.",[["JUNE・ポルトガル語翻訳：Renato Iwai","JUNE","JUNE"],"https://www.uta-net.com/song/337182/"]],
  ["Reflection",[["EIKU・TETTA・JUNE","EIKU・JUNE","Shika3"],"https://www.uta-net.com/song/336650/"]],
  ["LUCKY",[["PURPLE NIGHT","PURPLE NIGHT",""],"https://www.uta-net.com/song/320515/"]],
  ["Good Day",[["Ariel 未来・Kiyoki","大野貴寛","Skinny Dev"],"https://www.uta-net.com/song/326949/"]],
  ["YOU???",[["MAKKA・ケリー","家原正樹","家原正樹"],"https://www.uta-net.com/song/331145/"]],
  ["Last Forever",[["MAKKA","Kotaro Egami","Kotaro Egami"],"https://www.uta-net.com/song/337181/"]],
  ["Call me",[["藤原優樹(SUPA LOVE)・Uio(SUPA LOVE)","Uio(SUPA LOVE)","Uio(SUPA LOVE)"],"https://www.uta-net.com/song/337180/"]],
  ["10,000miles",[["PURPLE NIGHT","PURPLE NIGHT","PURPLE NIGHT"],"https://www.uta-net.com/song/337179/"]],
  ["Be Alright",[["JUNE・SUNHEE","JUNE・SUNHEE","JUNE"],"https://www.uta-net.com/song/337178/"]],
  ["GIFT",[["JUNE","JUNE・Ryumei odagi","JUNE・Ryumei odagi"],"https://www.uta-net.com/song/333759/"]],
  ["QUEEN",[["JUNE・SUNHEE","JUNE・SUNHEE・Isao","Isao"],"https://www.uta-net.com/song/333758/"]],
  ["YOUNG BLOOD",[["JUNE","JUNE・Ethan Augustin","Ethan Augustin"],"https://www.uta-net.com/song/314459/"]],
  ["What’s Your Favorite?",[["JUNE","JUNE・Ethan Augustin",""],"https://www.uta-net.com/song/313830/"]],
  ["What's Your Favorite?",[["JUNE","JUNE・Ethan Augustin",""],"https://www.uta-net.com/song/313830/"]],
  ["FOCUS",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/314458/"]],
  ["STARLIGHT ～未来ノトビラ～",[["Keiko Imaizumi・JUNE・TETTA・REI・EIKU・HAYATO・KENSHIN・NAOYA","VENDORS",""],"https://www.uta-net.com/song/314457/"]],
  ["Video Chat",[["JUNE","JUNE",""],"https://www.uta-net.com/song/303824/"]],
  ["L.O.C.A",[["JUNE","JUNE",""],"https://www.uta-net.com/song/296875/"]],
  ["L.O.C.A (PT-BR ver.)",[["JUNE・ポルトガル語翻訳：Marina Ishihara, Renato Iwai","JUNE",""],"https://www.uta-net.com/song/314456/"]],
  ["We Just Don’t Care",[["JUNE","JUNE",""],"https://www.uta-net.com/song/313829/"]],
  ["We Just Don't Care",[["JUNE","JUNE",""],"https://www.uta-net.com/song/313829/"]],
  ["JUST LIKE ME",[["JUNE","JUNE",""],"https://www.uta-net.com/song/292139/"]],
  ["I'M SWAG",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/259039/"]],
  ["Dark Knight",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/267167/"]],
  ["Breathe",[["JUNE","JUNE・Ethan Augustin","Ethan Augustin"],"https://www.uta-net.com/song/284190/"]],
  ["HOLIDAY",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/275616/"]],
  ["POP! POP!",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/267166/"]],
  ["Beautiful",[["Keiko Imaizumi・JUNE","VENDORS","VENDORS"],"https://www.uta-net.com/song/284189/"]],
  ["Everything's Changing",[["Keiko Imaizumi・JUNE","Jang YiJeong","Jang Yijeong"],"https://www.uta-net.com/song/259036/"]],
  ["Don’t worry",[["Keiko Imaizumi・JUNE","Jang Yijeong","Jang Yijeong"],"https://www.uta-net.com/song/275615/"]],
  ["Don't worry",[["Keiko Imaizumi・JUNE","Jang Yijeong","Jang Yijeong"],"https://www.uta-net.com/song/275615/"]],
  ["Category",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/275619/"]],
  ["Shut Up! BREAKER",[["JUNE","JUNE",""],"https://www.uta-net.com/song/282802/"]],
  ["My Love",[["JUNE","JUNE・Ryumei odagi","Ryumei Odagi"],"https://www.uta-net.com/song/275618/"]],
  ["Only One For Me",[["JUNE","JUNE・Ethan Augustin","Ethan Augustin"],"https://www.uta-net.com/song/284187/"]],
  ["LA DI DA",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/275617/"]],
  ["Black Hole",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/267165/"]],
  ["Bla Bla Bla",[["JUNE","K・JUNE","JUNE"],"https://www.uta-net.com/song/267164/"]],
  ["What About This ?",[["JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/259037/"]],
]) discographyCredits.get("one-n-only").set(title, credit);
if (!discographyCredits.has("genjibu")) discographyCredits.set("genjibu", new Map());
for (const [title, credit] of [
  ["ドパミン・シンギュラリティ",[["真白あまね・Kiyoki・SARVAL","真白あまね・Kiyoki・SARVAL","真白あまね・SARVAL"],"https://www.uta-net.com/song/402213/"]],
  ["爛爛LOVE",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/402212/"]],
  ["ニヒリズムプリズム",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/388869/"]],
  ["疾走",[["B33G・Kiyoki・Orcaにゃん・SARVAL","B33G・Kiyoki・Orcaにゃん・SARVAL","B33G・Orcaにゃん・SARVAL"],"https://www.uta-net.com/song/389367/"]],
  ["愛無常",[["竹縄航太","竹縄航太","竹縄航太"],"https://www.uta-net.com/song/389366/"]],
  ["Silence",[["☆Taku Takahashi","☆Taku Takahashi","☆Taku Takahashi"],"https://www.uta-net.com/song/389365/"]],
  ["NOW",[["Nolzy","Nolzy","Nolzy"],"https://www.uta-net.com/song/386543/"]],
  ["トレモロ",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/383003/"]],
  ["因果応報アンチノミー",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/371857/"]],
  ["LLL",[[".ENDRECHERI./堂本剛",".ENDRECHERI./堂本剛",".ENDRECHERI./堂本剛・宗本康兵"],"https://www.uta-net.com/song/369645/"]],
  ["夢之相 - イメノアイ",[["堀江晶太","堀江晶太","堀江晶太"],"https://www.uta-net.com/song/363383/"]],
  ["Mania",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/353904/"]],
  ["蝋燭",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/342764/"]],
  ["フィナーレ",[["岡田一成","玉谷友輝・岡田一成・Masaki Tomiyama",""],"https://www.uta-net.com/song/372038/"]],
  ["方程式は恋模様",[["Kiyoki・村瀬らむ・SARVAL・IKUTO・B33G","IKUTO・Kiyoki・真白あまね・SARVAL・B33G","IKUTO・真白あまね・SARVAL"],"https://www.uta-net.com/song/372037/"]],
  ["P-P-P-PERO",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/356860/"]],
  ["カラフるワンダフル",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/372036/"]],
  ["in the Fate",[["Orcaにゃん・IKUTO","Orcaにゃん・IKUTO・SARVAL・B33G","Orcaにゃん・IKUTO・SARVAL"],"https://www.uta-net.com/song/372035/"]],
  ["Paradox Re:Write",[["Kiyoki・SARVAL・CS4W・B33G","CS4W・Kiyoki・SARVAL・B33G","CS4W・SARVAL"],"https://www.uta-net.com/song/372034/"]],
  ["Museum:0",[["堀江晶太","堀江晶太",""],"https://www.uta-net.com/song/345824/"]],
  ["多分、僕のソネット",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/372033/"]],
  ["貴方らしく",[["花房遊","花房遊・YASU","YASU"],"https://www.uta-net.com/song/372032/"]],
  ["アビスと清らな銀世界",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/365883/"]],
  ["Operation Ego",[["サツキ","サツキ","サツキ"],"https://www.uta-net.com/song/364907/"]],
  ["遊戯的反逆ノススメ",[["Kiyoki","B33G・Kiyoki・SARVAL","B33G・Kiyoki・KoTaRo・SARVAL"],"https://www.uta-net.com/song/364906/"]],
  ["小説ならば",[["竹縄航太(tarareba)","竹縄航太(tarareba)・岩野亨(tarareba)","竹縄航太(tarareba)・岩野亨(tarareba)"],"https://www.uta-net.com/song/364905/"]],
  ["Go to the Moon",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/364904/"]],
  ["マルチバース・アドベンチャー",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/350098/"]],
  ["ケイカクドヲリ",[["uno blaqlo・高坂はしやん","uno blaqlo・Seiji Iwasaki・高坂はしやん","uno blaqlo・Seiji Iwasaki"],"https://www.uta-net.com/song/351553/"]],
  ["美しい人",[["南雲ゆうき","南雲ゆうき","南雲ゆうき"],"https://www.uta-net.com/song/351552/"]],
  ["推論的に宇宙人",[["ナユタン星人","ナユタン星人","ナユタン星人"],"https://www.uta-net.com/song/351551/"]],
  ["ダイヤモンドリリー",[["MIMI","MIMI","MIMI"],"https://www.uta-net.com/song/348375/"]],
  ["『誰も知らない歌』",[["じん","じん","酒井拓也(Arte Refact)"],"https://www.uta-net.com/song/351550/"]],
  ["浪漫人",[["harha・ESME MORI","harha・ESME MORI",""],"https://www.uta-net.com/song/344718/"]],
  ["浪漫人 (sole 沼オトコ劇中歌 ver.)",[["harha・ESME MORI","harha・ESME MORI","久下真音"],"https://www.uta-net.com/song/344718/"]],
  ["鳴らして、シンバル",[["久下真音","久下真音",""],"https://www.uta-net.com/song/342000/"]],
  ["Foxy Grape",[["Kiyoki","あらケン","あらケン"],"https://www.uta-net.com/song/338626/"]],
  ["余白のための瘡蓋狂想曲",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/338625/"]],
  ["THE EMPATHY",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/338624/"]],
  ["GOD 釈迦にHip-Hop",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/338623/"]],
  ["夏の二等辺大三角形",[["吉田司","吉田司・加藤祐平","加藤祐平"],"https://www.uta-net.com/song/338622/"]],
  ["放課後ギュッと",[["izki","izki","izki"],"https://www.uta-net.com/song/335423/"]],
  ["Mr.Android (feat. izki)",[["izki","izki","izki"],"https://www.uta-net.com/song/334179/"]],
  ["無限シニシズム",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/331392/"]],
  ["魔法をかけて",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/330733/"]],
  ["Q",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/327377/"]],
  ["貴方に溺れて、僕は潤んで。",[["izki","izki","izki"],"https://www.uta-net.com/song/323715/"]],
  ["貴方に溺れて、僕は潤んで。",[["izki","izki","izki"],"https://www.uta-net.com/song/323715/"]],
  ["青、その他",[["久下真音","久下真音",""],"https://www.uta-net.com/song/319902/"]],
  ["Run away",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/331391/"]],
  ["Lion",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/331390/"]],
  ["結末は次のトラフィックライト",[["久下真音","久下真音",""],"https://www.uta-net.com/song/319903/"]],
  ["チョコループ",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/325257/"]],
  ["キミヲナクシテ",[["izki","izki",""],"https://www.uta-net.com/song/319904/"]],
  ["545",[["久下真音","久下真音",""],"https://www.uta-net.com/song/319905/"]],
  ["桜Ground",[["竹内雄彦","竹内雄彦","竹内雄彦"],"https://www.uta-net.com/song/331389/"]],
  ["僕らの世界・物語",[["izki","izki","izki"],"https://www.uta-net.com/song/331388/"]],
  ["黄昏よりも早く疾走れ",[["みきとP","みきとP","木下哲・みきとP"],"https://www.uta-net.com/song/311715/"]],
  ["犬と猫とミルクにシュガー",[["久下真音","久下真音",""],"https://www.uta-net.com/song/302186/"]],
  ["豪雨",[["久下真音","久下真音",""],"https://www.uta-net.com/song/311714/"]],
  ["以呂波 feat. fox capture plan",[["久下真音","岸本亮",""],"https://www.uta-net.com/song/305207/"]],
  ["以呂波 (feat. fox capture plan)",[["久下真音","岸本亮",""],"https://www.uta-net.com/song/305207/"]],
  ["半分相逢傘",[["s-num from すいそうぐらし","s-num from すいそうぐらし",""],"https://www.uta-net.com/song/311713/"]],
  ["灼けゆく青",[["吐息","吐息",""],"https://www.uta-net.com/song/308840/"]],
  ["J*O*K*E*R",[["ど～ぱみん","ど～ぱみん","ど～ぱみん"],"https://www.uta-net.com/song/311712/"]],
  ["0to1の幻想",[["Bee Goodman","Bee Goodman・ES-PLANT","Bee Goodman"],"https://www.uta-net.com/song/311711/"]],
  ["夜夏",[["霧エクラ","霧エクラ","霧エクラ・園田健太郎"],"https://www.uta-net.com/song/311710/"]],
  ["藍色閃光",[["Art knows me","Art knows me","村山☆潤"],"https://www.uta-net.com/song/311709/"]],
  ["Joy to the world",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/280363/"]],
  ["ジュトゥブ",[["100回嘔吐・久下真音","100回嘔吐","100回嘔吐"],"https://www.uta-net.com/song/280362/"]],
  ["時速3km",[["100回嘔吐","100回嘔吐","100回嘔吐"],"https://www.uta-net.com/song/280361/"]],
  ["ギミギミラブ",[["久下真音","久下真音","久下真音"],"https://www.uta-net.com/song/275324/"]],
  ["Up and Down",[["矢野水音","朴優尊","楊慶豪"],"https://www.uta-net.com/song/275323/"]],
]) discographyCredits.get("genjibu").set(title, credit);
if (!discographyCredits.has("buddiis")) discographyCredits.set("buddiis", new Map());
for (const [title, credit] of [
  ["無限大LOVE!!!",[["Funk Uchino・さいとう涼・渡辺拓也","SILLY TEMBA・さいとう涼・Funk Uchino・渡辺拓也","SILLY TEMBA"],"https://www.uta-net.com/song/401099/"]],
  ["リスクレート",[["MADLEMON・Xuon・あいみベイダー・Rike Kiriyama","MADLEMON・Xuon・pw.a・ERECA","pw.a"],"https://www.uta-net.com/song/402425/"]],
  ["UNVEIL",[["ERECA","ERECA・JOE","JOE"],"https://www.uta-net.com/song/402424/"]],
  ["DAYS",[["KEVIN","KEVIN","KEVIN"],"https://www.uta-net.com/song/402423/"]],
  ["キミは都市伝説",[["渡辺拓也","渡辺拓也","渡辺拓也"],"https://www.uta-net.com/song/395177/"]],
  ["クラッシュパラダイス",[["PURPLE NIGHT・あいみベイダー","PURPLE NIGHT","PURPLE NIGHT"],"https://www.uta-net.com/song/395661/"]],
  ["偏愛シンドローム",[["Tana.H","SILLY TEMBA・Tana.H","SILLY TEMBA"],"https://www.uta-net.com/song/395660/"]],
  ["Script",[["ERECA","pw.a・ERECA","pw.a"],"https://www.uta-net.com/song/395659/"]],
  ["#KISSYOU",[["KEVIN・Xuon・MADLEMON","KEVIN・MADLEMON","MADLEMON"],"https://www.uta-net.com/song/387250/"]],
  ["more rain",[["Rike Kiriyama","Rike Kiriyama","Rike Kiriyama"],"https://www.uta-net.com/song/387828/"]],
  ["青炎",[["UTA・Satoru Nakagaki","UTA","UTA"],"https://www.uta-net.com/song/387827/"]],
  ["Iris",[["UTA・KEVIN","UTA","UTA"],"https://www.uta-net.com/song/367740/"]],
  ["Season To Bloom",[["JUNE","JUNE・Ryumei odagi","Ryumei Odagi・JUNE・pw.a"],"https://www.uta-net.com/song/387826/"]],
  ["BLUE SODA",[["KEVIN","KEVIN・小池竜暉","pw.a"],"https://www.uta-net.com/song/377623/"]],
  ["Feelink",[["Soma Genda・Kanata Okajima","Soma Genda・Kanata Okajima・pw.a","pw.a"],"https://www.uta-net.com/song/387825/"]],
  ["Dear",[["ERECA・JUNE","T.Kura・JUNE","T.Kura"],"https://www.uta-net.com/song/380115/"]],
  ["Palette of Us",[["Xuon・MADLEMON","MADLEMON","MADLEMON"],"https://www.uta-net.com/song/387824/"]],
  ["LIGHTS",[["ERECA","pw.a・ERECA","pw.a"],"https://www.uta-net.com/song/387822/"]],
  ["Gotcha",[["KEVIN","KEVIN","MADLEMON・Xuon"],"https://www.uta-net.com/song/387820/"]],
  ["Sonic",[["Yuka Niiyama・pw.a","pw.a・Yuka Niiyama","pw.a"],"https://www.uta-net.com/song/387818/"]],
  ["SHINE ON!!",[["Xuon","MADLEMON・Xuon","MADLEMON・Xuon"],"https://www.uta-net.com/song/387823/"]],
  ["RUN",[["SHOOT・KEVIN","SHOOT・KEVIN・MADLEMON","MADLEMON・Xuon"],"https://www.uta-net.com/song/387821/"]],
  ["NEW OSHI",[["SEIYA・HOMEY","SEIYA・YUTA(マエノミドリ)","YUTA(マエノミドリ)"],"https://www.uta-net.com/song/387816/"]],
  ["べり～ぐんない",[["河合優夢","河合優夢","河合優夢"],"https://www.uta-net.com/song/387819/"]],
  ["カンケイナイ",[["Nozomi Kitay・Noah Cooper","GAL D・Nozomi Kitay・Noah Cooper","GAL D"],"https://www.uta-net.com/song/387817/"]],
  ["HONEY",[["KEVIN・Yuka Niiyama・pw.a","KEVIN・pw.a・Yuka Niiyama","pw.a"],"https://www.uta-net.com/song/354691/"]],
  ["Instinctive Love",[["Soma Genda","Soma Genda","Soma Genda"],"https://www.uta-net.com/song/360268/"]],
  ["JUBiiLEE",[["KEVIN","KEVIN・MADLEMON","MADLEMON"],"https://www.uta-net.com/song/351467/"]],
  ["LOUD",[["KEVIN","KEVIN・pw.a","pw.a"],"https://www.uta-net.com/song/356810/"]],
  ["The One",[["KEVIN","KEVIN","KEVIN"],"https://www.uta-net.com/song/329044/"]],
  ["her+art",[["KEVIN・Colin I.R.","KEVIN","KEVIN"],"https://www.uta-net.com/song/329045/"]],
  ["Dream Love",[["D&H・Kentaro・Ryo Ito","D&H・Kentaro・Ryo Ito","Kentaro"],"https://www.uta-net.com/song/322849/"]],
  ["BEAST2",[["D&H・Myko ISLAND・Yukurino・Ryo Ito","D&H・Myko ISLAND・Yukurino・Ryo Ito","Myko ISLAND"],"https://www.uta-net.com/song/322845/"]],
  ["YO HO",[["KEVIN","KEVIN","KEVIN"],"https://www.uta-net.com/song/322851/"]],
  ["ALRIGHT",[["SHEEP・JUNE","JUNE","JUNE"],"https://www.uta-net.com/song/322850/"]],
  ["OZ",[["KEVIN","KEVIN","KEVIN"],"https://www.uta-net.com/song/322852/"]],
  ["ENCHANT",[["KEVIN","KEVIN","KEVIN"],"https://www.uta-net.com/song/322854/"]],
  ["ON & ON",[["Jay Hong・Tae Mu・M.Kao・Ryo Ito","Jay Hong・Tae Mu・M.Kao・Ryo Ito","M.Kao"],"https://www.uta-net.com/song/322847/"]],
  ["JEALOUS",[["KEVIN","KEVIN","KEVIN"],"https://www.uta-net.com/song/322853/"]],
  ["Brighter",[["KEVIN","KEVIN","KEVIN"],"https://www.uta-net.com/song/322855/"]],
  ["HOT CHEESE",[["D&H・TSINGTAO・YAGO・Ryo Ito","D&H・TSINGTAO・YAGO・Ryo Ito","TSINGTAO・YAGO"],"https://www.uta-net.com/song/322846/"]],
  ["Beautiful",[["D&H・Takahito Nakamura・Ryo Ito","D&H・Takahito Nakamura・Ryo Ito","Takahito Nakamura"],"https://www.uta-net.com/song/322848/"]],
  ["R4U",[["Jay Hong・TSINGTAO・p.e.t.・Ryo Ito","Jay Hong・TSINGTAO・p.e.t.・Ryo Ito",""],"https://www.uta-net.com/song/319898/"]],
  ["To The Top",[["Jay Hong・U-KIRIN・Yukurino・Ryo Ito","Jay Hong・U-KIRIN・Yukurino・Ryo Ito",""],"https://www.uta-net.com/song/310011/"]],
  ["Under The Sea",[["JUNE・Sunhee","JUNE・Ethan Augustin・Sunhee",""],"https://www.uta-net.com/song/306060/"]],
  ["ALIEN BOY",[["JUNE","JUNE・Ethan Augustin",""],"https://www.uta-net.com/song/303034/"]],
]) discographyCredits.get("buddiis").set(title, credit);
if (!discographyCredits.has("icex")) discographyCredits.set("icex", new Map());
for (const [title, credit] of [
  ["ナイトフライト",[["川邊海","川邊海","きなみうみ"],"https://www.uta-net.com/song/347409/"]],
  ["Member Sign",[["松崎涼介","石黒剛・小久保祐希・松崎涼介","石黒剛"],"https://www.uta-net.com/song/347407/"]],
  ["It's party time!",[["古川貴浩","古川貴浩","古川貴浩"],"https://www.uta-net.com/song/347408/"]],
  ["Maniacs",[["松原さらり","hasama","hasama"],"https://www.uta-net.com/song/353915/"]],
  ["Cyber Groovin'",[["松原さらり","岡村晃志","小椋健司"],"https://www.uta-net.com/song/353913/"]],
  ["Sunset Blue",[["Tomoki Tamatani","Toshiya Hosokawa・Tomoki Tamatani","Toshiya Hosokawa"],"https://www.uta-net.com/song/353914/"]],
  ["理想郷",[["松原さらり","南田健吾","南田健吾"],"https://www.uta-net.com/song/366936/"]],
  ["Miracles",[["ジャン海渡","ジャン海渡・金村ユウタ","金村ユウタ"],"https://www.uta-net.com/song/368945/"]],
  ["運命の1ページ",[["Kyosuke Yamanaka","Fukino Kuwagata・KOUDAI IWATSUBO","Fukino Kuwagata"],"https://www.uta-net.com/song/368943/"]],
  ["BOOM BOOM BOOM",[["松原さらり","千葉タダシゲ","千葉タダシゲ"],"https://www.uta-net.com/song/368944/"]],
  ["インストール",[["カイザー恵理菜","岡村晃志","岡村晃志"],"https://www.uta-net.com/song/376875/"]],
  ["青と白",[["小倉しんこう","小倉しんこう","小倉しんこう・梅原新"],"https://www.uta-net.com/song/372868/"]],
  ["Jelly Beans",[["佐藤舞花・RIKE","RIKE・RUSH EYE","RUSH EYE"],"https://www.uta-net.com/song/376873/"]],
  ["ALPHA",[["佐野仁美","FURUTA・MARI","MARI"],"https://www.uta-net.com/song/376874/"]],
  ["Da-Da-Da",[["松原さらり","竹縄航太(tarareba)・岩野亨(tarareba)","MADLEMON"],"https://www.uta-net.com/song/382041/"]],
  ["ロボハ",[["ヒゲドライバー","ヒゲドライバー","Mr.Asyu"],"https://www.uta-net.com/song/384641/"]],
  ["Drive in my Tokyo",[["Rike Kiriyama・OHAKAT","Rike Kiriyama・OHAKAT","knoak"],"https://www.uta-net.com/song/384642/"]],
  ["Under Water",[["WON AGAIN","Masaki Tomiyama・WON AGAIN",""],"https://www.uta-net.com/song/384643/"]],
  ["We are ICEx!",[["本田光史郎","本田光史郎","本田光史郎"],"https://www.uta-net.com/song/395275/"]],
  ["プン☆ジェラ",[["深川琴美","MADLEMON・Xuon・ERECA","MADLEMON・Xuon"],"https://www.uta-net.com/song/394076/"]],
  ["HAMIGAKI",[["MADLEMON・Xuon・SARAH","MADLEMON・Xuon","MADLEMON・Xuon"],"https://www.uta-net.com/song/395274/"]],
  ["Our Story",[["小泉果奈","力丸尊","力丸尊"],"https://www.uta-net.com/song/387994/"]],
  ["Give Me!",[["YUUKI SANO","Masaki Tomiyama・YUUKI SANO","Masaki Tomiyama"],"https://www.uta-net.com/song/387993/"]],
  ["Lost in you",[["ERECA・Xuon","MADLEMON・Xuon・ERECA","MADLEMON・Xuon"],"https://www.uta-net.com/song/395273/"]],
  ["熱烈ファイヤー (HOTx)",[["小泉果奈","高橋涼","高橋涼"],"https://www.uta-net.com/song/395272/"]],
  ["Retro Universe",[["MADLEMON・Xuon","MADLEMON","MADLEMON"],"https://www.uta-net.com/song/395271/"]],
  ["Glory Days",[["小倉しんこう","小倉しんこう","小倉しんこう"],"https://www.uta-net.com/song/389324/"]],
  ["ニコニコニコイチ",[["松原さらり","FTQ・YUKINOS","FTQ"],"https://www.uta-net.com/song/403889/"]],
  ["LOVEだね",[["早川博隆","南田健吾","南田健吾"],"https://www.uta-net.com/song/399680/"]],
  ["8COUNT",[["松原さらり","岡村晃志",""],"https://www.uta-net.com/song/370611/"]],
  ["GIFT",[["miifuu","miifuu","MADLEMON"],"https://www.uta-net.com/song/365884/"]],
]) discographyCredits.get("icex").set(title, credit);
if (!discographyCredits.has("lienel")) discographyCredits.set("lienel", new Map());
for (const [title, credit] of [
  ["メロ・コレクション",[["Tomoki Tamatani・Hayato Yamamoto","Hayato Yamamoto","Hayato Yamamoto"],"https://www.uta-net.com/song/394043/"]],
  ["ADDICTED",[["MUSOH","MUSOH","MUSOH"],"https://www.uta-net.com/song/394042/"]],
  ["Sweet Sweet Sweet LOVE",[["Ayumu Nakamura・Takayuki Yoshimura","Ayumu Nakamura・Takayuki Yoshimura","Ayumu Nakamura・Takayuki Yoshimura"],"https://www.uta-net.com/song/394041/"]],
  ["羅武が如く〜恋の風林火山〜",[["綾小路翔","綾小路翔","木内健"],"https://www.uta-net.com/song/389763/"]],
  ["羅武が如く〜恋の風林火山〜",[["綾小路翔","綾小路翔","木内健"],"https://www.uta-net.com/song/389763/"]],
  ["Daisy",[["前田甘露・青Yりんご","baker","baker"],"https://www.uta-net.com/song/381705/"]],
  ["Don't Stop",[["近藤圭一","近藤圭一","近藤圭一"],"https://www.uta-net.com/song/389762/"]],
  ["シンデレラ・ナイト",[["高津博之","高津博之","高津博之"],"https://www.uta-net.com/song/389761/"]],
  ["きみいろメモリー",[["浅野尚志・pw.a","pw.a・浅野尚志","pw.a・浅野尚志"],"https://www.uta-net.com/song/385908/"]],
  ["ままならない愛",[["宮崎梧郎","宮崎梧郎","宮崎梧郎・齊藤美咲"],"https://www.uta-net.com/song/388755/"]],
  ["Mirror",[["Jays","Jays","Jays"],"https://www.uta-net.com/song/389760/"]],
  ["超絶SUMMERでバカになれ",[["新井弘毅","新井弘毅","新井弘毅・キャサリン"],"https://www.uta-net.com/song/376075/"]],
  ["Tokyo Mellow Night",[["春和文","増田武史・きなみうみ","きなみうみ"],"https://www.uta-net.com/song/378665/"]],
  ["Blown out",[["YU-G","KISSY・YU-G","KISSY"],"https://www.uta-net.com/song/378664/"]],
  ["AMAZING WORLD",[["岩崎貴文","岩崎貴文","岩崎貴文"],"https://www.uta-net.com/song/378663/"]],
  ["UNKNOWN GROOVE",[["藤田卓也","藤田卓也","藤田卓也"],"https://www.uta-net.com/song/370913/"]],
  ["罪と罰",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/369408/"]],
  ["アンチハート",[["金崎真士","金崎真士","金崎真士"],"https://www.uta-net.com/song/370912/"]],
  ["LOVE Communication",[["白井裕紀.","JunPayer","JunPayer"],"https://www.uta-net.com/song/336816/"]],
  ["花鳥風月",[["Shingo Ikeda","Shingo Ikeda","内田敏夫"],"https://www.uta-net.com/song/370911/"]],
  ["kimito",[["SoichiroK","SoichiroK・Nozomu.S","Soulife"],"https://www.uta-net.com/song/345549/"]],
  ["フルムーン",[["amane・p.e.t.","amane・p.e.t.","p.e.t."],"https://www.uta-net.com/song/370910/"]],
  ["Melty flowers",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/353516/"]],
  ["Stay tuned",[["イワツボコーダイ","イワツボコーダイ・Kuwagata Fukino","イワツボコーダイ・Kuwagata Fukino"],"https://www.uta-net.com/song/370909/"]],
  ["ジュリアの口づけ",[["山田裕介","山田裕介・金井奏馬","金井奏馬"],"https://www.uta-net.com/song/370908/"]],
  ["妄想劇場",[["MiNE","MiNE・Atsushi Shimada","Atsushi Shimada"],"https://www.uta-net.com/song/370907/"]],
  ["親指☆Evolution！",[["フジノタカフミ","フジノタカフミ","フジノタカフミ・宮原康平"],"https://www.uta-net.com/song/347806/"]],
  ["親指☆Evolution!",[["フジノタカフミ","フジノタカフミ","フジノタカフミ・宮原康平"],"https://www.uta-net.com/song/347806/"]],
  ["Go Around The World",[["園田健太郎","園田健太郎","園田健太郎"],"https://www.uta-net.com/song/366874/"]],
  ["Connected",[["近藤圭一","近藤圭一","近藤圭一"],"https://www.uta-net.com/song/370906/"]],
  ["セカイイチ",[["浅野尚志","pw.a・浅野尚志","pw.a"],"https://www.uta-net.com/song/366873/"]],
  ["じれったいKISS",[["ドンボルカン山口","宮川麿","宮川麿"],"https://www.uta-net.com/song/366869/"]],
  ["Rock Your Body",[["原田雄一","原田雄一","原田雄一"],"https://www.uta-net.com/song/366872/"]],
  ["No Limit, No Rules",[["Ken","宮川麿","宮川麿"],"https://www.uta-net.com/song/366871/"]],
  ["恋のFIRE! FIRE!! FIRE!!!",[["小松一也","小松一也","小松一也"],"https://www.uta-net.com/song/366870/"]],
  ["Watcha Doing",[["山下和彰","山下和彰","山下和彰"],"https://www.uta-net.com/song/359005/"]],
  ["カルマ",[["Shingo Ikeda","平義隆","内田敏夫"],"https://www.uta-net.com/song/359004/"]],
  ["Love With You",[["花房遊","Rouno","Rouno"],"https://www.uta-net.com/song/353512/"]],
  ["Dreaming Days",[["漆野淳哉・蛇老","南利一","安岡洋一郎"],"https://www.uta-net.com/song/353511/"]],
  ["Baby Girl",[["礒飛健太・ロースケイ・永野雄一郎","永野雄一郎・ロースケイ","SPENSR"],"https://www.uta-net.com/song/353517/"]],
  ["Mr.Sister",[["渡辺未来・蛇老","渡辺未来","渡辺未来"],"https://www.uta-net.com/song/353515/"]],
  ["Hop Step Jump!",[["草川瞬","oni・草川瞬","oni"],"https://www.uta-net.com/song/353514/"]],
  ["恋は罪ですか？",[["黒崎ジョン","黒崎ジョン","岡田誉也・SADA"],"https://www.uta-net.com/song/353513/"]],
  ["恋は罪ですか?",[["黒崎ジョン","黒崎ジョン","岡田誉也・SADA"],"https://www.uta-net.com/song/353513/"]],
  ["Over Days",[["小鳥遊京子","飯野麟太郎","飯野麟太郎"],"https://www.uta-net.com/song/345548/"]],
  ["Navy Blue",[["浦島健太","佐々木裕","佐々木裕"],"https://www.uta-net.com/song/345547/"]],
  ["Fly High",[["高島鉄平","高島鉄平","高島鉄平"],"https://www.uta-net.com/song/345546/"]],
  ["Beautiful Music",[["浅利進吾","浅利進吾","浅利進吾"],"https://www.uta-net.com/song/345545/"]],
  ["純情シンドローム",[["オオヤギヒロオ","オオヤギヒロオ","オオヤギヒロオ"],"https://www.uta-net.com/song/345544/"]],
  ["Party Now!",[["山田智和","山田智和","住谷翔平"],"https://www.uta-net.com/song/345543/"]],
  ["Summer Boy！Summer Girl！",[["森若香織","成海カズト","YASU"],"https://www.uta-net.com/song/341124/"]],
  ["Don’t look back!",[["高島鉄平","高島鉄平","高島鉄平"],"https://www.uta-net.com/song/341122/"]],
  ["Don't look back!",[["高島鉄平","高島鉄平","高島鉄平"],"https://www.uta-net.com/song/341122/"]],
]) discographyCredits.get("lienel").set(title, credit);
if (!discographyCredits.has("iiondo")) discographyCredits.set("iiondo", new Map());
for (const [title, credit] of [
  ["転生したらチート級の顔面でアイドルになり世界を制覇する",[["前山田健一","前山田健一","藤原燈太"],"https://www.uta-net.com/song/400595/"]],
  ["メロンソーダ",[["HETRO","HETRO","HETRO"],"https://www.uta-net.com/song/400593/"]],
]) discographyCredits.get("iiondo").set(title, credit);
if (!discographyCredits.has("dish")) discographyCredits.set("dish", new Map());
for (const [title, credit] of [
  ["ジーパン履いてこうぜ",[["北村匠海","北村匠海","山下洋介"],"https://www.uta-net.com/song/401077/"]],
  ["アイコトバ",[["北村匠海","橘柊生・泉大智","花井諒"],"https://www.uta-net.com/song/396017/"]],
  ["ヒーロー",[["北村匠海","DISH//","Naoki Itai"],"https://www.uta-net.com/song/390644/"]],
  ["いつだってHIGH!",[["北村匠海","橘柊生・泉大智",""],"https://www.uta-net.com/song/347712/"]],
  ["いつだってHIGH！",[["北村匠海","橘柊生・泉大智",""],"https://www.uta-net.com/song/347712/"]],
  ["ごはん",[["北村匠海","橘柊生・泉大智・Carlos K.","DISH//・Carlos K."],"https://www.uta-net.com/song/381194/"]],
  ["泣くもんさ",[["橘柊生","橘柊生・泉大智","DISH//・Carlos K."],"https://www.uta-net.com/song/390643/"]],
  ["死んじゃいないよ",[["北村匠海","泉大智","トオミヨウ"],"https://www.uta-net.com/song/390642/"]],
  ["ファンタジーラブコール",[["北村匠海","北村匠海","花井諒"],"https://www.uta-net.com/song/390641/"]],
  ["プランA",[["北村匠海","DISH//","新井弘毅"],"https://www.uta-net.com/song/358359/"]],
  ["躍りゃんせ",[["橘柊生・Carlos K.","橘柊生・Carlos K.・泉大智",""],"https://www.uta-net.com/song/380191/"]],
  ["朝、月面も笑っている",[["北村匠海","橘柊生・泉大智","山下洋介"],"https://www.uta-net.com/song/353637/"]],
  ["diorama",[["北村匠海","橘柊生・泉大智・Carlos K.","DISH//・Carlos K."],"https://www.uta-net.com/song/390640/"]],
  ["エール",[["北村匠海","橘柊生・泉大智・Carlos K.","oni"],"https://www.uta-net.com/song/390639/"]],
  ["One more time, One more chance",[["山崎将義","山崎将義","山下洋介"],"https://www.uta-net.com/song/387321/"]],
  ["携帯電話",[["野田洋次郎","野田洋次郎",""],"https://www.uta-net.com/song/383671/"]],
  ["群青飛行",[["北村匠海","DISH//","akkin・DISH//"],"https://www.uta-net.com/song/370684/"]],
  ["温もり",[["北村匠海・橘柊生","橘柊生・泉大智・北村匠海","宗本康兵・DISH//"],"https://www.uta-net.com/song/370683/"]],
  ["ファッション★スター",[["北村匠海","橘柊生・泉大智・北村匠海","山下洋介・DISH//"],"https://www.uta-net.com/song/370682/"]],
  ["Dreamer Drivers",[["北村匠海","泉大智",""],"https://www.uta-net.com/song/347475/"]],
  ["エンドロールは悲しくない",[["北村匠海","北村匠海","板井直樹"],"https://www.uta-net.com/song/338142/"]],
  ["ウェディングソング",[["泉大智","泉大智","DISH//"],"https://www.uta-net.com/song/339743/"]],
  ["Vamping",[["橘柊生","橘柊生・北村匠海","山下洋介"],"https://www.uta-net.com/song/341679/"]],
  ["everyday life.",[["橘柊生","DISH//","山下洋介"],"https://www.uta-net.com/song/341678/"]],
  ["HAPPY",[["北村匠海","DISH//","akkin"],"https://www.uta-net.com/song/341677/"]],
  ["No.1",[["いしわたり淳治","遠藤直弥","akkin"],"https://www.uta-net.com/song/300724/"]],
  ["しわくちゃな雲を抱いて",[["北村匠海","泉大智","Hayato Yamamoto・Naoki Itai"],"https://www.uta-net.com/song/321788/"]],
  ["スパゲッティ",[["橘柊生","橘柊生","新井弘毅"],"https://www.uta-net.com/song/332026/"]],
  ["万々歳",[["北村匠海","新井弘毅・DISH//","新井弘毅・DISH//"],"https://www.uta-net.com/song/332025/"]],
  ["マチネソワレ",[["北村匠海","矢部昌暉","川口圭太"],"https://www.uta-net.com/song/332024/"]],
  ["Brand new day",[["橘柊生","橘柊生",""],"https://www.uta-net.com/song/328236/"]],
  ["Replay",[["北村匠海","西尾芳彦・DISH//","熊木敏光"],"https://www.uta-net.com/song/324965/"]],
  ["五明後日",[["北村匠海","山崎将義・DISH//","板井直樹"],"https://www.uta-net.com/song/328237/"]],
  ["ブラックコーヒー",[["DISH//","DISH//","DISH//"],"https://www.uta-net.com/song/332023/"]],
  ["FLY",[["泉大智","泉大智","泉大智"],"https://www.uta-net.com/song/332022/"]],
  ["沈丁花",[["はっとり(マカロニえんぴつ)","はっとり(マカロニえんぴつ)・北村匠海","はっとり(マカロニえんぴつ)・宗本康兵"],"https://www.uta-net.com/song/309875/"]],
  ["真っ白",[["北村匠海","北村匠海","北村匠海"],"https://www.uta-net.com/song/332021/"]],
  ["Starting Over",[["新井弘毅","新井弘毅","新井弘毅・トオミヨウ"],"https://www.uta-net.com/song/251276/"]],
  ["It's alright",[["白井裕紀・Rap補作詞：カジィ","川口進",""],"https://www.uta-net.com/song/325916/"]],
  ["It's alright (in 2022)",[["白井裕紀・Rap補作詞：カジィ","川口進","ISB"],"https://www.uta-net.com/song/325916/"]],
  ["HIGH-VOLTAGE DANCER",[["DISH//・小倉しんこう","松隈ケンタ","SCRAMBLES"],"https://www.uta-net.com/song/209910/"]],
  ["DAWN",[["久保田真悟(Jazzin'park)・JUN・fleeting.","久保田真悟(Jazzin'park)","久保田真悟"],"https://www.uta-net.com/song/265816/"]],
  ["ただ抱きしめる",[["藤林聖子","吉木絵里子","重永亮介"],"https://www.uta-net.com/song/252096/"]],
  ["Shall We Dance????",[["DISH//","DISH//","宮下浩司"],"https://www.uta-net.com/song/196394/"]],
  ["JUMPer",[["DISH//・小倉しんこう","松隈ケンタ(SCRAMBLES)","SCRAMBLES"],"https://www.uta-net.com/song/220580/"]],
  ["FLAME",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/165521/"]],
  ["Newフェイス",[["DISH//・松隈ケンタ","松隈ケンタ","豊住サトシ・松隈ケンタ"],"https://www.uta-net.com/song/234122/"]],
  ["好きになってくれてありがとう",[["田村歩美","田村歩美","田村歩美"],"https://www.uta-net.com/song/175662/"]],
  ["皿に走れ!!!!",[["Gk3","Gk3","Gk3"],"https://www.uta-net.com/song/177741/"]],
  ["愛の導火線",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/220572/"]],
  ["birds",[["田村歩美","田村歩美","田村歩美"],"https://www.uta-net.com/song/177745/"]],
  ["虹のカケラ",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/177746/"]],
  ["Loop.",[["To-i・岡部波音","To-i","Hiromitsu Ando・岡部波音"],"https://www.uta-net.com/song/220577/"]],
  ["FREAK SHOW",[["シライシ紗トリ","シライシ紗トリ",""],"https://www.uta-net.com/song/160369/"]],
  ["勝手にMY SOUL",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/243563/"]],
  ["東京VIBRATION",[["岡部波音","岡部波音",""],"https://www.uta-net.com/song/318127/"]],
  ["揺れてゆく",[["北村匠海","北村匠海","北村匠海・長谷川大介"],"https://www.uta-net.com/song/310993/"]],
  ["僕らが強く。",[["はっとり (マカロニえんぴつ)","はっとり (マカロニえんぴつ)","宗本康兵"],"https://www.youtube.com/watch?v=nEmAjJsFeV8","https://www.uta-net.com/song/289012/"]],
  ["B-BOY",[["橘柊生","橘柊生","橘柊生"],"https://www.uta-net.com/song/310991/"]],
  ["ありのまんまが愛しい君へ",[["北村匠海","泉大智",""],"https://www.uta-net.com/song/308199/"]],
  ["Shout it out",[["北村匠海・橘柊生","北村匠海・橘柊生・泉大智・中村泰輔・TomoLow","中村泰輔・TomoLow"],"https://www.uta-net.com/song/310992/"]],
  ["KICK-START",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/302479/"]],
  ["缶ビール",[["橘柊生","橘柊生","岡部波音・橘柊生"],"https://www.uta-net.com/song/302480/"]],
  ["宇宙船",[["北村匠海","泉大智","泉大智"],"https://www.uta-net.com/song/302481/"]],
  ["rock‘n’roller",[["北村匠海・ラップ詞：橘柊生","DISH//","川口圭太・DISH//"],"https://www.uta-net.com/song/298369/"]],
  ["Shape of Love",[["北村匠海・zopp","さかいゆう","宮野弦士"],"https://www.uta-net.com/song/281956/"]],
  ["Get Power",[["中村泰輔","中村泰輔","中村泰輔"],"https://www.uta-net.com/song/281957/"]],
  ["FLASH BACK",[["小林祐介","中野雅之(BOOM BOOM SATELLITES)","中野雅之"],"https://www.uta-net.com/song/281429/"]],
  ["星をつかむ者達へ",[["ケンモチヒデフミ","ケンモチヒデフミ","ケンモチヒデフミ"],"https://www.uta-net.com/song/280854/"]],
  ["SAUNA SONG",[["熊木幸丸","熊木幸丸","熊木幸丸"],"https://www.uta-net.com/song/281955/"]],
  ["PM 5:30",[["北村匠海・藤林聖子","池窪浩一",""],"https://www.uta-net.com/song/277106/"]],
  ["This Wonderful World",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/265822/"]],
  ["僕たちがやりました",[["OKAMOTO'S","OKAMOTO'S","OKAMOTO'S"],"https://www.uta-net.com/song/233244/"]],
  ["へんてこ",[["あいみょん","あいみょん","釣俊輔"],"https://www.uta-net.com/song/264704/"]],
  ["理由のない恋",[["いしわたり淳治","穂高雅樹","トオミヨウ"],"https://www.uta-net.com/song/265821/"]],
  ["ビリビリ☆ルールブック",[["田淵智也","田淵智也","GAKU"],"https://www.uta-net.com/song/263898/"]],
  ["SING-A-LONG feat.アイナ・ジ・エンド（BiSH）",[["松隈ケンタ・JxSxK","松隈ケンタ","SCRAMBLES"],"https://www.uta-net.com/song/263280/"]],
  ["乾杯",[["DISH//・浅利進吾","浅利進吾","山下洋介"],"https://www.uta-net.com/song/265820/"]],
  ["アイロニスト",[["田村歩美","田村歩美","田村歩美"],"https://www.uta-net.com/song/265819/"]],
  ["スマホの中のラブレター",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/265818/"]],
  ["おいでよ、関内デビル",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/265817/"]],
  ["I'm FISH//",[["DISH//・GAKU","GAKU","GAKU"],"https://www.uta-net.com/song/230650/"]],
  ["GET Ur BODY",[["MICRO・Bobby Conscious・Young Yazzy・SHIMI・新井弘毅","藤本和則・CHIVA",""],"https://www.uta-net.com/song/265815/"]],
  ["Sa-Ra-Band 〜the last song〜",[["新井弘毅","新井弘毅","新井弘毅・遠藤ナオキ"],"https://www.uta-net.com/song/265814/"]],
  ["Sa-Ra-Band ～the last song～",[["新井弘毅","新井弘毅","新井弘毅・遠藤ナオキ"],"https://www.uta-net.com/song/265814/"]],
  ["That's My Life",[["シライシ紗トリ","FURUTA・Dr. Lilcom","豊住サトシ・松隈ケンタ"],"https://www.uta-net.com/song/252097/"]],
  ["That’s My Life",[["シライシ紗トリ","FURUTA・Dr. Lilcom","豊住サトシ・松隈ケンタ"],"https://www.uta-net.com/song/252097/"]],
  ["Sa-Ra-Band 〜恋するマーズ〜",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/252095/"]],
  ["Sa-Ra-Band ～恋するマーズ～",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/252095/"]],
  ["どういうことなんだい?",[["にゃんぞぬデシ","にゃんぞぬデシ","野村陽一郎"],"https://www.uta-net.com/song/243577/"]],
  ["どういうことなんだい？",[["にゃんぞぬデシ","にゃんぞぬデシ","野村陽一郎"],"https://www.uta-net.com/song/243577/"]],
  ["BEAT MONSTER",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/243576/"]],
  ["Sa-Ra-Band 〜俺たち皿バンド〜",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/243575/"]],
  ["Sa-Ra-Band ～俺たち皿バンド～",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/243575/"]],
  ["万年皿組 〜皿組に夏がキタ〜",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/234120/"]],
  ["万年皿組 ～皿組に夏がキタ～",[["新井弘毅","新井弘毅","新井弘毅"],"https://www.uta-net.com/song/234120/"]],
  ["コトダマ",[["DISH//・小倉しんこう","DISH//・小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/230649/"]],
  ["求愛ラブダンス",[["DISH//・新井弘毅","DISH//・新井弘毅","宮下浩司"],"https://www.uta-net.com/song/230648/"]],
  ["JK//",[["DISH//・前山田健一","前山田健一",""],"https://www.uta-net.com/song/226852/"]],
  ["親のスネスゲーうめえっすね〜",[["DISH//・前山田健一","DISH//",""],"https://www.uta-net.com/song/226851/"]],
  ["親のスネスゲーうめえっすね～",[["DISH//・前山田健一","DISH//",""],"https://www.uta-net.com/song/226851/"]],
  ["大きな玉ねぎの下で",[["サンプラザ中野","嶋田陽一","Gk3"],"https://www.uta-net.com/song/226850/"]],
  ["俺たちルーキーズ",[["綾小路翔","西園寺瞳","梅原新"],"https://www.uta-net.com/song/196395/"]],
  ["イエ〜ィ!!☆夏休み",[["大黒摩季","春畑道哉","梅原新"],"https://www.uta-net.com/song/189328/"]],
  ["イエ～ィ!!☆夏休み",[["大黒摩季","春畑道哉","梅原新"],"https://www.uta-net.com/song/189328/"]],
  ["ら・ら・ら",[["大黒摩季","大黒摩季","山本聡"],"https://www.uta-net.com/song/220579/"]],
  ["モノクロ",[["TAKUMI・T-Cher h","TAKUMI","T-Cher h"],"https://www.uta-net.com/song/220578/"]],
  ["SIGH",[["RYUJI・久下真音","RYUJI","大沢圭一"],"https://www.uta-net.com/song/220576/"]],
  ["僕の太陽",[["MASAKI・Gk3","MASAKI","Gk3"],"https://www.uta-net.com/song/220575/"]],
  ["No One Else",[["JTR・日本語詞：藤林聖子","JTR","梅原新"],"https://www.uta-net.com/song/220574/"]],
  ["My memory",[["DISH//・小倉しんこう","DISH//","宮下浩司"],"https://www.uta-net.com/song/220573/"]],
  ["サクラボシ",[["DISH//・小倉しんこう","DISH//・小倉しんこう","梅原新"],"https://www.uta-net.com/song/220571/"]],
  ["トワイライト",[["田村歩美","田村歩美","田村歩美"],"https://www.uta-net.com/song/209909/"]],
  ["Running Road",[["DISH//・小倉しんこう","DISH//","宮下浩司"],"https://www.uta-net.com/song/209907/"]],
  ["WOW WAR TONIGHT 〜時には起こせよムーヴメント〜",[["小室哲哉","小室哲哉","Gk3"],"https://www.uta-net.com/song/209908/"]],
  ["WOW WAR TONIGHT ～時には起こせよムーヴメント～",[["小室哲哉","小室哲哉","Gk3"],"https://www.uta-net.com/song/209908/"]],
  ["クイズ!恋するキンコンカン!",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/196392/"]],
  ["THE PHANTOM",[["CHI-MEY","CHI-MEY",""],"https://www.uta-net.com/song/196391/"]],
  ["キット",[["田村歩美","田村歩美","田村歩美"],"https://www.uta-net.com/song/196393/"]],
  ["KLAP",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/189327/"]],
  ["暮れゆく空の彼方に",[["ysys","T-Cherh","T-Cher h"],"https://www.uta-net.com/song/189326/"]],
  ["We Are DISH//",[["前山田健一","前山田健一","JackPotBeats・前山田健一"],"https://www.uta-net.com/song/177747/"]],
  ["晴れるYA!",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/153763/"]],
  ["晴れるYA！",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/153763/"]],
  ["サイショの恋〜モテたくて〜",[["NAOTO","NAOTO","NAOTO"],"https://www.uta-net.com/song/165522/"]],
  ["サイショの恋～モテたくて～",[["NAOTO","NAOTO","NAOTO"],"https://www.uta-net.com/song/165522/"]],
  ["変顔でバイバイ!!",[["綾小路翔","星グランマニエ","梅原新"],"https://www.uta-net.com/song/175664/"]],
  ["LOL",[["Skylar Mones・Drew Ryan Scott・Jimmy Burney・Jonnie Forster・日本語詞：岡部波音","Skylar Mones・Drew Ryan Scott・Jimmy Burney・Jonnie Forster","梅原新"],"https://www.uta-net.com/song/177744/"]],
  ["ハングリー狂詩曲",[["JackPotBeats","JackPotBeats","JackPotBeats"],"https://www.uta-net.com/song/177743/"]],
  ["恵比寿物語",[["重永亮介","重永亮介",""],"https://www.uta-net.com/song/177742/"]],
  ["恵比寿物語〜unplugged ver.〜",[["重永亮介","重永亮介","T-Cher h"],"https://www.uta-net.com/song/177742/"]],
  ["恵比寿物語～unplugged ver.～",[["重永亮介","重永亮介","T-Cher h"],"https://www.uta-net.com/song/177742/"]],
  ["夢旅",[["Gk3","Gk3","重永亮介"],"https://www.uta-net.com/song/177740/"]],
  ["W-B-C “若人Baseball Classic”",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/175663/"]],
  ["GRAND HAPPY",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/165520/"]],
  ["マジで無理~SUPERムチャブラレターズ~",[["岡部波音","岡部波音","岡部波音"],"https://www.uta-net.com/song/160368/"]],
  ["マジで無理～SUPERムチャブラレターズ～",[["岡部波音","岡部波音","岡部波音"],"https://www.uta-net.com/song/160368/"]],
  ["君がいないと",[["小倉しんこう","小倉しんこう","梅原新"],"https://www.uta-net.com/song/160367/"]],
  ["いつかはメリークリスマス",[["前山田健一","前山田健一","前山田健一"],"https://www.uta-net.com/song/156171/"]],
  ["恋するSPY",[["APAZZI","APAZZI","APAZZI・渡辺拓也"],"https://www.uta-net.com/song/153762/"]],
  ["デート@ショッピングモール",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/153761/"]],
  ["デート＠ショッピングモール",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/153761/"]],
  ["こくっちゃえっつーの！",[["小倉しんこう","小倉しんこう","梅原新・小倉しんこう"],"https://www.uta-net.com/song/147880/"]],
  ["前へ",[["岡部波音","岡部波音",""],"https://www.uta-net.com/song/220566/"]],
  ["春イチゴ",[["オオヤギヒロオ","オオヤギヒロオ",""],"https://www.uta-net.com/song/220567/"]],
  ["言えやしないよ・・・",[["磯崎健史","磯崎健史",""],"https://www.uta-net.com/song/220568/"]],
  ["Dr.Please!!",[["浅利進吾","浅利進吾",""],"https://www.uta-net.com/song/220569/"]],
  ["secReT love",[["JackPotBeats","JackPotBeats",""],"https://www.uta-net.com/song/220570/"]],
  ["明日を見つめて",[["向井太一","CELSIOR COUPE・向井太一",""],"https://www.joysound.com/web/search/song/821502"]],
  ["誰にでもあるでしょう",[["SHIROSE from WHITE JAM","SHIROSE from WHITE JAM、Atsushi Shimada",""],"https://www.joysound.com/web/search/song/821503"]],
  ["SECRET",[["George(MOP of HEAD)","George(MOP of HEAD)",""],"https://www.joysound.com/web/search/song/821504"]],
  ["音花火",[["To-i","To-i・SaiP・岡部波音",""],"https://www.joysound.com/web/search/song/821505"]],
  ["また明日。",[["DISH//","DISH//",""],"https://utaten.com/lyric/nr15011586/"]],
]) discographyCredits.get("dish").set(title, credit);
if (!discographyCredits.has("prizmax")) discographyCredits.set("prizmax", new Map());
for (const [title, credit] of [
  ["Mysterious Eyes <New Version>",[["Kotaro Egami・DAIKI","Justin Morets・Kotaro Egami",""],"https://www.uta-net.com/song/226856/"]],
  ["Sing it !",[["TIM・DAIKI","WIN",""],"https://www.uta-net.com/song/226862/"]],
  ["愛をクダサイ",[["DAIKI・S.KAY・wisy","S.KAY","S.KAY・TECY VEGAS"],"https://www.uta-net.com/song/278902/"]],
  ["DANCE",[["Justin Reinstein・Didrik Thott・Jeff Miyahara","Justin Reinstein・Didrik Thott・Jeff Miyahara",""],"https://www.uta-net.com/song/266478/"]],
  ["yours",[["朝月のりこ・DAIKI","S.KAY","S.KAY"],"https://www.uta-net.com/song/243842/"]],
  ["Memory",[["Noda Akiko・DAIKI","Noda Akiko・楊慶豪","楊慶豪"],"https://www.uta-net.com/song/243841/"]],
  ["Are you ready?",[["Noda Akiko・DAIKI","久下真音","久下真音"],"https://www.uta-net.com/song/243840/"]],
  ["夢唄",[["WIN","WIN","S.KAY"],"https://www.uta-net.com/song/243839/"]],
  ["Orange Moon",[["wisy","S.KAY","S.KAY"],"https://www.uta-net.com/song/235036/"]],
  ["Woh!",[["Noda Akiko・DAIKI","Noda Akiko・楊慶豪","楊慶豪"],"https://www.uta-net.com/song/235035/"]],
  ["カフェオレ",[["WIN・DAIKI","WIN","K"],"https://www.uta-net.com/song/235034/"]],
  ["UP<UPBEAT",[["wisy","S.KAY","S.KAY"],"https://www.uta-net.com/song/205694/"]],
  ["It's Love",[["wisy","S.KAY",""],"https://www.uta-net.com/song/226855/"]],
  ["春空",[["YUUKI","WIN","堀倉彰"],"https://www.uta-net.com/song/205692/"]],
  ["Let`s prove it!!",[["S-KEY-A","Yasushi Watanabe","YASUSHI WATANABE"],"https://www.uta-net.com/song/205691/"]],
  ["Lonely summer days",[["wisy","S.KAY","S.KAY"],"https://www.uta-net.com/song/194643/"]],
  ["HUG & KISS",[["wisy","S.KAY","S.KAY"],"https://www.uta-net.com/song/194642/"]],
  ["If you",[["MIZUE","Hidefumi Usami","宇佐美秀文"],"https://www.uta-net.com/song/194641/"]],
  ["OUR ZONE",[["TIM・DAIKI","susumu-k","susumu-k"],"https://www.uta-net.com/song/188606/"]],
  ["Truth",[["TIM","WIN","susumu-k"],"https://www.uta-net.com/song/188605/"]],
  ["Without you",[["TIM","susumu-k","susumu-k"],"https://www.uta-net.com/song/188604/"]],
  ["I believe",[["TIM","susumu-k","susumu-k"],"https://www.uta-net.com/song/188603/"]],
]) discographyCredits.get("prizmax").set(title, credit);
if (!discographyCredits.has("magic-boyz")) discographyCredits.set("magic-boyz", new Map());
for (const [title, credit] of [
  ["ハッピーエンドマジック",[["Enjoy Music Club","Enjoy Music Club","Enjoy Music Club"],"https://www.uta-net.com/song/245133/"]],
  ["O.NE.DA.RI",[["SUSHIBOYS","SUSHIBOYS・タイプライター","SUSHIBOYS・タイプライター"],"https://www.uta-net.com/song/245132/"]],
  ["MAGiC HAND~マジヘン!~",[["LUNA","DJBA","DJBA"],"https://www.uta-net.com/song/245131/"]],
  ["PAC47",[["抹 a.k.a. ナンブヒトシ","Yohji Igarashi","Yohji Igarashi"],"https://www.uta-net.com/song/245130/"]],
  ["マジボのテーマ ~ Baby to Boy ~",[["トーマ・リュウト・マヒロ・ジョー","Yohji Igarashi",""],"https://www.uta-net.com/song/235129/"]],
  ["マジボのテーマ〜Baby to Boy〜",[["トーマ・リュウト・マヒロ・ジョー","Yohji Igarashi",""],"https://www.uta-net.com/song/235129/"]],
  ["MOTE☆MAGiC",[["BOO","BOO",""],"https://www.uta-net.com/song/235126/"]],
  ["俺の髪は黒",[["オカモトレイジ(OKAMOTO'S)","Yohji Igarashi",""],"https://www.uta-net.com/song/235125/"]],
  ["MAGiC SPELL ~ かけちゃうぞ!ぴっぴっぴっ ~",[["NIPPS・VIKN","nabepro",""],"https://www.uta-net.com/song/235124/"]],
  ["オレでしょ??",[["先代 J horse","DJ BAKU(KAIKOO)","DJ BAKU"],"https://www.uta-net.com/song/202475/"]],
  ["調子のってる⤴",[["上鈴木伯周","Taichi Master",""],"https://www.uta-net.com/song/235122/"]],
  ["ドンマイ ~ The Shock Doctrine Mix ~",[["NIPPS・VIKN","MACKA-CHIN",""],"https://www.uta-net.com/song/235120/"]],
  ["ドンマイ〜The Shock Doctorine Mix〜",[["NIPPS・VIKN","MACKA-CHIN",""],"https://www.uta-net.com/song/235120/"]],
]) discographyCredits.get("magic-boyz").set(title, credit);
