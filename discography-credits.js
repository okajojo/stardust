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
    ["Opening Ceremony -阿-","","Chaki Zulu","Chaki Zulu"],
    ["PLAY!","只野菜摘","KOHD","KOHD"],
    ["ダンシングタンク♡","只野菜摘、二牟礼卓巳","二牟礼知巳","GARLICBOYS"],
    ["MYSTERION","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）","invisible manners（平山大介・福山 整）"],
    ["満漢全席","ポチョムキン、YOSHI（餓鬼レンジャー）","KOJI oba、ポチョムキン、YOSHI（餓鬼レンジャー）","KOJI oba"],
    ["BUTTOBI!","前山田健一","前山田健一","日比野裕史"],
    ["ショービズ","KOUDAI IWATSUBO","maeshima soshi、KOUDAI IWATSUBO","maeshima soshi"],
    ["HAND","Amon Hayashi","Dirty Orange、Amon Hayashi","Dirty Orange"],
    ["Intermission -闍-","","Chaki Zulu","Chaki Zulu"],
    ["momo","只野菜摘","NARASAKI","NARASAKI"],
    ["なんとなく最低な日々","Mom","Mom","Mom"],
    ["stay gold","zopp","藤田卓也","藤田卓也"],
    ["月色Chainon ももいろクローバーZ ver.","白薔薇sumire","小坂明子","月蝕會議"],
    ["孤独の中で鳴るBeatっ！","の子","の子","釣 俊輔"],
    ["手紙","眉村ちあき","眉村ちあき","眉村ちあき、Numa"],
    ["また逢う日まで","阿久 悠","筒美京平","宗本康兵"],
    ["Closing Session -梨-","","Chaki Zulu","Chaki Zulu"],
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
];

const discographyCredits = new Map();
for (const [group, source, rows] of creditSources) {
  if (!discographyCredits.has(group)) discographyCredits.set(group, new Map());
  const credits = discographyCredits.get(group);
  for (const [title, ...names] of rows) credits.set(title, [names, source]);
}
