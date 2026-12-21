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

const profilePage = {
  title: "スタープラネット グループ紹介",
  path: "star-planet-groups.html",
  timelinePath: "star-planet-timeline.html",
  startingYears: { "team-shachi": "2011" },
  extraGroups: [
    { id: "academy", name: "スタープラネットアイドルアカデミー", status: "育成プロジェクト", events: [] }
  ]
};
