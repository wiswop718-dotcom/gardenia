# Gardenia（ガーデニア）

庭を育てる、ブラウザで遊べる3Dゲームです。植物を植えて収穫し、交配で新しい花を咲かせます。

## フレンド機能

- 設定の「フレンド」から使えます。おたがいがゲームを開いているときに、番号を入れて会いに行けます。
- 友だち同士の端末を直接つなぎます（WebRTC）。相手を見つけるときと、直接つなげない回線のときは、公開の中継サービス（MQTT）を通ります。中継を通る内容は、すべて暗号化しています。
- つないだ相手には、回線のIPアドレスが伝わります。番号は、よく知っている友だちにだけ教えてください。
- フレンドの庭に行っても、自分の庭の記録は変わりません。

## 記録の保存

- 庭は、遊んでいるブラウザの中に5秒ごとに保存されます。同じ記録を2か所に置き、10分ごとと1日ごとのひかえも残します。
- 設定の「記録を守る」から、ひかえに戻したり、ファイルに書き出したりできます。
- ブラウザのデータを消すと、庭もひかえも消えます。ときどきファイルに書き出してください。iPhoneやiPadのSafariは、7日間使わないとサイトのデータを消すことがあるので、ホーム画面に追加して遊ぶのがおすすめです。

## 音楽

| 場面 | 曲 | 作った人 |
|---|---|---|
| 春の朝 | [春の想い](https://opentracks.com/bgm/detail/19855) | のる |
| 春の昼 | [光差し込む森](https://opentracks.com/bgm/detail/17343) | 蒲鉾さちこ |
| 春の夜 | [桜ひらり](https://opentracks.com/bgm/detail/20495) | すもち |
| 夏の朝 | [あの夏の日](https://opentracks.com/bgm/detail/20951) | 蒲鉾さちこ |
| 夏の昼 | [Harvest2](https://peritune.com/blog/2016/01/30/harvest2/) | sei / PeriTune（CC BY 4.0・ゲーム用に音量と形式を変更） |
| 夏の夜 | [夏のある日](https://opentracks.com/bgm/detail/16961) | Fukagawa |
| 秋の朝 | [秋を眺めて](https://opentracks.com/bgm/detail/21193) | 蒲鉾さちこ |
| 秋の昼 | [Pastorale3](https://peritune.com/blog/2020/07/31/pastorale3/) | sei / PeriTune（CC BY 4.0・ゲーム用に音量と形式を変更） |
| 秋の夜 | [ピアノとストリングスのほのぼの曲](https://opentracks.com/bgm/detail/7259) | 今川彰人オーケストラ |
| 冬の朝 | [雪の記憶](https://opentracks.com/bgm/detail/10271) | Haruichi |
| 冬の昼 | [マフラーとオリオン](https://opentracks.com/bgm/detail/24185) | yuhei komatsu |
| 冬の夜 | [雨情](https://opentracks.com/bgm/detail/23898) | のる |
| 夕方 | [波打つ鼓動](https://opentracks.com/bgm/detail/21607) | 蒲鉾さちこ |
| 流れ星の夜 | [Light Garden](https://opentracks.com/bgm/detail/22711) | Fukagawa |
| オープニング | [アトリエと電脳世界](https://opentracks.com/bgm/detail/10000) | しゃろう |
| オープニングの演出 | [モーツァルト「Dies irae」](https://opentracks.com/bgm/detail/5555) | Merry bad ending |
| おばあちゃんとの物語 | [ドラマティック・シティ](https://opentracks.com/bgm/detail/18241) | 蒲鉾さちこ |
| 交配のミニゲーム | [ぽこぽこ珍道中](https://opentracks.com/bgm/detail/24183) | alaki paca |
| ジェスター | [ピエロノカラクリ](https://opentracks.com/bgm/detail/14950) | 山本リョーマ |
| エンドロール | [When Brilliance Blooms](https://opentracks.com/bgm/detail/18629) | NEKOZOU |

## 効果音

| 音 | もとの音 | 配布元 |
|---|---|---|
| 本をひらく音 | [紙のページをめくる音](https://opentracks.com/se/detail/1191) | Notzan ACT / OpenTracks |
| 本が光る音 | きらーん2 | [効果音ラボ](https://soundeffect-lab.info/) |
| ページをめくる音 | 紙を広げる2 | [効果音ラボ](https://soundeffect-lab.info/) |
| ジェスターの音 | テープ巻き戻し、ヒューンと落下、へたくそトランペット、ボヨヨーン、ロールの締め、煙モクモク、間抜け5、傘をさす、小さな木箱のふたを開ける、心臓の鼓動2、荘厳な雰囲気、拍子木2 | [効果音ラボ](https://soundeffect-lab.info/) |

曲と効果音の権利は、それぞれの作者にあります。このゲームから取り出して使わないでください。使いたいときは、上のリンクの配布ページから入手してください。
