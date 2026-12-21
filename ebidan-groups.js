"use strict";

const profiles = {
  bullettrain: ["2011年に結成された、ダンサーを前面に出し、ボーカルが後方から支えるスタイルのグループ。2012年に「TRAIN」でCDデビューし、2026年に初の東京ドーム公演を開催した。", "https://bullettrain.jp/feat/profile"],
  sakurashimeji: ["田中雅功と髙田彪我によるフォークデュオ。2014年に活動を始め、2024年に「さくらしめじ」からSakurashimejiへ表記を変更した。", "https://www.stardust.co.jp/talent/sdr/sakurashimeji/"],
  milk: ["2014年に結成されたダンス＆ボーカルグループ。「コーヒーが飲めません」でCDデビューし、「Ribbon」でメジャーデビュー。2025年にはNHK紅白歌合戦に初出場した。", "https://www.stardust.co.jp/talent/section3/milk/"],
  "super-dragon": ["2015年に結成された9人組。ダンスにラップやヒューマンビートボックスを取り入れ、2024年に「New Rise」でメジャーデビューした。", "https://super-dragon.jp/biography/"],
  "one-n-only": ["EBiSSHとさとり少年団の合同プロジェクトとして2018年に始動。南米でもツアーを行い、2025年に「BLAST」でメジャーデビューした。", "https://one-n-only.jp/profiles"],
  genjibu: ["2019年にBATTLE STREET名義でデビューした7人組。ほどなく「原因は自分にある。」に改名し、グループ名と同名のシングルを発売した。", "https://www.stardust.co.jp/talent/sdr/genjibu/"],
  buddiis: ["PRIZMAXで活動していたFUMINORI、KEVIN、MORRIEを中心に2020年に結成。「CLICK ME」で配信デビューし、日本武道館やアリーナで単独公演を行った。", "https://www.stardust.co.jp/talent/sdr/buddiis/"],
  icex: ["2023年に結成が発表された8人組のダンス＆ボーカルユニット。「CANDY」でメジャーデビューし、翌年に初アルバム『Retro Toy Pop』を発売した。", "https://www.jvcmusic.co.jp/-/Profile/A028309.html"],
  lienel: ["EBiDANのオーディションを経て2023年に始動した6人組。グループ名はフランス語の「永遠の絆」に由来し、同年末に初のワンマンライブを開催した。", "https://ebidan.com/contents/637043"],
  iiondo: ["EBiDANの発足15周年を記念した「EBiDAN THE AUDITION 2026」から誕生した8人組。「はつ恋ONDO」で配信デビューした。", "https://stardustrecords.jp/artist/iiondo/"],
  prizmax: ["2002年に前身ユニットが誕生。メンバーの変遷を経て、2013年にPrizmaXとしてCDデビューした。2020年の無観客配信公演をもって解散した。"],
  dish: ["2011年に結成されたダンスロックバンド。「猫」などを発表し、2022年にEBiDANを卒業。その後もバンドとして活動している。", "https://dish-web.com/feat/profile"],
  "magic-boyz": ["2014年に結成されたヒップホップユニット。MCとDJを軸に活動を展開し、2018年の「MAGiC BOYZ iTTAN FiNAL」でメンバー全員が卒業した。"],
  satori: ["永玖、颯斗、謙信の3人で2015年に結成。ストリートライブを重ね、「ヘルプ ユー」でCDデビュー。EBiSSHとともにONE N’ ONLYの母体となった。"],
  ebissh: ["TETTA、REI、NAOYA、KOHKIによるダンス＆ボーカルユニット。2016年に初パフォーマンスを披露し、2018年にさとり少年団とONE N’ ONLYを始動した。"]
};

const profilePage = {
  title: "EBiDAN グループ紹介",
  path: "ebidan-groups.html",
  timelinePath: "ebidan-timeline.html",
  startingYears: { prizmax: "2002" }
};
