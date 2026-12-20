# Magic Circle Unicorn

*Lunaria — The Rainbow Grimoire*

**[Download game + MIT License / MIT同梱版](https://github.com/Nkent46/magic-circle-unicorn/raw/refs/heads/main/magic-circle-unicorn-with-license.zip)** · [13,292 B ZIP / 容量証明](https://github.com/Nkent46/magic-circle-unicorn/raw/refs/heads/main/magic-circle-unicorn.zip) · [How to play](#how-to-play) · [日本語で遊び方を読む](#遊び方) · [Build](#build) · [Design PDF](PLAN.pdf) · [日本語設計書](PLAN_JPN.pdf) · [MIT License](LICENSE.md) · [配信・クレジット](#license--ライセンス)

<p align="center">
  <a href="docs/play/title.webp"><img src="docs/play/title.webp" width="49%" alt="Luna under the rainbow bridge · 虹の橋と魔法使いルナ"></a>
  <a href="docs/play/bloom.webp"><img src="docs/play/bloom.webp" width="49%" alt="Bloom, a five-petal curtain of bullets in the first garden · 第1面の花びら型弾幕"></a>
</p>

Luna has two ways to cross a curtain of bullets. Jump over it as a mage, or turn into a unicorn and dash around it. As you dodge, mark the ground beneath you. Five points become a shower of homing stars. Four become a volley of spiraling horns.

A 2.5D desktop bullet hell game with seven gardens, 35 boss health bars and 26 named attack patterns. Recover the seven colors and restore the rainbow bridge.

## How to play

[Drawing spells](#draw-your-first-spell) · [Dodging attacks](#read-the-boss) · [Breaking the shield](#break-the-shield)

Extract the [game and license ZIP](https://github.com/Nkent46/magic-circle-unicorn/raw/refs/heads/main/magic-circle-unicorn-with-license.zip) and open the **`index.html` inside** in Chrome or Firefox. The entire game runs offline. You only need a keyboard and a browser.

On the title screen, press **Q** to cycle through Normal, Hard and Easy. Use **← / →** to choose a garden and press **Enter** to start. Try the first garden on Easy to learn both spells.

| Key | Action |
| --- | --- |
| Arrow keys or WASD | Move in eight directions. Watch the light at Luna’s feet. |
| Z | Hold to shoot. The mage fires homing pairs. The faster unicorn shoots straight ahead. |
| Shift | Tap once to change form. The first three marks stay on the floor. |
| Space | Jump as a mage or dash as a unicorn. The remaining cooldown carries over when you change form. |
| C / V | Tap C to mark your position. V removes the most recent mark. |
| X | Spend a bomb to clear bullets. Floor attacks stay active. |
| P / M | Pause or resume / toggle sound. |
| Esc / Enter | Esc pauses. Press Esc again to return to the title. After defeat, Enter retries the road or the first boss bar. |

| Mage · Space to jump | Unicorn · Space to dash |
| --- | --- |
| ![Luna leaps over a cyan line that spans the whole floor](docs/play/jump.webp) | ![Luna dashes right toward a dark gap between the pink tiles](docs/play/dash.webp) |
| Jump over low bullets and cyan lines. | Hold a direction and dash out of a pink zone. |

### Draw your first spell

Hold **Z** to keep shooting. Follow the white arrows and tap **C** once at each number. The game connects the marks. You can dodge between them and skip the center.

| Mage · Five tips | Unicorn · Four tips |
| --- | --- |
| ![Start at the lower left and go up, diagonally right to the top, down to the right, then down](docs/play/star-route.svg) | ![Start at the bottom, then visit the right, top and left tips](docs/play/cross-route.svg) |
| `C ↑ C ↗ C ↘ C ↓ C` · About 0.4 s per move. | `C ↗ C ↖ C ↙ C` · About 0.25 s per move. |
| ![Four marks and a preview of the fifth at the lower right](docs/play/star-ready.webp) | ![Three marks and a preview of the fourth at the left tip](docs/play/cross-ready.webp) |
| At the lower right tip, press **C** when **C Cast** appears. | At the left tip, press **C** when **C Cast** appears. |
| ![The cyan pentagram sends stars from all five tips](docs/play/star.webp) | ![The golden eight-pointed star launches horn missiles in eight directions](docs/play/horns.webp) |
| **75 homing stars.** An even shape deals more damage. | **40 horn missiles.** They spread out, then home in. |

**Wider** means you need to adjust the shape. Move the last tip outward or press **V** to undo a mark. The minimum radius is 1.5 units. Each spell lasts 2.5 seconds. Wait for the point counter to return before placing another mark.

### Read the boss

**REST** gives you about two seconds to draw. A regular barrage sends two rows half a second apart. Jump the first row and look for a gap to land in.

| Cyan · LINE | Pink · GIANT TILES |
| --- | --- |
| ![The cyan warning bar is nearly full above a horizontal strip](docs/play/line.webp) | ![The left half of the floor is pink, with safe gaps on the right](docs/play/tiles.webp) |
| Jump as a mage when the bar is about 80% full. **SHIFT → JUMP** means change back to the mage first. | Dash to a dark tile. Pink attacks reach into the air and stay active through bombs. Clear the edge of the shape. |

<details>
<summary>Four more pink warnings and where to go</summary>

| Circle · Cross the nearest edge | Triangle · Aim for the nearest side |
| --- | --- |
| ![A circle centered on Luna](docs/play/circle.webp) | ![A triangular warning surrounded by green bullets](docs/play/triangle.webp) |
| **Star · Slip between two tips** | **Cross · Move diagonally** |
| ![The gaps between the star’s arms are safe from the floor attack](docs/play/star-floor.webp) | ![A cross leaves four dark corners](docs/play/cross-floor.webp) |

</details>

| BOUNCE | FRENZY |
| --- | --- |
| ![Large floating crystals close in on the unicorn](docs/play/bounce.webp) | ![A spiral of bullets curves around three gold floor runes](docs/play/frenzy.webp) |
| Crystals rebound off walls and can hit mid-jump. Move sideways. A bomb after the second wave appears can clear both waves. | Find the gold runes while dodging the spiral. The shield stays up until your spells cover every rune. |

### Break the shield

When **SHIELD 0 DMG** appears, draw either kind of magic circle over the gold runes. Wait for **C Break ★** before placing the final mark. **Miss ★** means the spell will cast but miss the runes.

| 1 · Aim at the left rune | 2 · One rune left | 3 · Shield down |
| --- | --- | --- |
| ![Wings in garden four, with a cross over the left rune and two seals remaining](docs/play/break.webp) | ![The left rune disappears and the shield counter drops to one](docs/play/seal-one.webp) | ![After the right rune is covered, the boss health bar lights up](docs/play/seal-open.webp) |

Here the two runes take one spell each. A wider circle can cover several at once. When the last rune disappears, shots and bombs damage the boss again.

## 遊び方

[魔法陣の描き方](#動きながら魔法陣を描く) · [攻撃のよけ方](#予告を見て逃げ方を選ぶ) · [封印の解き方](#金の印を消して封印を解く)

[ゲームとMITライセンスの同梱版をダウンロード](https://github.com/Nkent46/magic-circle-unicorn/raw/refs/heads/main/magic-circle-unicorn-with-license.zip)して展開し、中の **`index.html`** を Chrome または Firefox で開きます。**プレイにビルドは不要です。** タイトルで **Q** を押すと Normal → Hard → Easy と切り替わります。左右キーで庭園を選び、**Enter** で開始します。

最初は **Z** を押し続け、人型の追尾弾で敵を倒しながら、方向キーか WASD で移動してみてください。弾が足元に届く直前に **Space** でジャンプ。広く逃げたいときは **Shift** を一度押してユニコーンに変身し、移動方向に **Space** でダッシュします。白馬の射撃は直線です。

| 人型でジャンプ | 白馬でダッシュ |
| --- | --- |
| ![画面全体を覆う水色の直線攻撃を飛び越えるルナ](docs/play/jump.webp) | ![ピンクの床から右の暗いマスへ走るユニコーン](docs/play/dash.webp) |
| 低い弾や水色の直線を跳び越えます。 | 方向キーを押しながら、ピンクの範囲から抜けます。 |

ジャンプは約0.87秒、ダッシュは約1.33秒で再使用できます。変身しても待ち時間は続きます。

### 動きながら魔法陣を描く

**白い矢印に沿って移動し、番号の位置で C を1回ずつ押します。** 線は自動で結ばれるので、途中で弾をよけても大丈夫です。中心に点を置く必要はありません。

| 人型 · 左下から5点 | 白馬 · 下から4点 |
| --- | --- |
| ![左下から左上、頂点、右上、右下の順に5点を置く](docs/play/star-route.svg) | ![十字の下、右、上、左の順に4点を置く](docs/play/cross-route.svg) |
| `C ↑ C ↗ C ↘ C ↓ C`<br>1区間は約0.4秒 | `C ↗ C ↖ C ↙ C`<br>1区間は約0.25秒 |
| ![4点を置き、右下の5点目に移動すると水色の五芒星が浮かぶ](docs/play/star-ready.webp) | ![3点を置き、左の4点目に移動すると金の十字が浮かぶ](docs/play/cross-ready.webp) |
| 右下まで来たら、画面下の **C Cast** を確認。 | 十字の左端で、画面下の **C Cast** を確認。 |
| ![五芒星の先端から星が次々に飛び出す](docs/play/star.webp) | ![金の八芒星から角の形のミサイルが広がる](docs/play/horns.webp) |
| **追尾する星を75発。** 五芒星の形が整うほど威力が上がります。 | **角のミサイルを40発。** 8方向に5回、広がってから敵を追います。 |

- **C Cast** が出たら最後の点を置きます。**Wider** が出たら、点を広げるか、**V** で1点ずつ戻して形を整えます。点の間隔は0.5以上、半径は1.5以上。精度の下限は人型31%、白馬52%です。
- 変身しても最初の3点まで残ります。発動中の2.5秒間は次の点を置けません。星や角が低い敵弾に触れると、弾の組ごとに一度だけ1%の確率で敵弾が消えます。

### 予告を見て逃げ方を選ぶ

**REST** は約2秒の休憩です。ここで陣を描きましょう。通常の弾幕は0.5秒差で2列。最初の列を跳んで、着地先の隙間を探します。

| 水色の LINE · 跳ぶ | ピンクの床 · 走る |
| --- | --- |
| ![横一列に水色の帯が現れ、上の予告バーが約8割まで伸びた場面](docs/play/line.webp) | ![左半分がピンクで埋まり、右半分に暗いマスが残る床](docs/play/tiles.webp) |
| バーが8割ほど伸びたら人型でジャンプ。白馬の **SHIFT → JUMP** は人型に戻る合図です。 | **GIANT TILES** が出たら、白馬で暗いマスへ。ピンクの攻撃は空中まで届き、ボムを使っても残ります。縁の外まで逃げましょう。 |

<details>
<summary>円・三角・星・十字の予告と逃げ道を見る</summary>

| 円 · 近い縁を越える | 三角 · 近い辺から抜ける |
| --- | --- |
| ![ルナの足元に重なったピンクの円](docs/play/circle.webp) | ![緑の弾の間に広がる三角形の予告](docs/play/triangle.webp) |
| **星 · くぼみへ** | **十字 · 斜めに抜ける** |
| ![星のくぼみに残る暗い床](docs/play/star-floor.webp) | ![ピンクの十字の四隅に残る暗い床](docs/play/cross-floor.webp) |

</details>

| BOUNCE · 壁で跳ね返る結晶 | FRENZY · 金の印と乱射 |
| --- | --- |
| ![白馬の周囲を大きな紫の結晶が跳ね回る](docs/play/bounce.webp) | ![らせん状の弾幕と床に並ぶ3個の金の印](docs/play/frenzy.webp) |
| 結晶はジャンプ中も当たります。白馬で横へ抜け、第2波が出たところで **X** を使うと両方の弾を消せます。 | 弾の隙間から金の印を探します。乱射が終わっても、印が残る間はボスの封印が続きます。 |

### 金の印を消して封印を解く

**SHIELD 0 DMG** が出たら、どちらの姿でもいいので金の印に魔法陣を重ねます。最後の点を置く前に、画面下を確認。**C Break ★** なら印に届きます。**Miss ★** なら、最後の点を動かすか **V** で戻しましょう。

| ① 左の印に重ねる | ② 残りは右の1個 | ③ 封印解除 |
| --- | --- | --- |
| ![第4面のWingsで左の印に十字を重ねた状態。残りは2個](docs/play/break.webp) | ![八芒星で左の印が消えて、カウンターが残り1個に変わる](docs/play/seal-one.webp) | ![右の印も消え、ボスの体力ゲージが明るくなる](docs/play/seal-open.webp) |

この例では、左の陣が終わってから右にもう一度描きます。最後の印が消えると、通常弾やボムでボスの体力を削れるようになります。

第2面以降の最終ゲージと第7面の4本目には、ランダムな位置に金の印が出ます。第2～3面は1個、第4～6面は2個、第7面は3個。広い陣なら複数を一度に消せます。たとえば **Wings** でも、第4面の5本目は封印あり、第5面の2本目は最初から攻撃が通ります。

道中からボスへ、または次のゲージへ進むと、体力とボムが各1回復します（上限5・3）。同じ庭では置いた点や発動中の陣も残ります。次の庭では人型に戻り、点と陣は消えます。

**P** で中断・再開、**M** で消音切り替え。**Esc** で中断し、もう一度押すとタイトルに戻ります。敗北後は **Enter** で、その面の道中の最初かボスの1本目から再挑戦できます。

## Build

**To play, use the ZIP above.** To rebuild from source, download the repository or clone it. Run [`b1_single_file_release.py`](b1_single_file_release.py) in the repository root with **Python 3.12**. It uses only the standard library.

**ソースから作り直す場合**は、リポジトリ一式を取得し、12本の `a*.js` と [ビルド用の Python ファイル](b1_single_file_release.py) があるフォルダで次のコマンドを実行してください。追加パッケージは不要です。

```sh
python b1_single_file_release.py
```

On Windows you can also run `py -3.12 b1_single_file_release.py`. The script combines the JavaScript files in filename order and writes both outputs in the same directory. It overwrites existing copies.

| Output / 生成物 | Contents / 内容 |
| --- | --- |
| `index.html` | Standalone game · ブラウザで開くゲーム本体 |
| `magic-circle-unicorn.zip` | Only `index.html` at the archive root · ゲーム本体だけを収めた容量証明用 ZIP |

The [size verification ZIP](magic-circle-unicorn.zip) is **13,292 / 13,312 bytes**, with **20 bytes** to spare. The size limit applies to that single-file ZIP. The separate player download includes the license and is larger. GitHub’s **Code → Download ZIP** includes the source, the design documents and the images in this guide.

容量の確認には、証明用の `magic-circle-unicorn.zip` を使います。GitHub の「Code → Download ZIP」は、ソース・設計書・遊び方の画像を含むリポジトリ全体です。

The [player download](magic-circle-unicorn-with-license.zip) contains the same `index.html` plus [LICENSE.md](LICENSE.md). To reproduce its contents, add `LICENSE.md` at the root of a copy of the size verification ZIP.

[通常配布版](magic-circle-unicorn-with-license.zip)は、証明用 ZIP のコピーの直下にMITライセンス全文を記した `LICENSE.md` を加えたものです。ゲーム本体の `index.html` は両方とも同一です。

## Design / 設計

[English design specification](PLAN.pdf) · [日本語設計書（正本）](PLAN_JPN.pdf)

An independent project built around the js13kGames 2026 theme *Unicorns and Rainbows* and the Desktop size limit. The game uses Canvas 2D for perspective drawing and Web Audio for music and effects.

Original idea / 原案 **Kent** · Game design and development / ゲームデザイン・開発 **Astra**

## License / ライセンス

本作のソースコードとオリジナル素材は [MITライセンス](LICENSE.md) で提供します。商用利用・改変・再配布が可能です。本作の複製物または重要な部分を含む場合は、著作権表示と許諾表示を残してください。[LICENSE.md](LICENSE.md) には無保証・免責条項も含まれます。

The game’s source code and original assets are available under the [MIT License](LICENSE.md). Commercial use, modification and redistribution are welcome. Keep the copyright and permission notices in all copies or substantial portions. The license also includes the warranty disclaimer and limitation of liability.

### 実況・動画投稿 / Streaming and videos

**配信・動画投稿は大歓迎です。** 実況あり・なしを問わず、ライブ配信、プレイ動画、攻略・レビュー動画、ショート動画、配信アーカイブの公開・収益化は自由です。事前連絡・許可申請・クレジット表記は不要です。

**Streams and videos are welcome.** You may publish and monetize livestreams, gameplay videos, guides, reviews, short clips and stream archives, with or without commentary. No prior contact, individual permission or credit is required for these streams and videos.

### 参考元表記のお願い（任意） / Optional credit

本作を参考にゲームを作った方は、作品のクレジットに次のような一言を添えていただけるとうれしいです。これは任意のお願いで、MITライセンスに追加の条件はありません。

> 本作は『Magic Circle Unicorn』を参考にしました。

If this game inspired yours, we’d love a mention in your credits. This is entirely optional and adds no condition to the MIT License.

> Inspired by Magic Circle Unicorn.
