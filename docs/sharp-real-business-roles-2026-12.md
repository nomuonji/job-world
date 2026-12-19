# とがった実業・摩擦起点の仕事データ（2026-12）

PR #59 で追加した `niche-emerging-jobs-2026-12.json` に対し、「持ってくる仕事が全然とがってない」「リアルなビジネスをたくさん知りたい」という指摘（2026-12-20）を反映した差し替え候補セット（16件）。

- データ: `src/data/proposals/sharp-real-business-roles-2026-12.json`
- 軸: 誰が払うか（`whoPays`）／収益ロジック・相場（`revenueLogic`）／参入障壁・摩擦（`moat`）／AI耐性（`aiResistance`）／最初の一手（`firstStep`）／出典URL（`sourceUrl`）
- 既存 `src/data/jobs/*.json` や UI は非破壊。統合時に優先参照する。
- 関連: `nomuonji/market-atlas` (`planning/data/real_niche_business_models_2026_12.json`) / `nomuonji/SmartHome#15`（エッジ錬金）
