# 心勢会HUB preview 作業ルール

## 作業対象の確認

- 作業開始時に、作業ディレクトリ、Gitブランチ、HEAD、未コミット・未追跡変更を確認する。
- 作業対象が想定と異なる場合は、変更せず停止する。
- 既存の未コミット・未追跡ファイルを保全する。
- `node_modules`内のAGENTS.mdをプロジェクトの共通ルールとして扱わない。

## 開発基準と変更の取り込み方針

- 正式なローカル開発先は `../shinseikai-hub-preview-integration`（配信済み `1685beb` 起点）とする。旧本番・recovered・reset-simpleと保全資料は `../../shinseikai-codex-recovery` に集約済み。正式開発先は自身の.gitを持つ独立リポジトリ。元previewは `../shinseikai-hub-preview` の現位置に成果保全・保守ツール参照用として保持する。移動は後日の任意作業とし、そのための追加プロセス調査・終了操作は行わない。旧Git領域・退避コピーを削除しない。日常開発は統合先だけで行う。
- 作業開始時に現在のブランチ、HEAD、未コミット変更を確認し、その時点の実装状態を把握する。
- `origin/main` との差分が存在しても、その差分を理由に一括取り込みを行わない。
- リモート側の成果は、現行実装との重複、必要性、影響範囲を確認したうえで、必要なものだけ個別に採用を判断する。
- 過去に採用した設計や動作確認済みの実装を、コミット日時の新しさだけを理由に置き換えない。
- Gitの履歴整理を、現在進めているアプリ開発より無条件に優先しない。

## 過去の記録を参照する

- 開発開始時は本リポジトリの [STATUS.md](STATUS.md) を正式な現在状態の入口として読む。Gitの実状態を取得し、関連テーマの実装・既存成果・検証記録へ進む。
- STATUSの最終照合日と管理範囲を確認する。総合目次や新しい日付の要約だけで候補を絞らず、目次外の関連資料も検索する。対象テーマの後続コミット・検証記録まで照合し、現行・別履歴・当時の配信版と採否を区別してから未実装・追加修正・再実装と判断する。
- 読めない資料、記録間・コードとの矛盾は未確認として示す。取得機構の成功を情報の最新性・網羅性の証明にしない。

関連作業では、次の資料を参照する。

- `../../shinseikai-codex-recovery/shinseikai-hub-reset-simple/STATUS.md`
- `../../shinseikai-codex-recovery/shinseikai-hub-reset-simple/AGENTS.md`
- `../../shinseikai-codex-recovery/shinseikai-hub-reset-simple/docs/verification-protocol.md`
- `../../shinseikai-codex-recovery/shinseikai-hub-reset-simple/docs/business-data-reset-runbook.md`

参照ファイルが読めない場合は未確認として報告する。これらは初期化・検証作業の記録であり、previewアプリ本体の現在状態を自動的に保証するものではない。

## 既存の実績を優先する

- 過去の正常動作と直近の変更を確認する。
- 新たな調査は既存記録で解決できない点に限定する。
- 同じ検証を繰り返す場合は理由を明示する。
- 記録時点のクラウド設定と現在の実設定を混同しない。
- 記録された事実、推測、未確認事項を区別する。

## 変更と承認

- 変更前に影響範囲、期待結果、停止条件を整理する。
- 読み取り専用の確認を優先する。
- Supabase、Vercel、DB、外部サービスの設定変更、不可逆操作、本番反映には明示的な承認を必要とする。
- 作業結果は既存の正しい記録先に残し、最新状態と履歴の整合性を維持する。
- previewの作業結果を、初期化専用STATUS.mdへ無条件に書き込まない。

## 作業終了時の状態更新

- 進捗、中断、採否、方針、検証範囲に変更があれば本リポジトリのSTATUS.mdを更新する。読み取りのみと指定された回は更新せず、報告で引き継ぐ。
- 冒頭の最終照合日・開発基準、既存成果の採否、確認済み／未確認、次の作業・停止条件を最新履歴と照合する。別worktreeで実装・検証・配信した成果は、所在と開発基準への統合済み／未統合／保留をSTATUSに残す。過去の履歴は書き換えず、誤りは根拠付きの訂正を追記する。
- 記録には対象コミットと未コミット差分、検証の対象・実行／再利用・未確認、外部環境の確認日を区別する。記録コミットを配信版と同一視しない。作業ツリーの基準化は、配信版との一致や既存成果の採否確定を意味しない。
- 詳細は既存の作業記録・テスト・runbookへリンクし、初期化側STATUSやAI-Workspaceへ同じ現在状態を複製しない。資料の追加・参照変更時は総合目次の経路も照合する。
- 終了時に文書の整合性、リンク、git diff --check、Git状態を確認し、commit・push・外部変更の有無を報告する。

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
