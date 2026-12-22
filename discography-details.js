"use strict";

// Verified release details, keyed by group and by release date and title.
const discographyDetails = {
  "momoclo": {
    "2013-04-10|5TH DIMENSION": {"tracks":[["CD",["Neo STARGATE","仮想ディストピア","猛烈宇宙交響曲・第七楽章「無限の愛」","5 The POWER","労働讃歌","ゲッダーン!","Z女戦争","月と銀紙飛行船","BIRTH Ø BIRTH","上球物語 -Carpe diem-","宙飛ぶ！お座敷列車","サラバ、愛しき悲しみたちよ","灰とダイヤモンド"]]],"trackSource":"https://www.kingrecords.co.jp/cs/g/gKICS-91899/"},
    "2013-06-05|入口のない出口": {"tracks":[["CD",["あの空へ向かって","MILKY WAY","ラフスタイル","ももいろパンチ","だいすき!!","Dream Wave","Hello･･･goodbye","気分はSuper Girl","最強パレパレード（ももクロVer.）","未来へススメ！","ツヨクツヨク","words of the mind-brandnew journey-","Believe","走れ！","きみゆき","ラフスタイル for ももいろクローバーZ","あの空へ向かって（Z Ver.）"]]],"trackSource":"https://www.momoclo.net/archives/discography/%E5%85%A5%E5%8F%A3%E3%81%AE%E3%81%AA%E3%81%84%E5%87%BA%E5%8F%A3"},
    "2016-02-17|AMARANTHUS": {"tracks":[["CD",["embryo -prologue-","WE ARE BORN","モノクロデッサン","ゴリラパンチ","武陵桃源なかよし物語","勝手に君に","青春賦","サボテンとリボン","デモンストレーション","仏桑花","泣いてもいいんだよ","Guns N' Diamond","バイバイでさようなら","HAPPY Re:BIRTHDAY"]]],"trackSource":"https://www.kingrecords.co.jp/cs/g/gKICS-93308/"},
    "2016-02-17|白金の夜明け": {"tracks":[["CD",["個のA、始まりのZ -prologue-","桃源郷","白金の夜明け","マホロバケーション","夢の浮世に咲いてみな","ROCK THE BOAT","希望の向こうへ","カントリーローズ -時の旅人-","イマジネーション","MOON PRIDE","Zの誓い","愛を継ぐもの","もっ黒ニナル果て","桃色空（ピンクゾラ）"]]],"trackSource":"https://www.kingrecords.co.jp/cs/g/gKICS-93309/"},
    "2018-05-23|桃も十、番茶も出花": {"tracks":[["共通収録 CD",["ももいろパンチ","未来へススメ！","行くぜっ！怪盗少女","ピンキージョーンズ","ミライボウル","Z伝説 ～終わりなき革命～","D'の純情","労働讃歌","猛烈宇宙交響曲・第七楽章「無限の愛」","Z女戦争","サラバ、愛しき悲しみたちよ","Neo STARGATE","BIRTH Ø BIRTH","GOUNN","泣いてもいいんだよ","MOON PRIDE","夢の浮世に咲いてみな","青春賦","Zの誓い","WE ARE BORN","マホロバケーション","ザ・ゴールデン・ヒストリー","BLAST！","笑一笑 ～シャオイーシャオ！～","クローバーとダイヤモンド"]],["DISC 3",["CONTRADICTION","走れ！","白い風","コノウタ","全力少女","黒い週末","仮想ディストピア","Link Link","桃色空（ピンクゾラ）","DNA狂詩曲（ラプソディ）","行くぜっ！怪盗少女 -ZZ ver.-","Z伝説 ～ファンファーレは止まらない～"]]],"trackSource":"https://www.kingrecords.co.jp/cs/g/gKICS-93700/"},
    "2023-03-08|祝典（LP盤）": {
      tracks: [
        ["LP",["Opening Ceremony -阿-","PLAY!","ダンシングタンク♡","MYSTERION","満漢全席","BUTTOBI!","ショービズ","HAND","Intermission -闍-","momo","なんとなく最低な日々","stay gold","月色Chainon ももいろクローバーZ ver.","孤独の中で鳴るBeatっ！","手紙","また逢う日まで","Closing Session -梨-"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/%E7%A5%9D%E5%85%B8%E3%80%90lp%E7%9B%A4%E3%80%91%EF%BC%88%E5%88%9D%E5%9B%9E%E9%99%90%E5%AE%9A%E7%94%9F%E7%94%A3%E7%9B%A4%EF%BC%89",
    },
    "2023-04-07|ZZ’s Ⅲ": {
      tracks: [
        ["配信",["ピンキージョーンズ -ZZ ver.-","CONTRADICTION -ZZ ver.-","Z女戦争 -ZZ ver.-","黒い週末 -ZZ ver.-","空のカーテン -ZZ ver.-","仮想ディストピア -ZZ ver.-","Link Link -ZZ ver.-","WE ARE BORN -ZZ ver.-","白金の夜明け -ZZ ver.-","BLAST！ -ZZ ver.-"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/zzs-%E2%85%B2",
    },
    "2023-04-21|いちごいちえ": {
      tracks: [
        ["配信",["いちごいちえ"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/%E7%B5%90%E6%88%9015%E5%91%A8%E5%B9%B4%E8%A8%98%E5%BF%B5%E3%82%BD%E3%83%B3%E3%82%B0%E3%80%8C%E3%81%84%E3%81%A1%E3%81%94%E3%81%84%E3%81%A1%E3%81%88%E3%80%8D",
    },
    "2023-05-17|ヒカリミチ": {
      tracks: [
        ["配信",["ヒカリミチ"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/hikarimichi",
    },
    "2023-05-17|ももいろクローバーZ MUSIC VIDEO CLIPS Ⅱ": {
      tracks: [
        ["ミュージックビデオ",["ザ・ゴールデン・ヒストリー","DECORATION","BLAST！","境界のペンデュラム","笑一笑 ～シャオイーシャオ！～","クローバーとダイヤモンド","Re:Story","あんた飛ばしすぎ!!","天国のでたらめ","GODSPEED","Sweet Wanderer","The Diamond Four","おどるポンポコリン","stay gold","PLAY!","月色Chainon Animation Music Video","モノクロデッサン -ZZ ver.-","ニッポン笑顔百景 -ZZ ver.-","BUTTOBI!","HAND","MYSTERION","ショービズ","なんとなく最低な日々","一味同心","Majoram Therapie","いちごいちえ","ヒカリミチ"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/music-video-clips-%E2%85%B1",
    },
    "2023-06-02|ももいろクローバーZ 〜アイドルの向こう側〜 特別上映版": {
      tracks: [
        ["本編 Blu-ray",["ドキュメンタリー映画 特別上映版"]],
        ["特典 DVD",["メンバー自撮りトーク・ディレクターズカット版","初日舞台挨拶","大ヒット御礼舞台挨拶"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/%E3%80%8C%E3%82%82%E3%82%82%E3%81%84%E3%82%8D%E3%82%AF%E3%83%AD%E3%83%BC%E3%83%90%E3%83%BCz-%E3%80%9C%E3%82%A2%E3%82%A4%E3%83%89%E3%83%AB%E3%81%AE%E5%90%91%E3%81%93%E3%81%86%E5%81%B4%E3%80%9C%E3%80%88",
    },
    "2023-07-21|Re:volution": {
      tracks: [
        ["配信",["Re:volution"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/230721_%E3%80%8Crevolution%E3%80%8D",
    },
    "2023-08-02|ももいろクリスマス2022 LOVE": {
      tracks: [
        ["DAY1",["ミライボウル","SECRET LOVE STORY","一味同心","stay gold","Majoram Therapie","真冬のサンサンサマータイム","白金の夜明け","GOUNN","JUMP!!!!!","手紙","サンタさん -ZZ ver.-","走れ！ -ZZ ver.-","行くぜっ！怪盗少女 -ZZ ver.-","猛烈宇宙交響曲・第七楽章「無限の愛」","レディ・メイ","L.O.V.E","愛を継ぐもの","仏桑花","一粒の笑顔で…","白い風","今宵、ライブの下で","僕等のセンチュリー"]],
        ["DAY2",["愛を継ぐもの","SECRET LOVE STORY","MOON PRIDE","stay gold","Majoram Therapie","真冬のサンサンサマータイム","白金の夜明け","境界のペンデュラム","JUMP!!!!!","手紙","サンタさん -ZZ ver.-","ザ・ゴールデン・ヒストリー","行くぜっ！怪盗少女 -ZZ ver.-","猛烈宇宙交響曲・第七楽章「無限の愛」","レディ・メイ","L.O.V.E","ミライボウル","仏桑花","一粒の笑顔で…","空のカーテン","今宵、ライブの下で","白い風"]],
      ],
      performances: [
        ["2022/12/24（DAY1）","さいたまスーパーアリーナ","https://www.momoclo.net/archives/discography/230802-2","momoclo","momoclo-history-20221224"],
        ["2022/12/25（DAY2）","さいたまスーパーアリーナ","https://www.momoclo.net/archives/discography/230802-2","momoclo","momoclo-history-20221225"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/230802-2",
    },
    "2023-08-04|MONONOFU NIPPON feat. 布袋寅泰": {
      tracks: [
        ["配信",["MONONOFU NIPPON feat. 布袋寅泰"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/230804_mononofu-nippon",
    },
    "2023-08-25|代々木無限大記念日 (Live at 国立代々木競技場 第一体育館 2023.5.17)": {
      tracks: [
        ["DAY2",["overture 〜ももいろクローバーZ参上！！〜","行くぜっ！怪盗少女 -ZZ ver.-","ダンシングタンク♡","ピンキージョーンズ -ZZ ver.-","サラバ、愛しき悲しみたちよ","Z伝説 〜ファンファーレは止まらない〜","吼えろ","stay gold","労働讃歌","Z女戦争","笑一笑 〜シャオイーシャオ！〜","Nightmare Before Catharsis","CONTRADICTION","ゴリラパンチ","MYSTERION","BIONIC CHERRY","コノウタ","ツヨクツヨク","クローバーとダイヤモンド","スターダストセレナーデ","Downtown Momoclo Band紹介","走れ！ -ZZ ver.-","ヒカリミチ","いちごいちえ","あの空へ向かって"]],
      ],
      performances: [
        ["2023/05/17（DAY2）","国立代々木競技場 第一体育館","https://www.momoclo.net/archives/discography/%E4%BB%A3%E3%80%85%E6%9C%A8%E7%84%A1%E9%99%90%E5%A4%A7%E8%A8%98%E5%BF%B5%E6%97%A5-live-at-%E5%9B%BD%E7%AB%8B%E4%BB%A3%E3%80%85%E6%9C%A8%E7%AB%B6%E6%8A%80%E5%A0%B4-%E7%AC%AC%E4%B8%80%E4%BD%93%E8%82%B2","momoclo","momoclo-history-20230517"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/%E4%BB%A3%E3%80%85%E6%9C%A8%E7%84%A1%E9%99%90%E5%A4%A7%E8%A8%98%E5%BF%B5%E6%97%A5-live-at-%E5%9B%BD%E7%AB%8B%E4%BB%A3%E3%80%85%E6%9C%A8%E7%AB%B6%E6%8A%80%E5%A0%B4-%E7%AC%AC%E4%B8%80%E4%BD%93%E8%82%B2",
    },
    "2023-10-04|代々木無限大記念日 ももいろクローバーZ 15th Anniversary": {
      tracks: [
        ["DAY1",["行くぜっ！怪盗少女 -ZZ ver.-","ダンシングタンク♡","ピンキージョーンズ -ZZ ver.-","サラバ、愛しき悲しみたちよ","Z伝説 〜ファンファーレは止まらない〜","吼えろ","stay gold","労働讃歌","Z女戦争","笑一笑 〜シャオイーシャオ！〜","Nightmare Before Catharsis","CONTRADICTION","ワニとシャンプー","MYSTERION","キミとセカイ","コノウタ","ツヨクツヨク","クローバーとダイヤモンド","スターダストセレナーデ","走れ！ -ZZ ver.-","ヒカリミチ","いちごいちえ","あの空へ向かって"]],
        ["DAY2",["行くぜっ！怪盗少女 -ZZ ver.-","ダンシングタンク♡","ピンキージョーンズ -ZZ ver.-","サラバ、愛しき悲しみたちよ","Z伝説 〜ファンファーレは止まらない〜","吼えろ","stay gold","労働讃歌","Z女戦争","笑一笑 〜シャオイーシャオ！〜","Nightmare Before Catharsis","CONTRADICTION","ゴリラパンチ","MYSTERION","BIONIC CHERRY","コノウタ","ツヨクツヨク","クローバーとダイヤモンド","スターダストセレナーデ","走れ！ -ZZ ver.-","ヒカリミチ","いちごいちえ","あの空へ向かって"]],
      ],
      performances: [
        ["2023/05/16（DAY1）","国立代々木競技場 第一体育館","https://www.momoclo.net/archives/discography/mugendai_15th-anniversary","momoclo","momoclo-history-20230516"],
        ["2023/05/17（DAY2）","国立代々木競技場 第一体育館","https://www.momoclo.net/archives/discography/mugendai_15th-anniversary","momoclo","momoclo-history-20230517"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/mugendai_15th-anniversary",
    },
    "2023-10-27|誓い未来": {
      tracks: [
        ["配信",["誓い未来"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/231027_%E8%AA%93%E3%81%84%E6%9C%AA%E6%9D%A5",
    },
    "2023-12-24|マツケンサンバⅡ×行くぜっ！怪盗少女 -TeddyLoid ULTRA MASHUP ver.-": {
      tracks: [
        ["配信",["マツケンサンバⅡ×行くぜっ！怪盗少女 -TeddyLoid ULTRA MASHUP ver.-"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/231223_%E3%80%8C%E3%83%9E%E3%83%84%E3%82%B1%E3%83%B3%E3%82%B5%E3%83%B3%E3%83%90%E2%85%B1x%E8%A1%8C%E3%81%8F%E3%81%9C%E3%81%A3%EF%BC%81%E6%80%AA%E7%9B%97%E5%B0%91%E5%A5%B3-teddyloid-ultra-mashup",
    },
    "2024-02-09|Brand New Day": {
      tracks: [
        ["配信",["Brand New Day"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/240209_brand-new-day",
    },
    "2024-04-12|Heroes": {
      tracks: [
        ["配信",["Heroes"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/240412_%E3%80%8Cheroes%E3%80%8D",
    },
    "2024-04-26|Cross Dimension": {
      tracks: [
        ["配信",["Cross Dimension"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/240426_%E3%80%8Ccross-dimension%E3%80%8D",
    },
    "2024-05-08|イドラ": {
      tracks: [
        ["アルバム本編",["序章 -revelation-","Heroes","Brand New Day","Re:volution","MEKIMEKI","MONONOFU NIPPON feat. 布袋寅泰","一味同心","桃照桃神","Majoram Therapie","追憶のファンファーレ","いちごいちえ","L.O.V.E","Friends Friends Friends","誓い未来","idola"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/240508_idola",
    },
    "2024-06-28|レナセールセレナーデ": {
      tracks: [
        ["配信",["レナセールセレナーデ"]],
      ],
      jacket: "https://www.momoclo.net/archives/news/240627_02",
    },
    "2024-08-28|レナセールセレナーデ": {
      tracks: [
        ["ももクロ盤 CD",["レナセールセレナーデ","Burn your Beat","レナセールセレナーデ（off vocal ver.）","Burn your Beat（off vocal ver.）"]],
        ["転スラ盤の追加曲",["レナセールセレナーデ（TV size）"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/240628_%E3%83%AC%E3%83%8A%E3%82%BB%E3%83%BC%E3%83%AB%E3%82%BB%E3%83%AC%E3%83%8A%E3%83%BC%E3%83%87",
    },
    "2024-10-04|やわく恋して 〜ずっと僕らでいられますように〜": {
      tracks: [
        ["配信",["やわく恋して 〜ずっと僕らでいられますように〜"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/241004_%E3%80%8C%E3%82%84%E3%82%8F%E3%81%8F%E6%81%8B%E3%81%97%E3%81%A6-%E3%80%9C%E3%81%9A%E3%81%A3%E3%81%A8%E5%83%95%E3%82%89%E3%81%A7%E3%81%84%E3%82%89%E3%82%8C%E3%81%BE%E3%81%99%E3%82%88%E3%81%86",
    },
    "2024-11-15|ももいろクリスマス2023 PLAYERS（ライブアルバム）": {
      tracks: [
        ["DAY2",["ももクリ2023 OPENING","momo","LOST CHILD","Re:volution","L.O.V.E","PLAY!","誓い未来","ゲッダーン!","ショービズ","BLAST！","HAND","加藤いづみとゴスペルシンガーズによる聖なる夜の合唱会","真冬のサンサンサマータイム","サンタさん -ZZ ver.-","泣いちゃいそう冬","走れ！ -ZZ ver.-","空のカーテン","黒い週末","今宵、ライブの下で","桃色空","ロードショー","overture 〜ももいろクローバーZ参上！！〜","MONONOFU NIPPON feat. 布袋寅泰","白い風","また逢う日まで"]],
      ],
      performances: [
        ["2023/12/24（DAY2）","さいたまスーパーアリーナ","https://www.momoclo.net/archives/discography/241115_%E3%80%8C%E3%82%82%E3%82%82%E3%81%84%E3%82%8D%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%9E%E3%82%B92023-players-live-at-%E3%81%95%E3%81%84%E3%81%9F%E3%81%BE%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%82%A2","momoclo","momoclo-history-20231224"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/241115_%E3%80%8C%E3%82%82%E3%82%82%E3%81%84%E3%82%8D%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%9E%E3%82%B92023-players-live-at-%E3%81%95%E3%81%84%E3%81%9F%E3%81%BE%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%82%A2",
    },
    "2024-12-18|ももいろクリスマス2023 PLAYERS": {
      tracks: [
        ["DAY1",["momo","LOST CHILD","Re:volution","L.O.V.E","PLAY!","誓い未来","ゲッダーン!","カントリーローズ -時の旅人-","BLAST！","HAND","真夏のサンサンサマータイム","サンタさん -ZZ ver.-","泣いちゃいそう冬","走れ！ -ZZ ver.-","きみゆき","黒い週末","今宵、ライブの下で","桃色空","ショービス","MONONOFU NIPPON feat. 布袋寅泰","白い風","また逢う日まで"]],
        ["DAY2",["momo","LOST CHILD","Re:volution","L.O.V.E","PLAY!","誓い未来","ゲッダーン!","ショービズ","BLAST！","HAND","真夏のサンサンサマータイム","サンタさん -ZZ ver.-","泣いちゃいそう冬","走れ！ -ZZ ver.-","空のカーテン","黒い週末","今宵、ライブの下で","桃色空","ロードショー","MONONOFU NIPPON feat. 布袋寅泰","白い風","また逢う日まで"]],
      ],
      performances: [
        ["2023/12/23（DAY1）","さいたまスーパーアリーナ","https://www.momoclo.net/momochri2023/","momoclo","momoclo-history-20231223"],
        ["2023/12/24（DAY2）","さいたまスーパーアリーナ","https://www.momoclo.net/momochri2023/","momoclo","momoclo-history-20231224"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/20241218_%E3%80%8E%E3%82%82%E3%82%82%E3%81%84%E3%82%8D%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%9E%E3%82%B92023-players%E3%80%8Flive-blu-ray-dvd",
    },
    "2025-03-14|第2回ももクロ一座特別公演「CHANGE THE FUTURE！～未来を変えろ～」": {
      tracks: [
        ["第一部",["大江戸ミュージカル「CHANGE THE FUTURE！ ～未来を変えろ～」"]],
        ["第二部",["overture 〜ももいろクローバーZ参上！！〜","MONONOFU NIPPON feat. 布袋寅泰","CONTRADICTION","孤独の中で鳴るBeatっ！","モノクロデッサン -ZZ ver.-","誓い未来","走れ！ -ZZ ver.-"]],
      ],
      performances: [
        ["2023/11/25〜12/03（上演期間）","明治座","https://www.momoclo.net/archives/discography/241226_%E7%AC%AC2%E5%9B%9E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E4%B8%80%E5%BA%A7%E7%89%B9%E5%88%A5%E5%85%AC%E6%BC%94%E3%80%8Cchange-the-future%EF%BC%81%EF%BD%9E%E6%9C%AA%E6%9D%A5%E3%82%92%E5%A4%89"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/241226_%E7%AC%AC2%E5%9B%9E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E4%B8%80%E5%BA%A7%E7%89%B9%E5%88%A5%E5%85%AC%E6%BC%94%E3%80%8Cchange-the-future%EF%BC%81%EF%BD%9E%E6%9C%AA%E6%9D%A5%E3%82%92%E5%A4%89",
    },
    "2025-03-19|ももクロ春の一大事2024 in 亀岡市 〜笑顔のチカラ つなげるオモイ〜": {
      tracks: [
        ["DAY1",["MONONOFU NIPPON feat. 布袋寅泰","GODSPEED","孤独の中で鳴るBeatっ！","行く春来る春","ザ・ゴールデン・ヒストリー","MORE WE DO!","HERO","ニッポン笑顔百景 -ZZ ver.-","なんとなく最低な日々","労働讃歌","BIONIC CHERRY","ももクロの令和ニッポン万歳！","走れ！ -ZZ ver.-","桃色空（ルビ：ピンクゾラ）","スターダストセレナーデ","いつか君が","キミノアト","Brand New Day","Re:volution","Heroes","吼えろ"]],
        ["DAY2",["夢の浮世に咲いてみな","Re:volution","仮想ディストピア","行く春来る春","ツヨクツヨク","PUSH","HERO","笑一笑 ～シャオイーシャオ！～","誓い未来","キミノアト","宙飛ぶ！お座敷列車","ももクロの令和ニッポン万歳！","走れ！ -ZZ ver.-","スターダストセレナーデ","ロマンティックこんがらがってる","青春賦","Brand New Day","Chai Maxx","上球物語 -Carpe diem-","Heroes","バイバイでさようなら"]],
        ["特典映像・2023年福山市公演 DAY2",["WE ARE BORN","行く春来る春","走れ！ -ZZ ver.-","CONTRADICTION","カントリーローズ -時の旅人-","笑ー笑 ～シャオイーシャオ！～","MOON PRIDE","月色Chainon","Majoram Therapie","オレンジノート","Chai Maxx","ロマンティックこんがらがってる","勝手に君に","行くぜっ！怪盗少女 -ZZ ver.-","クローバーとダイヤモンド","仮想ディストピア","L.O.V.E","HERO","いちごいちえ","白金の夜明け","また逢う日まで"]],
      ],
      performances: [
        ["2024/04/13（DAY1）","亀岡運動公園","https://www.momoclo.net/archives/discography/%E3%80%8E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E6%98%A5%E3%81%AE%E4%B8%80%E5%A4%A7%E4%BA%8B2024-in-%E4%BA%80%E5%B2%A1%E5%B8%82-%E3%80%9C%E7%AC%91%E9%A1%94%E3%81%AE%E3%83%81%E3%82%AB%E3%83%A9-%E3%81%A4","momoclo","momoclo-history-20240413"],
        ["2024/04/14（DAY2）","亀岡運動公園","https://www.momoclo.net/archives/discography/%E3%80%8E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E6%98%A5%E3%81%AE%E4%B8%80%E5%A4%A7%E4%BA%8B2024-in-%E4%BA%80%E5%B2%A1%E5%B8%82-%E3%80%9C%E7%AC%91%E9%A1%94%E3%81%AE%E3%83%81%E3%82%AB%E3%83%A9-%E3%81%A4","momoclo","momoclo-history-20240414"],
        ["2023/04/23（特典映像）","福山通運ローズスタジアム","https://www.momoclo.net/archives/discography/%E3%80%8E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E6%98%A5%E3%81%AE%E4%B8%80%E5%A4%A7%E4%BA%8B2024-in-%E4%BA%80%E5%B2%A1%E5%B8%82-%E3%80%9C%E7%AC%91%E9%A1%94%E3%81%AE%E3%83%81%E3%82%AB%E3%83%A9-%E3%81%A4","momoclo","momoclo-history-20230423"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/%E3%80%8E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E6%98%A5%E3%81%AE%E4%B8%80%E5%A4%A7%E4%BA%8B2024-in-%E4%BA%80%E5%B2%A1%E5%B8%82-%E3%80%9C%E7%AC%91%E9%A1%94%E3%81%AE%E3%83%81%E3%82%AB%E3%83%A9-%E3%81%A4",
    },
    "2025-04-30|Acceleration": {
      tracks: [
        ["配信",["Acceleration"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/250430_%E3%80%8Cacceleration%E3%80%8D",
    },
    "2025-05-28|Event Horizon": {
      tracks: [
        ["先行配信",["Event Horizon"]],
      ],
      jacket: "https://www.momoclo.net/archives/news/250527_01",
    },
    "2025-07-16|Cosmic Commotion": {
      tracks: [
        ["配信",["Cosmic Commotion"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/250716_%E3%80%8Ccosmic-commotion%E3%80%8D",
    },
    "2025-07-23|Event Horizon": {
      tracks: [
        ["通常盤 CD",["Event Horizon","Cosmic Commotion","可視光線","Event Horizon (off vocal ver.)","Cosmic Commotion (off vocal ver.)","可視光線 (off vocal ver.)"]],
        ["初回限定盤 CD",["Event Horizon","Cosmic Commotion","Event Horizon (GAB edition)","Event Horizon (off vocal ver.)","Cosmic Commotion (off vocal ver.)"]],
        ["配信",["Event Horizon","Cosmic Commotion","可視光線","Event Horizon (GAB edition)","Cosmic Commotion（Sped Up ver.）"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/250702_%E3%80%8Cevent-horizon%E3%80%8D",
    },
    "2025-12-10|ももいろクリスマス2024 -HOLY 4D NIGHT-": {
      tracks: [
        ["DAY1",["真冬のサンサンサマータイム","CONTRADICTION","桃照桃神","マリンブルー","JUMP!!!!!","笑一笑 ～シャオイーシャオ！～","ニッポン笑顔百景 -ZZ ver.-","ポジティブ・アテンションプリーズ！","ハッピー♡スイート♡バースデー！","HOLIDAY","Friends Friends Friends","SECRET LOVE STORY","今宵、ライブの下で","きみゆき","空のカーテン","ukiukihuman!","デモンストレーション","BIRTH Ø BIRTH","追憶のファンファーレ","灰とダイヤモンド","レナセールセレナーデ","やわく恋して 〜ずっと僕らでいられますように〜","Chai Maxx ZERO","サンタさん -ZZ ver.-"]],
        ["DAY2",["WE ARE BORN","MONONOFU NIPPON feat. 布袋寅泰","桃照桃神","Spicy Girl","JUMP!!!!!","ザ・ゴールデン・ヒストリー","みてみて☆こっちっち","Sing! Swing! X’mas!","My Hamburger Boy（浮気なハンバーガーボーイ）","HOLIDAY","Friends Friends Friends","ヘンな期待しちゃ駄目だよ…?♡","今宵、ライブの下で","Hanabi","空のカーテン","クリスマスしよ♡","BLAST！","momo","Heroes","白い風","レナセールセレナーデ","やわく恋して 〜ずっと僕らでいられますように〜","僕等のセンチュリー","サンタさん -ZZ ver.-"]],
      ],
      performances: [
        ["2024/12/21（DAY1）","さいたまスーパーアリーナ","https://www.momoclo.net/momochri2024/index.html","momoclo","momoclo-history-20241221"],
        ["2024/12/22（DAY2）","さいたまスーパーアリーナ","https://www.momoclo.net/momochri2024/index.html","momoclo","momoclo-history-20241222"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/20251210_%E3%80%8C%E3%82%82%E3%82%82%E3%81%84%E3%82%8D%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%9E%E3%82%B92024%E3%80%8D",
    },
    "2026-03-04|ももクロ夏のバカ騒ぎ2025（ライブアルバム）": {
      tracks: [
        ["DAY1",["OPENING","overture ～ももいろクローバーＺ参上！！～","Re:volution","DNA狂詩曲","ワニとシャンプー","CONTRADICTION","BIONIC CHERRY","Acceleration","ココ☆ナツ","ROCK THE BOAT","ももいろ太鼓どどんが節","stay gold","行くぜっ！怪盗少女 ｰZZ ver.-","孤独の中で鳴るBeatっ！","走れ！ -ZZ ver.-","Hanabi","BLAST！","GODSPEED","ツヨクツヨク","Event Horizon","Re:Story","ENCORE","天手力男","ニッポン笑顔百景 -ZZ ver.-","Downtown Momoclo Band紹介","コノウタ","やわく恋して ～ずっと僕らでいられますように～"]],
        ["DAY2",["OPENING","overture ～ももいろクローバーＺ参上！！～","天手力男","ロードショー","ワニとシャンプー","泣いてもいいんだよ","MONONOFU NIPPON feat. 布袋寅泰","Nightmare Before Catharsis","ココ☆ナツ","堂々平和宣言","ももいろ太鼓どどんが節","Re:volution","行くぜっ！怪盗少女 ｰZZ ver.-","Chai Maxx","走れ！ -ZZ ver.-","Re:Story","一味同心 feat. 新発田はるいち合唱団","BLAST！","On Your Mark","ツヨクツヨク","Acceleration","Hanabi","ENCORE","Event Horizon","レナセールセレナーデ","Downtown Momoclo Band紹介","愛を継ぐもの","キミノアト"]],
      ],
      performances: [
        ["2025/08/02（DAY1）","横浜スタジアム","https://www.momoclo.net/archives/discography/260304_%E3%80%8E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E5%A4%8F%E3%81%AE%E3%83%90%E3%82%AB%E9%A8%92%E3%81%8E2025%E3%80%8F%E3%83%A9%E3%82%A4%E3%83%96%E3%82%A2%E3%83%AB%E3%83%90%E3%83%A0","momoclo","momoclo-history-20250802"],
        ["2025/08/03（DAY2）","横浜スタジアム","https://www.momoclo.net/archives/discography/260304_%E3%80%8E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E5%A4%8F%E3%81%AE%E3%83%90%E3%82%AB%E9%A8%92%E3%81%8E2025%E3%80%8F%E3%83%A9%E3%82%A4%E3%83%96%E3%82%A2%E3%83%AB%E3%83%90%E3%83%A0","momoclo","momoclo-history-20250803"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/260304_%E3%80%8E%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E5%A4%8F%E3%81%AE%E3%83%90%E3%82%AB%E9%A8%92%E3%81%8E2025%E3%80%8F%E3%83%A9%E3%82%A4%E3%83%96%E3%82%A2%E3%83%AB%E3%83%90%E3%83%A0",
    },
    "2026-03-04|ハマの夜祭り番長襲名記念ももクロ夏のバカ騒ぎ2025 in 横浜スタジアム": {
      tracks: [
        ["DAY1",["Re:volution","DNA狂詩曲(ルビ：ラプソディ)","ワニとシャンプー","CONTRADICTION","BIONIC CHERRY","Acceleration","ココ☆ナツ","ROCK THE BOAT","ももいろ太鼓どどんが節","stay gold","行くぜっ！怪盗少女 -ZZ ver.-","孤独の中で鳴るBeatっ！","走れ！ -ZZ ver.-","Hanabi","BLAST！","GODSPEED","ツヨクツヨク","Event Horizon","Re:Story","天手力男","ニッポン笑顔百景 -ZZ ver.-","コノウタ","やわく恋して ～ずっと僕らでいられますように～"]],
        ["DAY2",["天手力男","ロードショー","ワニとシャンプー","泣いてもいいんだよ","MONONOFU NIPPON feat. 布袋寅泰","Nightmare Before Catharsis","ココ☆ナツ","堂々平和宣言","ももいろ太鼓どどんが節","Re:volution","行くぜっ！怪盗少女 -ZZ ver.-","Chai Maxx","走れ！ -ZZ ver.-","Re:Story","一味同心 feat. 新発田はるいち合唱団","BLAST！","On Your Mark","ツヨクツヨク","Acceleration","Hanabi","Event Horizon","レナセールセレナーデ","愛を継ぐもの","キミノアト"]],
      ],
      performances: [
        ["2025/08/02（DAY1）","横浜スタジアム","https://www.momoclo.net/archives/discography/260304_%E3%80%8E%E3%83%8F%E3%83%9E%E3%81%AE%E5%A4%9C%E7%A5%AD%E3%82%8A%E7%95%AA%E9%95%B7%E8%A5%B2%E5%90%8D%E8%A8%98%E5%BF%B5%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E5%A4%8F%E3%81%AE%E3%83%90%E3%82%AB","momoclo","momoclo-history-20250802"],
        ["2025/08/03（DAY2）","横浜スタジアム","https://www.momoclo.net/archives/discography/260304_%E3%80%8E%E3%83%8F%E3%83%9E%E3%81%AE%E5%A4%9C%E7%A5%AD%E3%82%8A%E7%95%AA%E9%95%B7%E8%A5%B2%E5%90%8D%E8%A8%98%E5%BF%B5%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E5%A4%8F%E3%81%AE%E3%83%90%E3%82%AB","momoclo","momoclo-history-20250803"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/260304_%E3%80%8E%E3%83%8F%E3%83%9E%E3%81%AE%E5%A4%9C%E7%A5%AD%E3%82%8A%E7%95%AA%E9%95%B7%E8%A5%B2%E5%90%8D%E8%A8%98%E5%BF%B5%E3%82%82%E3%82%82%E3%82%AF%E3%83%AD%E5%A4%8F%E3%81%AE%E3%83%90%E3%82%AB",
    },
    "2026-05-01|ムネモシュネ": {
      tracks: [
        ["配信",["ムネモシュネ"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/260501_%E3%80%8C%E3%83%A0%E3%83%8D%E3%83%A2%E3%82%B7%E3%83%A5%E3%83%8D%E3%80%8D",
    },
    "2026-06-17|SECOND ROUTE": {
      tracks: [
        ["配信",["SECOND ROUTE"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/260617_%E3%80%8Csecond-route%E3%80%8D",
    },
    "2026-07-03|会心の一劇": {
      tracks: [
        ["配信",["会心の一劇"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/260703_%E3%80%8C%E4%BC%9A%E5%BF%83%E3%81%AE%E4%B8%80%E5%8A%87%E3%80%8D",
    },
    "2026-08-19|Momoiro Christmas 2025 ODYSSEY": {
      tracks: [
        ["DAY1",["今宵、ライブの下で","Wee-Tee-Wee-Tee","MOON PRIDE","猛烈宇宙交響曲・第七楽章「無限の愛」","Cosmic Commotion","サンタさん -ZZ ver.-","夢の浮世に咲いてみな","MYSTERION","サラバ、愛しき悲しみたちよ","Heroes","月色Chainon","一粒の笑顔で…","白い風","idola","行くぜっ！怪盗少女 -ZZ ver.-","CONTRADICTION","僕らのセンチュリー","レナセールセレナーデ","可視光線","月と銀紙飛行船","L.O.V.E.","HOLIDAY","いちごいちえ","モノクロデッサン -ZZ ver.-"]],
        ["DAY2",["今宵、ライブの下で","Wee-Tee-Wee-Tee","MOON PRIDE","Event Horizon","Cosmic Commotion","サンタさん -ZZ ver.-","夢の浮世に咲いてみな","MYSTERION","サラバ、愛しき悲しみたちよ","Heroes","月色Chainon","きみゆき","白い風","idola","行くぜっ！怪盗少女 -ZZ ver.-","CONTRADICTION","SECRET LOVE STORY","レナセールセレナーデ","可視光線","月と銀紙飛行船","L.O.V.E.","泣いちゃいそう冬","いちごいちえ","モノクロデッサン -ZZ ver.-"]],
      ],
      performances: [
        ["2025/12/20（DAY1）","さいたまスーパーアリーナ","https://www.momoclo.net/momochri2025/","momoclo","momoclo-history-20251220"],
        ["2025/12/21（DAY2）","さいたまスーパーアリーナ","https://www.momoclo.net/momochri2025/","momoclo","momoclo-history-20251221"],
      ],
      jacket: "https://www.momoclo.net/archives/discography/20260819_%E3%80%8Emomoiro-christmas-2025-odyssey%E3%80%8F",
    },
    "2026-08-26|無 我 夢 中": {
      tracks: [
        ["配信",["無 我 夢 中"]],
      ],
      jacket: "https://www.momoclo.net/archives/discography/260826_%E3%80%8C%E7%84%A1-%E6%88%91-%E5%A4%A2-%E4%B8%AD%E3%80%8D",
    },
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
    "2024-02-14|笑う門には服着る": {"tracks":[["CD",["Voyage","おとなりさん","愛のニルバーナ","沸き曲","FANTASTIC MIRAI","舞頂破","勲章","NEO首都移転計画","江戸女","縁爛","だれかのために生きる今日を"]]],"trackSource":"https://lp.p.pia.jp/article/news/311424/index.html"},
    "2013-06-19|首都移転計画": {"tracks":[["ナゴヤ・エディション",["首都移転計画","そこそこプレミアム","サマラバ","首都移転計画（off vocal）","そこそこプレミアム（off vocal）","サマラバ（off vocal）"]]],"trackSource":"https://wmg.jp/syachihoko/discography/10010"},
    "2013-10-30|愛の地球祭": {"tracks":[["全国盤",["愛の地球祭","勝手にハイブリッド","尾張の華","愛の地球祭（Off Vocal）","勝手にハイブリッド（Off Vocal）","尾張の華（Off Vocal）"]]],"trackSource":"https://wmg.jp/syachihoko/discography/10873"},
    "2014-05-14|いいくらし": {"tracks":[["乙女盤 CD",["いいくらし","エンジョイ人生","大好きっ！大好きっ！","いいくらし（off vocal）","エンジョイ人生（off vocal）","大好きっ！大好きっ！（off vocal）"]]],"trackSource":"https://wmg.jp/syachihoko/discography/11797"},
    "2015-09-30|いいじゃないか": {"tracks":[["通常盤 CD",["BASYAUMA ROCK","JOINT","NIGI2 WONDERLAND","ちぐはぐ・ランナーズ・ハイ","夢の途中"]]],"trackSource":"https://wmg.jp/syachihoko/discography/15760"},
    "2015-10-28|ええじゃないか": {"tracks":[["初回限定名古屋盤 CD",["J.A.N.A.I.C.A.","ラリラリホー","Shanga Lang","無重力で～と","ノッてけめんそーれ"]]],"trackSource":"https://wmg.jp/syachihoko/discography/15761"},
    "2017-10-18|しゃちBEST 2012-2017": {"tracks":[["DISC 1",["colors","乙女受験戦争","そこそこプレミアム","エンジョイ人生","恋人はスナイパー","OEOEO","抱きしめてアンセム","トリプルセブン","ザ・スターダストボウリング","尾張の華"]],["DISC 2",["ちぐはぐ・ランナーズ・ハイ","START","プロフェッショナル思春期","Sweet Memories","いいくらし","もーちょっと走れ！！！","ULTRA 超 MIRACLE SUPER VERY POWER BALL","It's New 世界","パレードは夜空を翔ける","でらディスコ"]]],"trackSource":"https://wmg.jp/syachihoko/discography/18533"},
    "2019-02-13|TEAM SHACHI": { tracks: [["strong energy盤（通常盤A）",["OVERTURE〜ORCA〜","ROSE FIGHTERS","Hello, TEAM SHACHI","グラブジャムン","You!","DREAMER","TEAM SHACHI RADIO 75.8〜放送中止になった伝説の回篇（2019.02.04 OA）"]]], trackSource: "https://wmg.jp/team-shachi/discography/20343" },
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
    "2020-07-08|恋のダンジョンUME": {"tracks":[["豪華スペシャルUFO盤 CD",["恋のダンジョンUME","プレイバックス","にじースターダスト-KiWi - MAD MAGICAL mix-","ナンバサンバイジャー -KiWi - MAD MAGICAL mix-","恋のダンジョンUME -instrumental-","プレイバックス -instrumental-"]]],"trackSource":"https://www.avexnet.jp/release/1017643"},
    "2016-04-13|ナナイロダンス": { tracks: [["おおきに！盤",["ナナイロダンス","にじースターダスト","桜色ストライプ"]]], trackSource: "https://www.kinokuniya.co.jp/f/dsg-10-4988064835317" },
    "2016-12-21|まいど！おおきに！": { tracks: [["TYPE-A DISC 1",["ありがとう たこやきレインボーです","ちちんぷいぷいぷい","めっちゃDISCO","尼崎テクノ","怒るでしかし！","恋するビリケンさん","どっとjpジャパーン!","ええねん","ナナイロダンス"]],["TYPE-A DISC 2",["overture～tacoture～","ナンバサンバイジャー","オーバー・ザ・たこやきレインボー (2016 Remaster)","なにわのはにわ (2016 Remaster)","絶唱!なにわで生まれた少女たち (2016 Remaster)","元気売りの少女 ～浪花名歌五十選～ (2016 Remaster)","クリぼっちONE DAY!! (2016 Remaster)","六甲たこおろし (2016 Remaster)"]]], trackSource: "https://www.kinokuniya.co.jp/f/dsg-10-4988064935345" },
    "2018-02-21|ダブルレインボー": { tracks: [["CD",["Double Rainbow -Introduction-","レインボーロード ～駆け出した靴～","じゆう！そう！フリーダム！","Pa Pa Pa Party","Whoop It Up!","輝け！おっサンシャイン！","卒業ラブテイスティ","RAINBOW ～私は私やねんから～","ネンジルノ","まねー!!マネー!?Money!!","虹色進化論","Double Rainbow -Reprise-"]]], trackSource: "https://avex.jp/tacoyaki-rainbow/index.html" },
    "2018-06-20|虹色進化論": { tracks: [["ミュージックカード",["虹色進化論","オーバー・ザ・たこやきレインボー (CLUB RAINBOW ver.)"]]], trackSource: "https://www.youtube.com/watch?v=3usVdMnlWVg" },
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
    "2015-03|コーヒーが飲めません": { tracks: [["CD",["コーヒーが飲めません","イチニノサン"]]], trackSource: "https://sd-milk.com/musics/19771" },
    "2021-11|Ribbon": { tracks: [["通常盤",["Ribbon","夜明け"]]], trackSource: "https://sd-milk.com/musics/19772" },
    "2026-02-18|爆裂愛してる／好きすぎて滅！": {
      tracks: [
        ["初回限定盤A CD",["爆裂愛してる","好きすぎて滅！","まちあわせ"]],
        ["初回限定盤Bのカップリング曲",["Love Drive"]],
        ["通常盤のカップリング曲",["クレッシェンド"]],
      ],
      trackSource: "https://sd-milk.com/musics/20217",
    },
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
    "2018-11-21|I’M SWAG": { tracks: [["A盤",["I’M SWAG","Sexy Beach Party Yes!!"]],["B盤",["I’M SWAG","What About This?"]],["C盤",["I’M SWAG","Everything’s Changing"]]], trackSource: "https://one-n-only.jp/musics/18897" },
    "2026-04-29|WARAiNA": { tracks: [["共通 CD",["WARAiNA","Samba de Night Fever","Beast Mode"]]], trackSource: "https://one-n-only.jp/musics/20419ONE" },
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
        ["通常盤 CD",["Fiesta","R.U.S.H","Free Hug","DOMINO","Too Much","Burn it out","Fight or Die"]],
        ["初回限定盤の追加曲",["ALL OUT"]],
      ],
      trackSource: "https://one-n-only.jp/musics/18870",
      spotify: ["2kU0rdGTwTmVj3xJMLPLrN","Special Edition"],
    },
  },
  "genjibu": {
    "2019-10-09|原因は自分にある。": { tracks: [["カップリングに「ラベンダー」を収録した形態",["原因は自分にある。","ラベンダー"]]], trackSource: "https://www.yodobashi.com/product/100000009003171252/" },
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
    "2013-06-19|I Can Hear": { tracks: [["通常盤",["I Can Hear","こくっちゃえっつーの!","TENKOUSEI","I Can Hear ～Instrumental～"]]], trackSource: "https://tower.jp/item/3233808" },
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
    "2024-02-28|indigo hour": {"tracks":[["CD",["Knock You Out!","Summer Glitter","BLUE DIZINESS","TWINKLE WINK","DRAMA QUEEN","CRYSTAL DROP","Hello another world","トーキョーズ・ウェイ！","STAY POP","kyo-do?"]]],"trackSource":"https://www.shiritsuebichu.jp/discography/indigo-hour/"},
    "2013-07-24|中人": {"tracks":[["CD",["Chuning!!(Interlude)","仮契約のシンデレラ(long ver.)","梅","あたしきっと無限ルーパー","R-O-B-O-C-K","高校廃止法案(Interlude)","放課後ゲタ箱ロッケンロールMX","大人はわかってくれない","体操","禁断のカルマ","誘惑したいや","チューニング真っ最中(Interlude)","いい湯かな？","手をつなごう","中人DANCE MUSIC","頑張ってる途中","あるあるフラダンス"]]],"trackSource":"https://www.sonymusic.co.jp/Music/Info/ebichu/ebichunin/index.html"},
    "2015-01-28|金八": {"tracks":[["CD",["私立恵比寿中学の日常(Prologue)：二乗の事情","金八DANCE MUSIC","未確認中学生X(金八ver.)","テブラデスキー～青春リバティ～","キングオブ学芸会のテーマ～Nu Skool Teenage Riot～","私立恵比寿中学の日常(Interlude)：早弁ラップ","バタフライエフェクト","ちちんぷい","U.B.U.(金八ver.)","フユコイ","PLAYBACK","幸せの貼り紙はいつも背中に","ハイタテキ！","大漁恵比寿節","買い物しようと町田へ","私立恵比寿中学の日常(Epilogue)：蛍の光(Demo)"]]],"trackSource":"https://www.shiritsuebichu.jp/discography/kinpachi/"},
    "2017-05-31|エビクラシー": {"tracks":[["CD",["ゑびすとてたまわんせむ","制服”報連相″ファンク","感情電車","紅の詩","コミックガール","さよならばいばいまたあした","なないろ","君のままで","藍色のMonday","春の嵐","フォーエバー中坊"]]],"trackSource":"https://www.shiritsuebichu.jp/discography/ebicracy/"},
    "2022-03-23|私立恵比寿中学": {"tracks":[["CD",["Anytime, Anywhere","イエローライト","きゅるん","ハッピーエンドとそれから","トキメキ的週末論","シュガーグレーズ","さよなら秘密基地","ナガレボシ","宇宙は砂時計","イヤフォン・ライオット"]]],"trackSource":"https://www.shiritsuebichu.jp/discography/shiritsuebichu/"},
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
    "2019-06-19|BGM": {"tracks":[["通常盤 CD",["Prologue -Message from Outta Space-","BDM","Killer Killer Smile","6STARS","崇シ増シ×××物語","己MYself","MEGRRY GO ROUND","無敵のビーナス","ハカタダンスホールベイベー","スターダスト","Number Shot","FORCES"]]],"trackSource":"https://www.jvcmusic.co.jp/-/Discography/A025402/VICL-65217.html"},
    "2016-04-20|おっしょい！": { tracks: [["聴きんしゃい盤（通常盤）",["おっしょい！","知っとっちゃん","さよならDESTINY","おっしょい！（inst）","知っとっちゃん（inst）","さよならDESTINY（inst）"]]], trackSource: "https://battengirls.com/musics/13598" },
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
    "2023-08-09|THE 東北産": {"tracks":[["通常盤 CD",["結び","わざとあざとエキスパート","どっち?こっち?どうすっぺ!","負けないうた","NIWAKA","飛ぶぞ!"]]],"trackSource":"https://madeintohoku.com/musics/13698"},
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
    "2019-08-21|octave": {"tracks":[["CD",["帰れない!","214","Magik Melody","灼熱とアイスクリーム","まわるまわるまわる","リンドバーグ","おねがいよ","グラジェネ","ねぇ、ローファー。","それは月曜日の9時のように","キラキラ","さいしょのさいしょ","せつないや"]]],"trackSource":"https://lp.p.pia.jp/article/news/61846/index.html"},
    "2023-12-20|青春小節～音楽紀行～": { tracks: [["CD",["We are...","Rising dream","wonder little love","TAiLWiND","カノープス","don't say Love","コズミック・フロート","ティーンスピリット","スーパーガール★センセーション","Glow-up-Days","つなぐ","We are...（reprise）"]]], trackSource: "https://www.teichiku.co.jp/artist/ukka/discography/TECI-1815.html" },
    "2025-11-19|青春小節～約束と衝動～": { tracks: [["通常盤",["Aonity","それは月曜日の9時のように ～10th ver.～","AM0805の交差点 ～10th ver.～","アフタヌーン・グラフィティ ～10th ver.～","コズミック・フロート ～10th ver.～","キラキラ ～10th ver.～","リンドバーグ ～10th ver.～","WINGS ～10th ver.～","Glow-up-Days ～10th ver.～","Rising dream ～10th ver.～","ラブパレード ～10th ver.～","恋、いちばんめ ～10th ver.～","リボンのひみつ","Re:RAY"]]], trackSource: "https://teichiku-shop.com/products/detail/TES0002LVH" },
    "2022-11-16|青春小節": {
      tracks: [
        ["CD",["アフタヌーン・グラフィティ","空想トラベル","Killer Lips","コリオリ","Viva La Vida","ラブパレード"]],
      ],
      trackSource: "https://www.teichiku.co.jp/artist/ukka/discography/TECI-1747.html",
      jacket: "https://www.teichiku.co.jp/artist/ukka/discography/TECI-1747.html",
    },
  },
  "hachimitsu-rocket": {
    "2018-03-07|おかしなわたしとはちみつのきみ": {"tracks":[["PCCA-4641 CD",["おかしなわたしとはちみつのきみ","バカイズム","おかしなわたしとはちみつのきみ（off vocal）","バカイズム（off vocal）"]]],"trackSource":"https://www.billboard-japan.com/goods/detail/579615"},
    "2018-03-07|はちみつロケット ～黄金の七人～": { tracks: [["通常盤",["はちみつロケット ～黄金の七人～","フレンドリーム","はちみつロケット ～黄金の七人～（off vocal）","フレンドリーム（off vocal）"]]], trackSource: "https://www.youtube.com/watch?v=Ee6rtYfE_2U" },
    "2018-08-08|花火と漫画とチョコと雨": {
      tracks: [
        ["通常盤",["花火と漫画とチョコと雨","MOTTO MOTTO!!","花火と漫画とチョコと雨 (off vocal)","MOTTO MOTTO!! (off vocal)"]],
      ],
      trackSource: "https://www.youtube.com/watch?v=vmAbZBQFFwY",
    },
  },
  "amefurasshi": {
    "2023-05-16|Coffee": {"tracks":[["CD",["Fly Out","Batabata Morning","Blow Your mind","MOMONADY","Young Love","Love is love","Tongue Twister","グラデーション"]]],"trackSource":"https://rockfield.tokyo/girlstokyo/amefurasshi/"},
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
        ["CD",["会いに行っていいですか","Bloomy Journey","いろむすび","桜梅桃李夢物語・弐","バディ・フィルム","ロマンスはエチュード","二十歳","またキミと。（2024 ver.）","なみえのわ（2024 ver.）"]],
      ],
      trackSource: "https://evilamag.com/news/post/10119/",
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
    "2012-06-10|TRAIN": { tracks: [["CD",["TRAIN","No More Cry"]]], trackSource: "https://www.youtube.com/watch?v=O60bRqO8dpw" },
    "2014-12-03|RING": { tracks: [["CD本編",["SURVIVOR","Superstar","ikki!!!!!i!!","Believe×Believe","Star Gear","Billion Beats","EBiDAY EBiNAI","Bloody Night","What's going on ?","Time Wave","Kiss Me Baby","Gravitation","Bye Bye Bye"]]], trackSource: "https://realsound.jp/2014/12/post-2007_6.html/amp" },
    "2017-04-26|超ネバギバDANCE": { tracks: [["SUPER NORMAL EDITION",["超ネバギバDANCE","gr8est journey"]],["SUPER DELUXE／SUPER LIMITED 追加曲",["PAPAPAPA JUMPERS"]]], trackSource: "https://bullettrain.jp/discography/detail/20/" },
    "2025-09-24|NINE LIVES": { tracks: [["通常盤",["NINE LIVES","ウインクキラー","スピカ"]]], trackSource: "https://www.universal-music.co.jp/bullettrain/products/upch-7769/" },
    "2026-09-19|ガチ夢中！ (feat. 8号車)": { tracks: [["配信",["ガチ夢中！ (feat. 8号車)"]]], trackSource: "https://www.universal-music.co.jp/bullettrain/news/2026-09-18/" },
    "2024-11-06|AwA AwA": { tracks: [["通常盤",["AwA AwA","クリスマス・イブ","JOKER FACE"]]], trackSource: "https://www.universal-music.co.jp/bullettrain/products/upch-7697/" },
    "2026-05-13|ガチ夢中！": {
      tracks: [
        ["CD",["ガチ夢中！","C’est la vie","STEP BY STEP"]],
      ],
    },
  },
  "sakurashimeji": {
    "2014-11-24|いくじなし／きのうのゆめ": { tracks: [["CD",["いくじなし","きのうのゆめ"]]], trackSource: "https://www.youtube.com/watch?v=imkj_aGRosY" },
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
    "2023-08-16|CANDY": { tracks: [["通常盤",["CANDY","Sunny Road"]],["初回限定盤A",["CANDY","Play The Music"]],["初回限定盤B",["CANDY","COUNT DOWN"]]], trackSource: "https://icex.jp/contents/774058" },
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
    "2021-09-01|Attitude": {"tracks":[["CD",["スマイルフラワー","まわりみち","Catch The Rainbow","USHIRO-META-I","Yummy!","Don’t Blink","JUST NOD","未完成呼吸","Hear You","Please Together","HOT CAKE"]]],"trackSource":"https://evilamag.com/news/post/3083/"},
    "2020-07-15|POP": { tracks: [["通常盤",["星が降る街（ALBUM ver.）","足音","BON-NO BORN","宙に浮くぐらい","SLEEPY BUSTERS","わたし色のトビラ","axis","スーパースター","夜更けのプロローグ（ALBUM ver.）","寝具でSING A SONG","ここから（ALBUM ver.）"]]], trackSource: "https://www.billboard-japan.com/goods/detail/643157" },
    "2021-05-19|スマイルフラワー": {
      tracks: [
        ["初回限定盤 CD",["スマイルフラワー","OUR COLOR"]],
      ],
      trackSource: "https://evilamag.com/news/post/2703/",
    },
  },
  "ebissh": {
    "2017-09-20|恋はタイミング": { tracks: [["会場限定盤 CD",["恋はタイミング","KOi・Ni・OCHi・YO！"]]], trackSource: "https://ameblo.jp/onenonly-blog/entry-12805684770.html" },
    "2017-12-13|マイ・フレンド／キミでいっぱい": {
      tracks: [
        ["A盤",["マイ・フレンド","キミでいっぱい","今日は家に帰らないで"]],
      ],
      trackSource: "https://one-n-only.jp/musics/18900",
    },
  },
  "lienel": {
    "2023-07-26|Love Me Madly": { tracks: [["CD（カップリングに「Neo ROMANTIC」を収録した形態）",["Love Me Madly","Summer Boy!Summer Girl!","Neo ROMANTIC"]]], trackSource: "https://www.yodobashi.com/product/100000009003720392/" },
    "2026-10-21|愛のダバダ": { tracks: [["通常盤",["愛のダバダ","Shake It Up","一途な輪舞"]]], trackSource: "https://www.universal-music.co.jp/lienel/products/upch-6056/" },
    "2024-08-21|Curry on love／ギラサマ": {
      tracks: [
        ["TYPE-A",["Curry on love","ギラサマ","Awesome day"]],
      ],
      trackSource: "https://lienel.jp/discography/single",
    },
  },
  "tokisen": {
    "2022-06-22|ハートギュッと！": {"tracks":[["CD",["ギュッと！","Cupid in Love","Memories","きっとスタンダード","なんでもいいから","Dear friend","ギュッと！ instrumental","Cupid in Love instrumental","Memories instrumental","きっとスタンダード instrumental","なんでもいいから instrumental","Dear friend instrumental"]]],"trackSource":"https://toki-sen.com/musics/11824"},
    "2020-12-23|ときめきがすべて": {"tracks":[["DISC 1",["トゥモロー最強説!!","SHIBUYA TSUTAYA前で待ち合わせね!","エンドレス","恋のシェイプアップ♡～超ver～","ライオンガール","7月のサイダー","さくら燦々","超ときめき♡宣伝部のVICTORY STORY","お届け!デリバリースター","GAMUSHARA ～超ver～","雨上がり","青春ハートシェイカー～超ver～"]],["DISC 2",["すきっ！","わたし、ナンバーワンガール！","季節外れのときめき♡サマー","ドンフィクション","いちず色のベンチ","恋のジャッカル","初恋サイクリング","恋のシェイプアップ♡","GAMUSHARA","SHIBUYA TSUTAYA前で待ち合わせね！","DEADHEAT","一方通行、恋の罠","ぴょんぴょん","トゥモロー最強説!!","ビューティー","青春ハートシェイカー","遠くであがる花火、二人ならんで見てた"]]],"trackSource":"https://toki-sen.com/musics/11306"},
    "2026-03-04|ときめきえがお": { tracks: [["CD",["世界でいちばんアイドル","笑顔で超感謝","私がチョコです♡","キラキラミライ","画面越しのエンジェル","あっち向いてキュン","JIRI JIRI","ひみつのふふふ","ハートな胸の内♡","すきすきすきっぷ！","開花宣言！","Born To Be Smile"]]], trackSource: "https://toki-sen.com/musics/20343" },
    "2024-05-29|最上級にかわいいの！": { tracks: [["CD（全8曲収録の形態）",["最上級にかわいいの！","ししし！","ときめきパーティ","リトライ、青春！","最上級にかわいいの！（instrumental）","ししし！（instrumental）","ときめきパーティ（instrumental）","リトライ、青春！（instrumental）"]]], trackSource: "https://toki-sen.com/musics/14972" },
    "2024-01-24|ときめく恋と青春": { tracks: [["CD DISC 1",["ハピラブルー！","かわいいメモリアル","最上級にかわいいの！","君と過ごす日々","STAR","Sora","大、大、大すきっ！","夢がとまらない！","LOVE イヤイヤ期","ハピラブルー！（instrumental）","最上級にかわいいの！（instrumental）","君と過ごす日々（instrumental）","大、大、大すきっ！（instrumental）","夢がとまらない！（instrumental）"]]] },
    "2025-08-27|ハートな胸の内♡／超最強": { tracks: [["CD（公式告知掲載の形態）",["ハートな胸の内♡","超最強","シンデレラのラララ♡","ハートな胸の内♡（instrumental）","超最強（instrumental）","シンデレラのラララ♡（instrumental）"]]], trackSource: "https://toki-sen.com/contents/957404" },
  },
  "prizmax": {
    "2013-05-29|Mysterious Eyes／GO!": { tracks: [["CD＋DVD 形態のCD",["Mysterious Eyes","GO!"]]], trackSource: "https://www.cdjapan.co.jp/product/SDMC-104D" },
    "2019-04-17|FRNKSTN": { tracks: [["通常盤 CD／初回限定盤 DISC 1",["DANCE","Light The Night","DADADADADADA","BAD LOVE","WHO","Sweet Goodbye","DANCE（INTL VERSION）"]],["初回限定盤A DISC 2",["Candy","rewind","South Cross","I hate you"]]], trackSource: "https://lp.p.pia.jp/article/news/47243/index.html" },
    "2017-03-29|Gradually": { tracks: [["通常盤",["Gradually","Pleasure","Sing it!","Angel","REBORN","my girl","UP＜UPBEAT","Never","Someday","Just Revolution","Mysterious Eyes (New Version)","It’s Love","FANTASISTA","Three Things"]]], trackSource: "https://www.suruga-ya.jp/product/detail/220222732" },
  },
  "rock-a-japonica": {
    "2016-01-27|ワールドピース": { tracks: [["お試し盤",["ワールドピース","ワールドピース（off vocal ver.）","WEE FIGHT OH!!!!!／歌いたいのうた／ボクタチ、ワタシイロ（ダイジェストトラック・ピエール中野ミックス）"]]], trackSource: "https://www.kinokuniya.co.jp/f/dsg-10-4988003481889" },
    "2017-11-15|Magical View": { tracks: [["CD本編",["OVERTURE","ワールドピース","WEE FIGHT OH!!!!!","ぶっちぎりデイズ！！","Chillっ子同盟","ASTRO GIRL","教歌SHOCK!","放課後アフタースクール","BUSY","だけどユメ見る","わたしの地図","タンバリン、凛々","歌いたいのうた"]]], trackSource: "https://www.youtube.com/watch?v=EKAB_NZCAQE" },
  },
  "crown-pop": {
    "2020-08-11|LIFE": { tracks: [["is happy盤／is beautiful盤 DISC 1",["午後四時ごろの好きです","alright！","Boot!!!","サマータイムルール","青天コンパス","光るラムネ","ホログラフィック・デート","真っ白片思い","手のひらに青空","LIFE"]],["is beautiful盤 DISC 2（ソロ曲）",["うさみみ","未来","HARE BARE","Crossover","Make me happy","prism"]]], trackSource: "https://www.youtube.com/watch?v=cjUqokFMpM4" },
    "2023-11-07|LOVE": { tracks: [["CD",["一途回路","青春Bicycle","恋は月曜日","初めての終わり","君にThank you!!","キミリプホリック (LOVE ver.)"]]], trackSource: "https://www.youtube.com/watch?v=SvtViPhQ5O4" },
  },
  "satori": {
    "2017-11-15|ヘルプ ユー": { tracks: [["A盤",["ヘルプ ユー","gomenne"]]], trackSource: "https://one-n-only.jp/musics/18901" },
    "2018-05-09|WE/GO": { tracks: [["A盤",["WE/GO","Stay Alive"]]], trackSource: "https://www.youtube.com/watch?v=PvxRkKD-Iko" },
  },
  "magic-boyz": {
    "2015-03-18|MAGiC SPELL ～かけちゃうぞ！ぴっぴっぴっ～": { tracks: [["CD",["MAGiC SPELL〜かけちゃうぞ!ぴっぴっぴっ〜","MAGiC RiDE〜ブン!ブン!ブン!〜","MOTE☆MAGiC","ドンマイ 〜The Shock Doctrine Mix〜"]]], trackSource: "https://books.rakuten.co.jp/rb/13124519/" },
    "2017-08-30|第一次成長期 ～Baby to Boy～": { tracks: [["純マジボ盤",["マジボのテーマ〜Baby to Boy〜","Do The D-D-T!!","ハミダス","illson feat.NIPPS、オカモトレイジ(OKAMOTO'S)","MOTE☆MAGiC 2017","俺の髪は黒","MAGiC SPELL〜かけちゃうぞ！ぴっぴっぴっ〜","オレでしょ？？","DK GO!!!","調子のってる⤴","MAGiC RiDE 2017","ドンマイ〜The Shock Doctorine Mix〜","Oh!!!受験☆Night Fever","でも、ダメ、ゼッタイ","ありのままでマジボ","3.141592"]]], trackSource: "https://www.youtube.com/watch?v=YWa-wHi5SD8" },
  },
};
