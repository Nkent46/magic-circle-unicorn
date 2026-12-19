# Magic Circle Unicorn

*Lunaria — The Rainbow Grimoire*

**[Download the game · 13,292 bytes](https://github.com/Nkent46/magic-circle-unicorn/raw/refs/heads/main/magic-circle-unicorn.zip)** · [How to play](#how-to-play) · [日本語で遊び方を読む](#遊び方) · [Build](#build) · [Design PDF](PLAN.pdf) · [日本語設計書](PLAN_JPN.pdf)

Luna has two ways to cross a curtain of bullets. Jump over it as a mage, or turn into a unicorn and dash around it. As you dodge, mark the ground beneath you. Five points become a shower of homing stars. Four become a volley of spiraling horns.

A 2.5D desktop bullet hell game with seven gardens, 35 boss health bars and 26 named attack patterns. Recover the seven colors and restore the rainbow bridge.

## How to play

Extract [`magic-circle-unicorn.zip`](magic-circle-unicorn.zip) and open the **`index.html` inside** in Chrome or Firefox. The entire game runs offline. You only need a keyboard and a browser.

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

### Draw your first spell

Hold **Z** while moving. Tap **C** at the start and after each arrow. The arrows show movement between tips. The game connects them for you.

| Form | Example route | Result |
| --- | --- | --- |
| Mage | Start at the lower left. `C ↑ C ↗ C ↘ C ↓ C` | Five tips release 75 homing stars. An even shape deals more damage. |
| Unicorn | Start at the bottom. `C ↗ C ↖ C ↙ C` | Four tips form a cross. An eight-point star fires 40 horn missiles that spread out, then home in. |

Allow about 0.4 seconds per move as a mage or 0.25 seconds as a unicorn. You can dodge between marks. Before the last tap, look for **C Cast**. If **Wider** appears, spread the tips apart or press **V** to correct the shape. The minimum radius is 1.5 units. A spell lasts 2.5 seconds. Wait for the point counter to return before placing another mark.

### Read the boss

- **REST** gives you about two seconds to draw. In a regular attack, two outlines arrive half a second apart. Jump the first row and look for a gap to land in.
- **Cyan LINE** reaches the floor. Jump as a mage when the warning bar is about 80% full. **SHIFT → JUMP** means change back to the mage first.
- **Pink floor warnings** reach into the air. Leave the colored area, including its edge. For **GIANT** attacks, use the unicorn’s speed to reach a dark tile or clear the boundary.
- **BOUNCE** crystals rebound off the walls and can hit mid-jump. Move sideways. A bomb after the second wave appears can clear both waves.
- **FRENZY** begins with a sealed health bar. While **SHIELD 0 DMG** is visible, overlap every gold floor rune with either kind of magic circle. Look for **C Break ★** before the final mark. **Miss ★** means the spell will cast but miss the runes. The shield can outlast the spiral.

## 遊び方

[ゲーム用 ZIP をダウンロード](https://github.com/Nkent46/magic-circle-unicorn/raw/refs/heads/main/magic-circle-unicorn.zip)して展開し、中の **`index.html`** を Chrome または Firefox で開きます。**プレイにビルドは不要です。** タイトルで **Q** を押すと Normal → Hard → Easy と切り替わります。左右キーで庭園を選び、**Enter** で開始します。

最初は **Z** を押し続け、人型の追尾弾で敵を倒しながら、方向キーか WASD で移動してみてください。弾が足元に届く直前に **Space** でジャンプ。広く逃げたいときは **Shift** を一度押してユニコーンに変身し、移動方向に **Space** でダッシュします。白馬の射撃は直線です。

### 動きながら魔法陣を描く

始点と移動先で **C** を1回ずつ押します。線は自動で結ばれるので、途中で弾をよけても大丈夫です。中心に点を置く必要はありません。

| 姿 | 歩き方の例 | 発動する魔法 |
| --- | --- | --- |
| 人型 | 左下から家の輪郭を描くように `C ↑ C ↗ C ↘ C ↓ C`。1区間は約0.4秒 | 五芒星の先端から追尾する星を計75発。形が整うほど威力が上がります。 |
| ユニコーン | 十字の下端から、右、上、左へ `C ↗ C ↖ C ↙ C`。1区間は約0.25秒 | 八芒星から角の形のミサイルを8方向に5回。広がってから敵を追います。 |

- **C Cast** が出たら最後の点を置きます。**Wider** が出たら、点を広げるか、**V** で1点ずつ戻して形を整えます。点の間隔は0.5以上、半径は1.5以上。精度の下限は人型31%、白馬52%です。
- 変身しても最初の3点まで残ります。発動中の2.5秒間は次の点を置けません。星や角が低い敵弾に触れると、弾の組ごとに一度だけ1%の確率で敵弾が消えます。

### 予告を見て逃げ方を選ぶ

| 画面の合図 | 次の一手 |
| --- | --- |
| REST | 約2秒の休憩で陣を描きます。通常の弾幕は0.5秒差で2列。最初の列を跳び、着地先を探します。 |
| 水色の LINE | バーが8割ほど伸びたら人型でジャンプ。全域を覆う直線も跳べます。白馬の「SHIFT → JUMP」は人型に戻る合図です。 |
| ピンクの床 | 円・三角・星・タイル・十字は空中まで届きます。円は近い縁へ、十字は斜めへ、タイルは暗いマスへ。GIANT のときは白馬で早めに外へ出ます。 |
| BOUNCE | 壁で跳ね返る結晶はジャンプ中も当たります。白馬で横へ抜け、第2波が出たところで **X** を使うと両方の弾を消せます。ボムで床攻撃は消えません。 |
| FRENZY / SHIELD 0 DMG | 乱射中は金の印に陣を重ねます。**C Break ★** なら解除可能。**Miss ★** では届きません。印を全部消すまで、通常弾もボムもボスにダメージを与えられません。 |

ジャンプは約0.87秒、ダッシュは約1.33秒で再使用できます。変身しても待ち時間は続きます。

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
| `magic-circle-unicorn.zip` | Only `index.html` at the archive root · ゲーム本体だけを収めた配布用 ZIP |

The checked-in game archive is **13,292 / 13,312 bytes**, with **20 bytes** to spare. The size limit applies to the game ZIP. GitHub’s **Code → Download ZIP** includes the source and the design documents.

容量の確認には、ゲーム用の `magic-circle-unicorn.zip` を使います。GitHub の「Code → Download ZIP」は、ソースと設計書を含むリポジトリ全体です。

## Design / 設計

[English design specification](PLAN.pdf) · [日本語設計書（正本）](PLAN_JPN.pdf)

An independent project built around the js13kGames 2026 theme *Unicorns and Rainbows* and the Desktop size limit. The game uses Canvas 2D for perspective drawing and Web Audio for music and effects.

Original idea / 原案 **Kent** · Game design and development / ゲームデザイン・開発 **Astra**
