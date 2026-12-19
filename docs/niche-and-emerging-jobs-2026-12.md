# マイナー×センス系・AI耐性・2026年新興職種 実装ガイド（Issue #58）

このドキュメントは、副業・進路視点での職業追加および発見機能の拡張を、既存の `job-world` スキーマやビルド・検証スクリプト（`scripts/build-data.ts` / `scripts/validate.ts`）を壊さずに段階的に統合するための設計・実装メモです。

## 収録データ
- 提案データ本体: `src/data/proposals/niche-emerging-jobs-2026-12.json`（全40職種）
  - 第1群（`niche_taste`: 12職種）: マイナー×センス系（物理造形・音・空間・編集・ゲーム調整など）
  - 第2群（`ai_resilient_deep`: 6職種）: 物理世界・現場判断・対人信頼が核の「AIで揺らぎにくい」仕事
  - 第3群（`emerging_2026`: 7職種）: 2026年時点で新たに生まれている／拡大中の新興職種・業界
  - 第4群（`expanded_domains_2026`: 15職種）: 一次産業・地域再生・宇宙・バイオ・伝統発酵・海洋環境・教育・身体調整

## 既存ファイルへの統合手順
1. `src/data/jobs/*.json` の既存エントリと `slug` / タイトルの重複を確認する。
2. `src/types/index.ts` に以下の任意（オプショナル）フィールド追加を検討する。
   - `entryTypes?: ('side_job_friendly' | 'portfolio_first' | 'apprenticeship' | 'cross_domain' | 'emerging_role')[]`
   - `aiResistanceReasons?: ('physical_judgment' | 'human_trust' | 'accountability_boundary' | 'one_off_restoration' | 'field_infra')[]`
   - `industryPhase?: 'traditional_niche' | 'rediscovered_shortage' | 'emerging_2025_plus'`
   - `firstStep?: { weekendExperiment: string; firstMonetization: string; portfolioIdea: string }`
3. `src/data/proposals/niche-emerging-jobs-2026-12.json` の各エントリを、各 `categoryFile` に対応する `src/data/jobs/*.json` へ既存スキーマに合わせて移植する。
4. `src/data/taxonomy/tags/`（`sense.json`, `temperament.json`, `condition.json`, `action.json`, `setting.json`, `industry.json`, `subject.json`）との整合性を確認し、必要最小限のタグを追加する。
5. `scripts/build-data.ts` を実行し、`src/data/generated/*` を再生成する。
6. `scripts/validate.ts`, `scripts/validate-seo.ts`, `scripts/verify-structured-data.ts` の通過を確認する。

## UI・機能拡張メモ
- `src/app/rare-jobs/page.tsx`:
  - 「入口タイプ（副業から試せる／ポートフォリオ起点／工房・OJT／越境型）」と「AI耐性の根拠」での絞り込みレンズを追加。
- 詳細ページ（`src/app/jobs/`）:
  - 任意フィールド `firstStep` が存在する職業に「小さく試す最初の1歩」セクションを表示。
- `src/app/compare/` および `NeighborList` / `EgoNetwork`:
  - 既存スキルからスライドしやすい副業・キャリア転換先の比較・導線を強化。
