# 心勢会HUB preview 開発状態

## 現在状態（2026-12-04：独立化・文書整理と生成物整理）

- 通常開発先は `~/Documents/GitHub/shinseikai-hub-preview-integration` の独立Gitリポジトリ、ブランチ `develop/local`。今回の整理開始HEADは `a935fffea17bb6c49c376e1581210e98240473cb`。今回の後続コミットはAGENTS・README・本STATUSだけの文書整理であり、最新HEADはGitで取得する。配信アプリ基準1685bebとは区別する。自身の.gitと従来originを維持し、push・配信関係は変更しない。
- **元previewは `~/Documents/GitHub/shinseikai-hub-preview` の現位置で保全する。移動は後日の任意作業で、現時点の必須残作業にはしない。追加のプロセス調査・終了操作は行わない。** 下記履歴の「次は移動再開」は当時の方針であり、本節の保留方針を優先する。
- 旧本番・recovered・reset-simple、Git保全資料は既存 `~/Documents/shinseikai-codex-recovery` 配下に保持。旧integrationの退避コピー `.shinseikai-hub-preview-integration-before-independence-20261204` と旧Git管理領域は維持。AI-Workspace、DBバックアップは現位置。既存runbookと元previewの保守ツールへの参照を維持する。
- 承認済み生成物17パスだけを削除。削除前du合計 **5,165,328KiB（約4.93GiB）**。候補の実体・非使用・Git非追跡・リンク範囲・標準生成物の識別を確認し、条件不適合の対象はなし。固有成果・検証記録・保全資料等の非生成ファイル6444件は削除前後のハッシュ一致。実際の空き容量増加はAPFSの共有・スナップショット等により別値となり得るため保証しない。
- 正式開発先のnode_modules、元preview全体、退避コピー、旧Git、環境ファイル、DBバックアップ、検証ログ・manifest・固有コードは削除対象外。品質検証・起動確認・復元検証は前回の成功結果を再利用し、今回再実行しない。
- バックアップ原則週1回＋重要操作前、90日保持、管理・復元・問い合わせは本人。**正式運用開始日は未決定**、利用者案内は講習会の案内に合わせる。運用開始日の決定と案内は未完了。元preview移動や追加プロセス調査を運用開始条件にしない。
- 文書整理は承認済みの `docs: 独立化後の構成と元previewの移動保留を記録` の1コミットにまとめる。アプリ・SQL・依存・設定・DB・Docker・クラウド変更、push・デプロイは行わない。今回の記録と削除一覧は末尾。

## 以下は従来の要約・作業履歴（元preview移動方針は冒頭を優先）

## 現在状態（2026-12-04：正式開発先の独立化完了・元preview移動待ち）

- 正式開発先は `~/Documents/GitHub/shinseikai-hub-preview-integration`、`develop/local`／HEAD `a935fffea17bb6c49c376e1581210e98240473cb`。現在の.git／common-dirは自身の.gitに完結し、alternates・元previewとのGitオブジェクトhardlink共有なし。originは従来のGitHub URLを維持、upstreamは旧ブランチ同様に未設定。push・配信関係の変更なし。
- 準備済み独立cloneを上記パスへ切替済み。旧integrationは `../../shinseikai-codex-recovery/.shinseikai-hub-preview-integration-before-independence-20261204/` に全内容を退避。元previewから退避worktreeをrepairし、a935fff・develop/local・既存文書差分を保持。元previewのmain／0b96a96とAGENTS／STATUS差分も不変。
- 切替前に使用中プロセス不在を確認した対象は正式開発先。元previewにはnode_repl 2件が残る。通常のツールリセットでもcwd保持が解消されなかったため、元preview自体は `~/Documents/GitHub/shinseikai-hub-preview` に保持し、予定のrecovery配下への移動だけを保留。強制終了・使用中移動は行わない。
- 元preview移動後の参照変更は未実施。現READMEの保守ツールリンクは現存するGitHub配下の元previewを参照し有効。既に移動した旧本番・recovered・reset-simple、追加保全証跡、12月4日更新版の作業記録への参照は前回の完了結果を再利用。
- 環境4項目は退避側と同じ内容・0600を切替時に確認。依存21662ファイルの一致結果を再利用し、再インストールせず引継ぎ。既存の品質検証・Git保全復元・DB保守・クラウド確認を繰り返していない。現在の未コミット差分は既存AGENTS／README／STATUSのみ。
- 次：元previewをcwdとするプロセスがない状態で再開し、元previewを既存recoveryへ移動、退避integrationとのworktree参照を修復、HEAD／差分を照合して保守ツールのリンクを更新する。新正式開発先は独立済みなので切替・clone・環境コピーは再実行しない。消失worktree51登録はpruneしない。
- 削除・commit・push・デプロイ・DB／Docker／クラウド変更は未実施・禁止継続。旧Git・退避コピー・生成物は残す。バックアップ原則週1回＋重要操作前／90日保持／本人管理の方針を維持。**正式運用開始日は未決定**。

## 以下は前回中断時の要約・作業履歴（現在状態は冒頭を優先）

## 現在状態（2026-12-04：独立化・集約の途中）

- 正式開発先は `~/Documents/GitHub/shinseikai-hub-preview-integration`、`develop/local`／HEAD `a935fffea17bb6c49c376e1581210e98240473cb`。12月4日にテスト・限定REVOKE追跡SQL・文書の3単位をローカルコミット済み。配信アプリ基準1685bebと記録コミットは区別する。本作業前はclean、現在の差分はAGENTS・README・本STATUSの参照／進捗更新のみ。
- 承認済みの独立化・過去フォルダ集約を実施中。旧本番、recovered、reset-simpleは `../../shinseikai-codex-recovery/` 配下の同名フォルダへ移動済み。recovered／reset-simpleの共有Git参照はrepairし、HEADと既存差分が移動前後で一致。旧本番の未コミット・未追跡成果も保持。
- 元previewと正式開発先は使用中プロセス（Code Helper・node_repl）が残るため移動／切替を保留。現在の正式開発先はまだ元previewのGit管理領域に依存する。プロセスを終了してから再確認し、独立cloneへ切り替える。利用者のプロセスを無断終了しない。
- 既存11月19日bundleを再利用。消失worktree51登録・39種類のHEADは既存bundleに収録。追加履歴3bundleと未コミット成果2組を[既存スナップショット領域](../../shinseikai-codex-recovery/preview-worktree-snapshots/2026-12-04_independence/)へ保存。独立一時Gitへの履歴復元・fsck・5HEAD／tree一致、dirtyアーカイブ展開後のSHA-256一致を確認済み。今回の復元確認はGit成果だけで、DB復元は行っていない。
- 独立cloneは既存recovery内の一時パス `.shinseikai-hub-preview-integration-staging-20261204` に準備済み。a935fff、Gitオブジェクトのhardlink・alternatesなし、fsck成功。既存環境4項目（0600、値非表示）・依存ファイル21662件の一致を確認。生成物も退避対象として保持し、インストールや依存更新は行っていない。
- 確定運用は原則週1回＋重要操作前のバックアップ、90日保持、管理・復元・問い合わせは本人。AI-WorkspaceとDBバックアップは現位置。**正式運用開始日は未決定**、案内は講習会案内に合わせて実施する。既存の品質検証・DB保守・クラウド確認は再利用し、今回は再実行していない。
- 12月2日作業記録の12月4日更新版はAI-Workspaceの「心勢会HUB_開発運用作業記録_2026-12-02のコピー.md」として保存済み。総合目次から参照を追加。旧版・更新版の本文は変更していない。
- 次：使用中セッション終了の連絡後、プロセス不在を確認して正式開発先切替と元preview移動・worktree修復・最小起動確認へ進む。今回、旧Git領域・生成物・退避コピーの削除、commit・push・デプロイ、DB・Docker・クラウド変更は行わない。

## 以下は独立化前の要約・作業履歴（現在状態は冒頭を優先）

## 現在状態（最終照合：2026-12-04）

- 正式開発先は `shinseikai-hub-preview-integration`、ブランチ `develop/local`、HEAD／アプリ開発基準は `1685bebfd00fc17e21f4af00dea32c68b166943c`。配信コミット1685bebとの一致は2026-12-01の確認記録に基づき、今回はクラウドを再照会していない。未コミットのAGENTS・本書・開催回編集DB試験／検証記録・README、未追跡の限定REVOKE追加マイグレーションは配信版と区別する。
- 開発・検証の予定範囲は完了。型・全体Lint・ビルド成功、Node20／24のDB無効全自動テストは各1450件中1447成功・失敗0・既存skip3。独立レビューで確定アプリ不具合0件。参加案内RPCの検証不足は解消済み、後続ACL試験を含む開催回編集の隔離DB試験は36成功・失敗／skip0。詳細は[検証記録](tests/occurrence-editor.md)と本書末尾の2026-12-01履歴。今回はいずれも再実行していない。
- CSV・代理申込UI、削除後ブラウザ5項目、バックアップ・隔離復元・削除、Vercel配信／Firewall、主要RPC・RLS・参加案内SQL、Data API確認、クラウド限定REVOKEと事後照合は既存の成功記録を再利用。限定REVOKEは適用済みで、[追跡SQL](supabase/migrations/20261201_revoke_unused_table_privileges.sql)は保存済み・未コミット、再適用しない。アプリ変更や追加配信を伴う整理ではない。
- 確定した運用方針：バックアップは**原則週1回＋重要操作前**、**保持期間90日**。管理・復元・問い合わせ担当は**ユーザー本人**。利用者への案内は**講習会の案内に合わせて実施**する。既存の安全条件を維持する具体的な参照先は[バックアップ・復元の運用](README.md#バックアップと復元の運用)。自動取得・自動廃棄は導入しない。
- **正式運用開始日は未決定（別途決定）**。検証完了・文書整理を開始の承認や利用者への案内実施済みとみなさない。次は最終差分の確認とコミット判断、その後ユーザーが開始日を決定し、講習会案内に合わせて周知する。
- PostgREST新旧getterの直接追加照合、残り2件の隔離DB試験、Firewall実429試験は未実施の範囲を残して保留可能。全DB試験実行済みとはしない。既存の実DB・ブラウザ成功証跡と後続限定変更から、今回これらを再実行する必要はない。新たな関連変更や不整合が出た場合に再判断する。
- 元worktree `shinseikai-hub-preview` のmain `0b96a96` と未統合成果・既存未コミット記録は保全・参照用のまま。取り込み・削除・移動は行わない。以下の「起動したまま」「未実行」「次の作業」等は各時点の履歴であり、現在の稼働や未完了を示さない。

## 以下は過去の状態・作業履歴（現在状態は冒頭を優先）

## 最新状態（2026-12-01 ローカル開発先の一本化）

- 正式なローカル開発先：`/Users/takashima/Documents/GitHub/shinseikai-hub-preview-integration`。ブランチ `develop/local`、HEAD／開発基準 `1685bebfd00fc17e21f4af00dea32c68b166943c`。GitHub mainは同日ls-remoteで同SHAを確認済み（先行調査）。元worktreeのmain `0b96a96` と固有成果は保全・参照用。
- CSV・代理申込UIは配信・ブラウザ確認済み。ダミー15・16削除後のブラウザ確認5項目は2026-12-01ユーザー報告ですべて正常。完了済みのバックアップ・復元・削除・ブラウザ検証は再実行しない。
- ブランチ作成前後で統合側未コミットSTATUSの完全一致を確認。元側の固有履歴は末尾に原文継承し、配信結果の既存追記も保全。下記の以前の現状・次作業は当時の記録であり、本節を優先する。
- 元側の受付期限・単一クラスRPC・物理削除・保守ツール等は未統合のまま保全。未採用を成果未作成とみなさない。DB・SQL・クラウド設定の変更なし。
- 2026-12-01：品質検証・独立レビュー・参加案内RPCの限定検証は完了。続く余剰ACLの隔離検証は対象42付与→0、必要権限／定義不変、代表操作成功（親1＋サブ35＝36成功・失敗／skip0）。クラウド限定REVOKEは追加承認により適用・別READ ONLY接続で確認済み（対象42→0、必要権限／定義不変）。デフォルトACLは非変更。Data APIはユーザーの手動確認でON・publicのみ・自動公開OFF。0件表示は公式実装の一律公開基準と照合し矛盾なし。Node24は追加承認でv24.23.0をnvmへ併用導入し、DB無効全自動テスト1447成功／skip3・失敗0。既存Node20とdefault20は保持。適用済み限定REVOKE2文を追加マイグレーションへ保存（クラウド再適用なし）。詳細は末尾と[既存検証記録](tests/occurrence-editor.md)。次は結果報告。正式運用開始の承認とはしない。

- 一本化の実測結果：統合側node_modulesのリンク自体だけを除去し、既存lockで `npm ci --no-audit --no-fund` 成功（369 packages）。元側のpackage-lockとnode_modules内lockのSHAは開始時と不変。統合側は独立した実ディレクトリ、両package-lockは同一。
- 環境：元側から必要なSupabase URL／公開キー・管理者／会員メールの4項目だけを統合側.env.localへ設定（0600・Git ignore確認）。値は非出力、検証用接続先一致。一般公開申込用Turnstile等の不足設定は追加せず、クラウドへ照合・変更なし。
- 最小確認：`npm run dev -- --hostname localhost --port 3000 --webpack` でNext 16.3.5 Ready、.env.local読込を確認。GET /login は200・formあり、未認証GET /admin/registrations は307→/login。認証送信・DB業務操作・完了済みブラウザ検証の再実行なし。開発サーバーは起動したまま。全テスト・型・lint・ビルド・独立レビューは今回未実行。
- 変更は両AGENTS／STATUS、既存総合目次の入口、統合側のignore対象環境・依存関係・起動生成物のみ。元main・独自成果・環境・依存関係は保持。commit・push・merge・reset・rebase・配信・DB／クラウド変更なし。

## 以下は一本化前の状態・作業履歴

## 統合worktreeの現在状態

- 2026-11-30：配信基準 `9a3bfec` から `integrate/csv-admin-ui` を作成。所在は `/Users/takashima/Documents/GitHub/shinseikai-hub-preview-integration`。CSVを `f540ea0` に統合済み、UIの不足分は `e075514` にコミット済み。元main `0b96a96`・既存7コミット・AGENTS未コミット差分は元worktreeに保全。以下の旧基準記述は元mainの調査履歴であり、統合先の配信基準は9a3bfec。
- 配信側のURL復元・共通ナビ・data-admin-actionボタン色と44px／14pxの共通基準を維持。CSV画面1ファイルの競合を解消。代理UIはcontrols再利用と折り返し・モバイル縦配置だけ採用し、独自primary／secondary CSS・16px指定は非採用。
- 全回帰テスト1,450件中1,447成功・3スキップ・失敗0（CSVと代理申込を含む）。型・lint・ビルド結果は末尾に記録。統合後の実ブラウザ確認はユーザー報告で完了（CSV・代理申込UI・既存画面に問題なし）。元main上の確認を統合版の確認済みとは扱わない。
- 元main固有の受付期限・単一クラスRPC・物理削除・バックアップ／初期化は未統合、採否保留を継承。新規SQL・DB・クラウド設定変更なし。push・デプロイなし。

## 元mainの現在状態と管理範囲

- 最終照合日：2026-11-30。正式開発先は本リポジトリ。本書をアプリ開発の現在状態・採用判断・次の作業の正式な入口とする。実装の事実は作業ツリーとGit、外部環境の事実は日付付き実確認を根拠とする。
- 入口整備の開始時点：`main` / `c0aa2182276a903b637a21001bb6adba9fe96895`、未コミット・未追跡変更なし。アプリ基準は `4730b85`。本整備による文書差分はこの開始状態と区別する。次回はGitを再取得し、このSHAに固定しない。
- 現在の開発基準は現行preview（アプリ `4730b85`、HEAD `c0aa218`）のまま。新規UI改善計画は保留。基準候補A（現行維持）とB（改善・配信系統 `9a3bfec`）を比較し、Bを条件付き推奨し、ユーザーはB優先の追加調査を了承。採用決定・基準切替・取り込みは未実施。日時・履歴差だけで置換、一括取り込み、再実装、再検証をしない。
- 配信中Deploymentと現行HEADの対応、現在のDB定義・SQL適用履歴、Supabase/Vercel設定は未確認。ローカル状態から推定しない。

## 既存成果と現行実装の照合

「現行にない」は未採用を意味するだけで、成果未作成・不採用決定・再実装必要を意味しない。以下は2026-11-30のコードとGitの読み取り照合。採否理由が記録されていないものは判断保留。

| テーマ | 現行preview | 既存成果・判断 |
| --- | --- | --- |
| 開催回管理、公開案内、申込・取消、認証 | 基準 `4730b85` に収録済み | 基本動作の過去実績は下記。現在のクラウドで全機能確認済みとはしない |
| 別開催回への完了状態持ち越し | `lib/registrations/public-form.ts` は共通v1マーカーから開催回を照合せずsuccessを復元 | `938f874` に開催回別完了・pending保護の既存実装あり。現行には未採用。新規設計より先に既存実装とテストを比較する |
| 閉じる・別の講習会への導線 | `events-list.tsx` にフォームを閉じた中間表示、`/events?view=registration`へのリンクあり | `938f874`で完了後・旧一覧導線を改善、後続`325744f`で中間表示を削除し送信前の「開催詳細へ戻る」を実装。11月6日に実ブラウザ確認の記録あり。現行はこれらを未統合。追加修正とした先の計画は訂正・保留 |
| 受付表示・管理操作の見た目 | クラス単体フラグで「受付中」、全体停止注記あり。中止は「その他の操作」内 | `325744f`、`7c11420`に表示・スタイル改善あり。現行と一部重複。全面未実装とも全面採用済みとも扱わず差分判断 |
| 種別ラベル・「参加にあたって」 | 当該追加成果は現行に未採用 | `fb5ea1c`、`81b718d`と11月6日記録に実装・検証実績あり。DBも当時適用済みとの記録があるため、将来扱う際は現定義を確認し再適用しない |
| 申込確認メール | 現行に関連実装なし | `89a25e6` に既存成果あり。今回内容・運用・採否は未評価。現行機能とは数えない |
| 初期化・世代管理 | 通常の開発課題とは分離 | 独立保守方式の記録はreset-simple、世代管理復旧成果はrecoveredに保持。通常機能へ無条件に導入しない |

上記コミットはローカルGitに存在する。保存済み `origin/main` は `938f874` で、開始HEADとの差はahead 4 / behind 35。11月6日記録の報告済みコード `81b718d` とも異なる。fetch未実施のため現在のGitHubを表さず、いずれも自動的な採用・配信基準にしない。

## 検証範囲と未確認

- 11月6日記録：UI改善・参加案内欄について検証用サイトの反映・主要ブラウザ確認、関連テスト等の成功報告あり。対象コミット・経路・除外範囲は原記録第3〜7章を参照。現行HEADへの同等性は未確認。
- 11月17〜18日：初期化・隔離復元、公開申込、管理登録、取消・残席復旧、公開アクセス等の実績は[初期化側STATUS](../shinseikai-hub-reset-simple/STATUS.md)を参照。現在のデータ件数・設定・全機能の保証ではない。
- 11月20日記録：バックアップ・保守ツール58件、開催回状態管理等93件のオフライン成功報告あり。全テスト・実DBの成功ではない。
- 今回：資料、現行コード、別履歴の成果を読み取り照合。文書・リンク・独立レビューの結果は下記履歴を参照。アプリテスト、ビルド、DB操作、クラウド接続は行っていない。変更のない過去検証を理由なく再実行しない。
- 未確認：採用判断の理由、配信版との対応、スマホ・キーボード操作・権限境界等の残る検証、バックアップ保管運用。目的に必要な項目だけ調査する。

## 開催回別CSVのローカル実装・操作確認（2026-11-30）

- 現行 `main / c0aa218` を基準に実装し、CSVは `3fc6706`、代理申込UIは `5bc3f13` にローカルコミット済み。別履歴は未統合。開催回選択部のCSVボタン、認証付きGET `/api/admin/registrations/export?group=ID`、全明細取得・CSV変換、合成テストを追加。DB・SQL・既存申込処理は変更なし。
- 全クラス・有効／取消済み、1明細1行、指定13列、BOM／CRLF／日本時間。500件ずつ最大100,000件を取得し、欠落・重複・件数変化・関連不整合・途中失敗は503で停止。requireAdmin＋SSR／RLS、キャッシュ禁止、Service Role追加なし。
- 検証（今回実行）：既存全テスト1,201件中1,195成功・6スキップ・失敗0。追加CSV4件を含む関連44件成功。型チェック・変更TS/TSXのeslint成功。合成データで0／1／複数クラス、同一申込者、取消、1,201件、特殊文字・数式・連絡先文字列化、権限拒否、関連不整合・不完全取得停止を確認。
- ビルド：通常Turbopackは完了せず停止、重複起動はロック拒否。webpackはネットワーク制限によるGoogle Fonts取得失敗、その後既存公開キー不足で/videosの事前生成失敗。ネットワーク許可とコマンド内だけの合成Supabase URL／公開キーで `next build --webpack` 成功（実DBの保証ではない）。
- 実ブラウザ確認：2026-11-30、ユーザー報告により管理者代理申込を利用したCSV書き出しと代理申込UIの動作確認完了。詳細な確認ケース・端末・Excel実機の結果は未確認。現在の配信SHA・DB/RLS実設定も未確認。連絡先の数字先頭と数式候補をアポストロフィで文字列化するため、外部ツールではこの接頭辞が見える場合あり。複数取得間の同件数更新を含む厳密なスナップショット保証はない。
- 次：コミット構成をレビューし、明示承認後にCSV機能・代理申込UIを別コミット化。必要なExcel確認を行う。DB依存が判明すれば停止。外部設定変更・DB変更・配信は別途明示承認。開始時のAGENTS差分・未追跡STATUSを保全し、STATUSのみ追記。新規コンテキストMDなし。commit・push・デプロイ・クラウド設定変更なし。

## ローカル検証と運用方針（2026-11-30確認）

- ローカルURLは `http://localhost:3000` を使用し、`127.0.0.1` は使用しない。合成リクエストで、現在のNext.jsが認識するOriginと後者が不一致となりログインAPIが403を返すことを確認済み。Origin検査は変更していない。
- ローカルの一般公開申込に必要なTurnstile関連4項目、REGISTRATION_ALLOWED_ORIGINS、SUPABASE_SECRET_KEYは直前調査時点で未設定。今回再取得・再設定なし。管理者代理申込によるCSV確認とは区別する。
- 現在の検証サイトを最終確認後に正式運用環境とする方針を維持する。今回のローカル確認は正式運用開始・配信・DB変更の承認ではない。

## 次の作業と停止条件

1. 新規UI改善計画は保留を継続する。基準案Bを採用するかは未決定。正式な作業先はpreviewを維持し、基準候補の比較をブランチ切替・merge・配信の承認とみなさない。
2. 現行固有成果の評価は下記最新履歴を参照。次は受付期限の採否、単一クラスRPC・物理削除を保留継続するか、管理ホームの公開リンクの必要性を判断し、B採用時の移植範囲を確定する。バックアップを維持し、旧初期化設計を通常アプリへ混入させない。結果不明時の共通pending保護、同じ内容・キーによる再確認、冪等性を必須条件とする。
3. 現在の配信SHA・DB定義・SQL適用履歴は未確認。基準の採用判断と実環境への反映を分け、未知のDB依存・仕様後退があれば該当取り込みを停止する。外部設定・DB書込み・公開反映は明示承認後に行う。

## 情報源の役割と参照

- [AGENTS.md](AGENTS.md)：開始・更新規則。本書は現在状態の要約、詳細な操作履歴は既存資料へリンクする。
- [reset-simple STATUS](../shinseikai-hub-reset-simple/STATUS.md)・[検証プロトコル](../shinseikai-hub-reset-simple/docs/verification-protocol.md)・[初期化runbook](../shinseikai-hub-reset-simple/docs/business-data-reset-runbook.md)：初期化・保守の正本。本文を複製しない。
- [recovered STATUS](../shinseikai-hub-recovered/STATUS.md)：復旧成果の正本。11月11日時点の停止・再開条件をアプリ全体の現在状態に流用しない。
- [AI-Workspace総合目次](../../AI-Workspace/01_プロジェクト/心勢会app開発/運用・改善記録/00_総合目次.md)：資料の入口。本書の状態をコピーせず相互参照する。Macの在庫とLibraryの一覧は区別する。
- [11月6日アプリ改善記録](../../AI-Workspace/01_プロジェクト/心勢会app開発/運用・改善記録/shinseikai-hub-preview-worklog-2026-11-06.md)：改善・検証の根拠。
- [11月20日開発基盤記録](../../AI-Workspace/01_プロジェクト/心勢会app開発/運用・改善記録/心勢会HUB_開発基盤整理と再開検証_作業記録_2026-11-20.md)：基準化の経緯。第7章の保留課題は11月6日実績と矛盾するため、現在課題として無条件に採用しない。
- [11月26日コンテキスト管理記録](../../AI-Workspace/04_資料・知識/knowledge/general/AI協働環境_三層コンテキスト管理_設計実装作業記録_2026-11-26.md)：実践で鮮度・引継ぎを評価する方針。Router/Loader/Builderの取得成功は最新性・網羅性を証明しない。

## 更新履歴

### 2026-11-30 正式な状態管理入口の整備

- 再開調査で11月20日の要約を優先し、目次未掲載の11月6日成果を選択しなかった問題を整理。既存成果と現行実装の採用差を区別した。
- 本書、preview AGENTS、AI-Workspace総合目次のみを整備対象とする。初期化・復旧STATUS、過去記録、コンテキスト取得機構、アプリ、DB、クラウドは変更対象外。
- 次回は本書と実Git状態から開始し、テーマ別の根拠へ進む。今回の文書整備をUIの修正・採用・再検証済みと扱わない。
- 独立レビュー：現行コード・別履歴・11月6日／20日記録・既存STATUSの管理範囲を照合し、重大・中の指摘なし。目次冒頭の旧Library一覧と今回のMac照合範囲の区別を明確化した。
- 検証：3文書のMarkdownリンクはすべて実在、git diff --check成功。変更は本書新規・AGENTS追記・Mac上の総合目次更新のみ。commit・push・アプリ／DB／クラウド変更なし。Library側の目次は更新していない。

### 2026-11-30 分岐履歴の確認と基準候補比較

- 対象：preview `main / c0aa218`（アプリ `4730b85`）。開始時に既存のAGENTS変更・未追跡STATUSあり。今回の許可変更は本書のみ。新規UI計画は保留。
- Gitとreflog：共通祖先 `367cdea` から、改善系統は `938f874 → 325744f → c8ed296 → 7c11420 → fb5ea1c → 81b718d → … → 9a3bfec`、元のローカルmainは `cc52f9b → 20a01d5 → 4730b85 → c0aa218` と分岐。改善成果は現行の祖先ではなく未統合であり、意図的な不採用を意味しない。`4730b85..c0aa218` はAGENTSのみの差分。
- 経緯：11月6日記録は元ツリーの未コミット変更を保全して独立worktreeで改善・配信したと記載。11月20日記録は元ツリーを基準化しpush・配信しなかったと記載。前回調査で11月19日アーカイブ内のpublic-form／events-list／registration-formが`4730b85`と一致したことを確認済み（今回は再検査せず再利用）。基準化時の巻き戻しを示す根拠はなく、元ツリーに戻さなかった個別判断理由は未確認。
- 検証済み成果：開催回別完了・共通pending保護は`938f874`、中間画面削除・送信前の詳細戻り・受付表示・中止表示は後続`325744f`、操作スタイルは`7c11420`。前の計画で後続成果を追加修正扱いした点を訂正。11月6日の報告済み配信は`81b718d`（Deployment `Ftnu17XaihRLqXkD3vkSJGbT9o1N`）。11月12日記録の検証用Productionは後続`9a3bfec`。現在の配信・11月17〜18日の確認SHAは未確認。
- 今回の読み取り比較：preview HEADとreset-simple内の`9a3bfec`の追跡ツリーを比較。現行のみ26ファイル、候補のみ15ファイル、共通で内容差70ファイル（未追跡STATUS除外、件数は移植工数ではない）。現行固有には受付期限・単一クラス受付・安全削除・バックアップ保守、候補固有には参加案内・メール・管理ナビ／スタイル等。申込キーとAPI／RPCの契約、参加案内のgetter／保存契約にも依存があり、ファイルの単純コピーでは評価しない。
- 比較判断：Aは現行仕様を保持しやすいが、広範な検証済み改善を再統合する必要がある。Bは改善・配信系統の検証済み成果と履歴を保持しやすいため条件付き推奨。ただし現行固有の安全性・必要機能の採否と移植、候補のメール運用・DB互換性を確定するまで切替しない。両案とも過去テストは変更後の成功保証ではない。
- 根拠は既存の[11月6日記録](../../AI-Workspace/01_プロジェクト/心勢会app開発/運用・改善記録/shinseikai-hub-preview-worklog-2026-11-06.md)、[11月12日記録](../../AI-Workspace/01_プロジェクト/心勢会app開発/運用・改善記録/心勢会HUB_簡易業務データ初期化_作業記録_2026-11-12.md)、[11月20日記録](../../AI-Workspace/01_プロジェクト/心勢会app開発/運用・改善記録/心勢会HUB_開発基盤整理と再開検証_作業記録_2026-11-20.md)。総合目次の既存preview STATUS入口を維持し、新規資料は作成しない。
- 検証範囲：Git・コード・既存記録の静的照合。アプリテスト・ビルド・DB・外部接続は未実行。STATUSリンク実在とgit diff --checkを確認。AGENTSの既存内容は変更せず保全。commit・push・merge・デプロイ・外部変更なし。

### 2026-11-30 B優先・現行固有成果の目的別評価

- 対象は引き続き `main / c0aa218` と候補 `9a3bfec`（reset-simple内の保存済みGit）。B優先の調査のみ承認、切替・採用・実装は未実施。開始時のAGENTS差分と未追跡STATUSを保持し、今回の変更はこの2文書のみ。新規UI計画は保留。
- 固有ファイルだけでなく共通ファイルの差分、既存検証文書、[UI設計記録](../../AI-Workspace/01_プロジェクト/心勢会app開発/運用・改善記録/01_UI画面設計_作業記録.md)第3章、[簡素化記録](../../AI-Workspace/01_プロジェクト/心勢会app開発/運用・改善記録/shinseikai-hub-admin-simplification-record.md)第7〜8章を照合。単一クラスRPCは既存一括保存で通常用途を満たすため保留・未適用と明記され、期限・物理削除も未公開として分離されていた。固有成果の存在と採用必要性は別。

| 機能・目的 | 9a3bfecとの差／推奨 | 依存・移植時の回帰確認 |
| --- | --- | --- |
| 公開受付の終了日時制御 | 候補には同等のクラス終了時刻ガードなし。既存フラグ・定員・公開条件はあり。現行の日時境界・不正日時拒否・期限前後の表示更新・API全件照合は一つの機能として保全。期限仕様を採用するなら一式移植、実装済みだけを理由に自動採用しない | `20261028`が公開submit_registrationを置換。候補のメール用冪等契約・参加案内／受付表示と統合要。UIだけでは直接POSTを防げない。JST境界・不正日時・ページ欠落・時計復帰・ロック待ち後再判定・期限後の同じキー再確認・管理者代理申込非変更を確認。[既存仕様・試験](../shinseikai-hub-preview/tests/public-reception.md) |
| 単一クラスの親子受付一括切替 | 候補は親受付操作＋既存一括編集と案内で対応。新RPCは過去に保留判断あり。保留継続を推奨。現行の再取得・古い応答破棄はこの機能に伴う保護として保全し、機能を移す場合に組み込む | `20261029`、新管理API、認証済みSSR、親版・期待フラグ・親子ロック。移植時は0/1/複数、会員拒否、結果不明再取得、同時追加／削除／申込、途中失敗を確認。[仕様・試験](../shinseikai-hub-preview/tests/single-reception.md) |
| 履歴なし開催回の物理削除 | 候補の「一覧から削除」は履歴保持の非表示であり別機能。現行は確認前後の対象・履歴照合、同一トランザクションの物理削除。通常運用は候補の非表示で足りるため保留継続を推奨、成果は削除しない | `20261023`のadmin_delete_event_group、管理削除API・UI。移植時は取消を含む履歴拒否、権限、確認後変更、同時申込／クラス追加、ロールバック、RPC不在時の停止を確認。[仕様・試験](../shinseikai-hub-preview/tests/event-group-deletion.md) |
| DBバックアップ取得・検査 | 候補にツールなし。独立保守として維持・移植を推奨。取得成功と復元成功は別。11月8日／17日の35表復元実績を、現行スクリプト全版の保証にはしない | Supabase CLI・psql等、固定対象・秘密管理・新規保存先。モック58件は次項との合計という11月20日記録を再利用。対象違い・保存先／権限・途中失敗・COPY/SHA・機密非出力、必要時に新規隔離復元。[手順](README.md#検証用supabaseのdbバックアップ) |
| 初期化前の読み取りドライラン・世代管理設計 | 候補に同等ツールなし。成果は保全するがBの通常開発への移植は保留。現行文書の「世代対策完了まで削除しない」は旧設計で、後の独立保守方式を未実施扱いする根拠にしない | psql・0600接続情報・承認カタログ・READ ONLY、OIDを含むためDB変更で基準再利用不可。モック以外の実SQL成功は未確認。採用時は未知FK／ACL・カタログ変化・個人情報非取得・書込み不可を確認。運用正本はreset-simpleのrunbook／preflight |
| 管理ホームから公開ページへのショートカット | 現行は開催案内・スケジュール・動画への3リンク。候補では該当欄なし、サイト共通ナビに対応経路あり。目的は保全、移植は利用頻度・重複を見て保留。過去記録にも3リンクの実績があり新機能とは扱わない | 既存URL・動画の既存認証のみ。採用時は共通ナビとの重複、権限別遷移・戻り先・モバイル／キーボードを確認。home-navigation／admin-home-independent-schedules試験に関連ケースあり |
| 旧一覧・管理分岐・編集配置・独自スタイル | 候補に改善済みの導線・共通スタイル・編集UIあり。旧申込一覧／中間表示／旧ラベル／受付設定を詳細内に隠す配置のBへの移植は不要。差分があること自体を固有の新成果とは数えない。保全履歴は残す | 共通ファイル丸ごとの上書きを避け、候補の開催回選択URL・履歴保持・参加案内・公開受付表示を維持。移植する機能と交差する画面だけ回帰確認 |

- 追加の重要差分確認：申込者管理の開催回／scopeのURL復元はむしろ候補側の成果。認証ログイン、Turnstile検証、公開結果マッピング、開催回保存のpending／冪等制御、予定作成編集、申込者管理のサーバー絞込ロジックは比較した主要ファイルが同一。これらを現行固有として再移植しない。共通機能も変更後の検証は必要。
- 検証根拠の限界：期限・単一・削除にはモック／隔離DB試験コードと手順が存在するが、本調査では個別の全成功を新たに認定しない。11月20日の93件は開催回状態管理等の限定報告。バックアップ・保守58件も実DB成功を意味しない。今回テスト・ビルド・Docker・DB・外部接続は未実行。[11月8日バックアップ復元記録](../../AI-Workspace/01_プロジェクト/心勢会app開発/運用・改善記録/心勢会HUB_DBバックアップ・復元検証_作業記録_2026-11-08.md)とreset-simpleの11月17〜18日実績を対象日・範囲限定で再利用。
- B採用前：上記保留の運用要件をユーザー判断し、現在の配信SHA・DB/RPC/SQL適用履歴を必要範囲で読み取り照合、採用対象だけ依存順に移植してオフライン／必要な隔離試験を行う。メール・参加案内の候補側契約、共通pending・期限後の同一申込再確認を壊さない。基準採用・コード移植・SQL適用・配信は別の作業範囲として扱う。
- AGENTSは承認済み3点を既存項目へ統合：後続成果と配信版まで読む、別worktree成果の統合状況をSTATUSへ残す、基準化と配信一致・採否確定を区別。既存追記を残し新規ルール節・管理機構は作成しない。総合目次からの既存STATUS入口を維持。
- 文書リンク・git diff --check、Git状態と許可2文書以外の追跡ファイル内容を照合。コード・SQL・外部変更、基準切替・commit・push・merge・デプロイなし。

### 2026-11-30 代理申込フォームの操作ボタン改善

- 対象：現行 `main / c0aa218`＋既存の未コミットCSV等の差分を保全。代理申込フォームと既存registrations CSS、CSS依存を読み込む既存テストのモックのみ変更。
- 登録をえんじ色の主要操作、キャンセル・再取得2種を白背景／えんじ色枠の補助操作にした。既存controlsを再利用し、44px以上・16px文字・折り返し、スマートフォンの最終操作は縦配置。
- 確認はwindow.confirmでありブラウザ／OS標準表示。確認方式・登録処理・入力検証・API・認証・DB・CSV仕様は非変更。
- 今回実行：代理登録の既存回帰23件成功、変更TSXのeslint・型チェック・git diff --check成功。実ブラウザ／スマートフォン実機の外観は未確認。UI限定のため全ビルド再実行なし。
- 新たな外部操作・DB書込み、commit・push・デプロイなし。次はlocalhost上で表示確認。既存AGENTSのNext.js自動追記も保全。

### 2026-11-30 ブラウザ確認の受領・コミット準備

- 基準：`main / c0aa2182276a903b637a21001bb6adba9fe96895`。CSV・代理申込UIの実ブラウザ確認完了をユーザーから受領。確認済み範囲は管理者代理申込によるCSV出力とUI操作。過去の未確認記述は当時の記録として保持し、現状は冒頭の機能要約へ反映。
- 自動検証は既存結果を再利用（CSV追加4件を含む関連44件、代理登録23件、既存全体1,195成功／6スキップ、型・lint、合成設定のwebpackビルド）。今回は文書と差分分類のみのためテスト再実行なし。
- 分類：CSVはregistration-browser.tsx、CSV専用API、csv.ts、csv-server.ts、registration-csv.test.mjs。UIはproxy-registration-form.tsx、registrations.module.css、proxy-registration.test.mjs。現時点の差分はファイル単位で分離可能。
- STATUSは作業前から未追跡で、以前の基準調査等も含む共有記録。無関係な履歴をCSVコミットへ混入しないため、先行する文書コミットへの分離を推奨（まだ実施しない）。機能2コミットだけに限定する場合はSTATUSを未ステージで保持し、文書の採用を別途判断する。
- AGENTSの既存ルール変更とNext.js自動追記は今回の2機能から除外し保全。環境ファイル・生成物・個人情報CSVはコミット対象外。新規管理ファイルなし。ステージ・commit・push・デプロイ・外部変更なし。

### 2026-11-30 承認済み3コミットの作成

- ユーザーの明示承認によりCSV5ファイルを `3fc6706`（feat: 開催回別の申込明細CSV書き出しを追加）、UI3ファイルを `5bc3f13`（style: 代理申込フォームの操作ボタンを改善）へ個別コミット。続く文書コミットは本STATUSのみを対象とする。
- 開発基準は同じpreview作業ツリーのまま。既存AGENTSの未コミット変更は除外して保全。環境変数ファイル・秘密値・個人情報CSV・SQLは対象外。各ステージ対象一覧とdiff --checkを確認。
- 保存済みorigin/mainに対し開始時点でahead 4 / behind 35。3コミット完了後はahead 7 / behind 35となる見込み。fetch未実施のため現在のリモート状態ではない。通常pushは履歴分岐により拒否される見込みで、今回の成果だけが配信されるとは扱わない。
- push・デプロイ・merge・rebase・force pushは実施せず、配信前に実リモートとの差分と既存基準差を別途確認する。今回新たなアプリ変更・テスト再実行・外部設定変更はない。過去の未コミット／未配信記述は当時の履歴として保持する。

### 2026-11-30 配信基準への限定統合の検証完了

- 型チェック、変更TS/TSXのeslint、合成URL／公開キーによる `next build --webpack` 成功。全回帰1,447成功・3スキップ。ビルド時のみGoogle Fonts取得にネットワーク利用、実DB接続なし。git diff --checkとSTATUSの相対リンクを確認。未統合の単一クラス・安全削除・受付期限の試験リンク3件は、成果保全先の元previewへ向けた。
- 環境変数ファイルはコピーせず、元mainのnode_modulesをローカル検証用にシンボリックリンク（Git対象外）。追加対象の秘密キー形式検査に一致なし。環境ファイル・SQLは差分に含まれない。AGENTS／STATUSは元mainの既存文書を継承し、新規の管理体系は作らない。
- CSVの移植コミットf540ea0のみ作成済み。UI・引継ぎ文書はレビュー用の未コミット差分。push・デプロイなし。
- ローカル確認：元サーバーとポートを分け、統合worktreeで検証用URL・公開キー・管理者メールを安全な方法でプロセス環境へ設定し、`npm run dev -- --hostname localhost --port 3001`。`http://localhost:3001/admin/registrations`でURL復元・代理申込UI・CSVを確認。秘密値をコマンド履歴へ書かない。一般公開申込用設定は未設定のまま。元worktreeの.env.localを無条件コピーしない。

### 2026-11-30 統合版ブラウザ確認完了・配信準備

- ユーザーからlocalhost:3001の統合版でCSV・代理申込UI・既存画面に問題なしと報告を受領。過去の未確認記述をこの結果で更新する。端末別・Excel個別ケースの詳細は未確認。
- 最新fetch後のorigin/mainは9a3bfecで変更なし。統合ブランチはその子孫。CSV f540ea0、UI e075514、続く文書コミット（AGENTS／STATUSのみ）で構成。既存配信側のURL復元・共通ナビ／スタイルを保持、既存API・認証・公開申込・SQLに差分なし。全回帰1,447成功／3スキップ、型・lint・合成設定webpackビルドの既存結果を再利用し、今回は文書・コミットのみのため再実行なし。
- 元main 0b96a96・既存7コミット・元AGENTS未コミット差分を保全。元STATUSは成果所在の引継ぎ追記だけで未コミットのまま。統合先AGENTSは既存ルール継承であり、元の未コミット差分を消去／ステージしない。
- 起動はnode_modules外部シンボリックリンクのTurbopack制約により `npm run dev -- --hostname localhost --port 3001 --webpack` を使用。元環境ファイルをコピーせずプロセスだけに設定継承。ログイン200・未認証管理画面307も確認済み。
- 配信手順（未実行）：再fetchで競合なし確認→統合ブランチだけpush→検証プロジェクトのPreviewを確認（管理者メールはProductionのみのためPreviewでの管理者ログインは現設定では不可）→PRでmainへ取り込み→検証用ProductionのReady・Git SHA・ドメインを照合→管理者／公開画面とCSVを最終確認。Preview環境不足時は設定変更や手動配信へ自動移行せず承認を得る。配信対象は検証用shinseikai-hub-previewであり本番用shinseikai-hubではない。旧Deploymentへ戻す場合も別途承認、DB巻戻しなし。
- 配信後の一本化（未実行）：配信確認後に開発先を統合系統へ一本化し、元main・既存成果・AGENTS／STATUS差分・環境設定のバックアップと採否を確認。元ツリーをアーカイブして当面保持し、日常作業は統合先のみとする。node_modulesを統合先へ独立インストールするまで元ツリーを削除しない。元の設定を検証先照合して安全に移し、localhostの起動先・ポートを一本化。恒久パスへの移動・worktree削除・main置換は別途承認。既存保留機能は引き続き非統合。
- 環境ファイル・秘密情報・SQL・DB・クラウド設定変更なし。push・デプロイ・worktree削除なし。git diff --check、文書リンク、差分ファイル一覧と秘密キー形式検査を確認。

### 2026-11-30 統合ブランチpush・Preview確認

- 承認によりfetch後ahead 3／behind 0を確認し、integrate/csv-admin-uiだけpush。配信SHAは7c8ed75671904791bb4d59e1350d6956780f2602。Preview Deployment dpl_3XwfcgymaPrkyCAUcAFL5WWvQt46はREADY。
- [Draft PR #1](https://github.com/gao-dao/shinseikai-hub-preview/pull/1)をmain向けに作成、未merge。Previewの管理者メール不足は既知のため設定変更なし。Productionは9a3bfecのまま。DB・SQL・クラウド設定変更・元worktree削除なし。
- この実行結果追記は未コミット・未push。次はPreviewの許可範囲で表示確認し、別途承認後にmain取り込み／検証用Production反映を行う。

### 2026-11-30 検証用Productionへの承認済み配信

- STATUS追記をbdc6957へ文書コミットして統合ブランチへpush。PR #1は最新SHAのチェックsuccess・mergeable true／cleanを確認しDraft解除、通常mergeでmainへ統合。merge SHAは1685bebfd00fc17e21f4af00dea32c68b166943c。
- 検証用shinseikai-hub-previewのProduction Deployment dpl_H8xE1Y9o3XGPHJBP7Y4AXVhMqFKaがREADY、プロジェクトの現在Production対象も同ID・同SHAと照合。配信ドメインはshinseikai-hub-preview.vercel.app。配信後の実ブラウザ確認は未実施。
- 従来の本番shinseikai-hub、DB・SQL・環境変数・クラウド設定は変更なし。元worktree・既存コミット・AGENTS差分を保全。ダミーデータ削除・ローカル一本化はユーザーの配信後確認完了まで実施しない。
- この配信結果追記は未コミット・未pushで保持。配信済みSHAと文書追記を区別する。

## 元worktreeの固有記録の保全（2026-12-01継承）

以下は元STATUSの未コミット固有履歴を原文で保全したもの。当時の未完了記述は後続履歴で解消されている。

### 2026-11-30 配信基準worktreeへの統合成果の所在

- 元mainは0b96a96のまま、既存7コミットとAGENTSの未コミット変更を保全。別worktree `/Users/takashima/Documents/GitHub/shinseikai-hub-preview-integration`、ブランチ `integrate/csv-admin-ui` に9a3bfec起点でCSVをf540ea0へ統合。UIは既存共通スタイルを維持し不足配置のみ採用、UI・継承文書は未コミット。通常開発基準の恒久切替ではなく配信向け限定統合。
- 詳細・検証結果・未確認・再開手順は[統合先STATUS](../shinseikai-hub-preview-integration/STATUS.md)を正本とする。全回帰1,447成功／3スキップ、型・変更lint・合成設定webpackビルド成功。統合版ブラウザ確認は未実施。既存保留成果・保守ツールは未統合。DB・SQL・クラウド変更、push・デプロイなし。

### 2026-11-30 ダミー開催回15・16の限定削除準備（削除未実行）

- ユーザーが両開催回をダミーと確定。既存psql・verify-full・READ ONLYで詳細照合。対象クラス27／28／29、申込28〜32、明細30〜35（有効4・取消2）。各明細の親申込・クラス所属一致、対象外からの明細参照は今回の検索で検出なし。対象保存要求はresult.group_idで各1件、input.group_idを使った未完了候補0件（JSONの全構造照合は未完了）。要求キー・payload・個人情報は出力しない。
- 既存preflightの直前確認は137行・想定FK5・内部DELETEトリガー5、構造異常なし。ACL等の全行一致、公開申込冪等性記録の対象対応は未確認。
- バックアップCLIは指定2.122.0と一致。一方docker info失敗でDocker Engine利用不可。既存手順の起動済みDocker条件を満たさず、バックアップ・新規隔離復元は未実行。パスワードリセットや自動インストール・CLI一時ロール発行は行わず停止。書込み停止／定義変更停止の現在状態も未確認。
- 全保存要求ID出力を含む初回コマンドは自動承認レビューで拒否され未実行。その後対象15・16に限定した件数だけ取得。次はDocker Desktopの起動確認とバックアップ方式・書込み停止条件を整え、直前バックアップ・復元照合後に限定削除SQLをレビューし最終承認を得る。削除・DB書込み・クラウド設定変更・commit・pushなし。

### 2026-11-30 バックアップ成功・新規隔離復元の停止

- Docker Engine29.8.2、Supabase CLI2.122.0を確認し、既存backup-preview-db.pyのonline／schema-changes-paused方式で取得成功。保存先は `~/Documents/shinseikai-db-backup/2026-11-30_183824_719579+0900-preview/`。4 SQLとSHA256SUMS、BACKUP_REPORTは既存手順の成果物。4ファイルSHA再照合成功。同時点整合性・削除直前性は未保証。
- 対象保存要求はresult.group_id 15／16で各1、結果のclass_idsはそれぞれ27／28,29の範囲内。未完了保存要求は全体0。公開申込冪等性記録は全体1件、対象対応は未確定のため削除対象に含めない。
- 新規Dockerコンテナhub-csv-restore-20261130をネットワークなし・ポート公開なしで作成。既存監査DBは読み取りのみ。postgresのロール権限不足後、隔離側supabase_adminでロール名のみ前提作成。Auth参照定義はauth.users等の定義順／前提不足により失敗しトランザクションrollback。関数即時検査遅延でも同段階で失敗したため再試行を停止。業務・データ復元には未到達。既存Supabase一式の初期化手順を省略した単体コンテナでは不十分だった。
- 復元確認は未完了で削除準備完了とはしない。新規隔離コンテナは停止・削除せず保全。次は既存記録と同じSupabase初期化済みの新規隔離環境を用意する手順を具体化し、Auth参照SQLを無条件適用せず復元を再開。クラウドへの業務書込み・削除、設定変更、パスワード変更なし。CLIバックアップの承認済み一時認証ロールのみ例外。

### 2026-11-30 過去成功手順による新規Supabase隔離復元の完了

- 11月17日記録第4章と11月12日新規環境準備を再利用。既存ローカルSupabase設定を新規 `~/Documents/shinseikai-db-backup/hub-restore-check-20261130/` に継承しproject_id・ポート6332x→6232x、shadow62320だけ分離、supabase start成功。新コンテナsupabase_db_hub-restore-check-20261130、PostgreSQL17系。既存監査DB・バックアップ原本は非変更。新しい管理機構／スクリプトなし。復元用Supabase標準設定のみ作成。
- 取得済み2026-11-30_183824_719579+0900-previewの4ファイルSHA再照合成功。業務表0確認後schema_preview.sqlをpsql -X -v ON_ERROR_STOP=1 --single-transactionで復元成功。Auth／roles参照SQLは投入しない。
- データは過去の0行Auth COPY2表除外後に追加列差でロールバック。今回差分はcustom_oauth_providersのclient_auth_method／client_assertion_audience（0行）。過去と同じ空COPY除外方式を計3表に適用しメモリ上だけで加工、原本非変更で復元成功。
- COPY対象35表・157行、復元先35表すべて件数一致、不一致0。業務・保持9表RLSすべてON、未検証制約0、孤立明細0。15は取消1件、16は有効4／取消1件で対象一致。全行値の完全一致・Auth全機能・4dumpの共通時点性は保証しない。
- 削除は未実行。対象は開催回15・16、クラス27〜29、申込28〜32、明細30〜35。保存要求各1件は対応確認、公開申込冪等性1件は対象対応未確定のため保全。削除前の書込み停止・最新対象再照合・バックアップ後の変更確認と最終承認が必要。オンライン取得のため削除直前バックアップと自動的に同一視しない。

### 2026-11-30 承認済みダミー開催回15・16の物理削除完了

- 検証用Session pooler・検証Project Ref付きユーザー・verify-fullで接続。削除前に復元済みバックアップ2026-11-30_183824_719579+0900-previewと業務6表の件数／全行ハッシュ一致、別のactive／idle-in-transactionセッション0、既存preflightで想定FK・内部DELETEトリガーを再確認。
- 6表にSHARE ROW EXCLUSIVE NOWAITロックを取り、競合書込みを削除トランザクション中だけ停止。ロック後にもバックアップ全行一致と対象ID集合を再検査し、単一トランザクションで明細30〜35の6件、申込28〜32の5件、クラス27〜29の3件、開催回15・16の2件、対応保存要求2件を削除。各DELETE件数を検査しCOMMIT応答成功。想定外時は例外rollbackの構成。
- 未対応の公開申込冪等性記録1件は全行比較で保全。profiles・videos・fingerprint_secretは削除前後の全行ハッシュ不変をトランザクション内で確認。SQL・RLS・権限・シーケンスは変更なし。独立した削除後READ ONLY接続で対象5表0件、冪等性1件、孤立明細0を確認。
- サービス全体の恒久的な書込み停止／Data API停止は行わず、ロックによる一時停止。COMMIT後の新規書込みは通常どおり可能。Auth更新・外部ログ／メール・ダウンロード済みCSVまでの削除／同一性は対象外。既存バックアップ・隔離復元DB・元worktree・AGENTS差分を保全。新規管理ファイル／スクリプトなし、commit・push・配信なし。

### 2026-12-01 一本化後の品質検証

- 対象：正式開発先integration、`develop/local / 1685bebfd00fc17e21f4af00dea32c68b166943c`。開始時はAGENTS.md・STATUS.mdの既存未コミット差分のみ、未追跡なし。Node20.20.0／npm10.8.2、独立インストール済み依存を使用。
- 参照：本AGENTS／STATUS、package.json・tsconfig・eslint／Next設定、tests/db-verification.md・DBオプトイン試験・外部検証のmock／CLI拒否試験、公開ページ／Supabase初期化コード、Next同梱CLIガイド、reset-simple検証プロトコル、AI-Workspaceの11月30日開発運用記録。過去成功条件を今回の実測と区別した。
- 先に既存開発サーバーをSIGINTで正常停止（終了コード0）、port3000待受なしを確認。開発・ビルドの生成物競合を避けた。再起動はしていない。
- 実行：`./node_modules/.bin/tsc --noEmit`、`npm run lint`（全体）、`SHINSEIKAI_IDEMPOTENCY_DB_TEST=0 SHINSEIKAI_LIFECYCLE_DB_TEST=0 SHINSEIKAI_OCCURRENCE_DB_TEST=0 node --test tests/*.test.mjs` は各終了コード0。全54テストファイル、総数1450・成功1447・失敗0・skip3・cancelled0・todo0。skipは既存の開催回ライフサイクル／申込冪等性／開催回編集の隔離DB試験で前回と同じ。型・Lintに警告なし。前回の変更ファイルLintより今回は全体Lintを確認。
- ビルド：許可したOS環境だけを継承するプロセス内でNEXT_PUBLIC_SUPABASE_URL=https://build-only.example.invalid、NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=synthetic-build-public-key、NEXT_TELEMETRY_DISABLED=1を指定し `npm run build -- --webpack`、終了コード0。過去の合成設定webpack成功手順を再利用。Google Fonts取得あり。ローカル.env.localはNextが読み込むがURL／公開キーはプロセス値が優先し、実DBの接続情報は使用しない。環境ファイル・セキュリティ設定は非変更。コンパイル・TypeScript・ページ生成完了、ログに警告なし。合成設定ビルドは配信物として使用しない。
- テストはmock／静的検査と一時fixtureを使い、実DB試験3件は無効。ビルドの動的データページは動的のまま、登録・メール送信等のAPIを呼ばない。DB・外部サービス書込み、完了済みバックアップ・復元・削除・ブラウザ確認は実施していない。
- 今回の追跡変更は本STATUSの更新だけで既存AGENTS差分を保全。アプリ・SQL・テスト・依存・設定に差分なし、git diff --check成功。既存リンク確認、HEAD不変。commit・push・配信・DB／クラウド設定変更なし。
- 次：独立コードレビューへ進める状態。ただし今回は未実施。実DB／実外部サービスの結合動作・本番相当設定ビルドの保証ではなく、skip3件も未検証のまま。レビュー・修正は別途指示後。開発サーバーは停止中。

### 2026-12-01 参加案内RPCの検証不足の解消

- 独立レビューは3領域で実施し確定アプリ不具合0件。Mediumとして残った参加案内RPCの実PostgreSQL検証不足だけを、ユーザー承認で解消。計画回・レビュー回はいずれも読み取り専用で記録更新せず、今回その結果と実行範囲を引き継ぐ。
- 基準 `develop/local / 1685beb`、開始時に既存AGENTS／STATUS差分あり。変更はtests/occurrence-editor-db.test.mjs、tests/occurrence-editor.md、本STATUSのみ。元worktree・アプリ・SQL・依存・設定は変更なし。
- 既存の22件／27件成功記録と既存隔離方式を再利用。旧RPC置換ケースを参加案内SQL適用前へ移し、既存26サブテスト中1件を適用前に実行し、残り25件と追加8件を最終RPCで検証。保存取得、NULL／境界、不正型、旧新互換、同一キー再確認／並行保存、参加案内だけの並行変更、新形式の競合拒否、旧形式の保持、後段失敗rollback、権限・関数属性を確認。詳細は[開催回編集検証記録](tests/occurrence-editor.md)。
- `node --check tests/occurrence-editor-db.test.mjs`、`git diff --check`、`SHINSEIKAI_OCCURRENCE_DB_TEST=1 node --test tests/occurrence-editor-db.test.mjs` は各終了コード0。DB試験は35成功・失敗0・skip0、約23秒。全体1447成功との直接比較ではなく今回の限定範囲。テスト失敗なし、アプリ／SQL修正不要。
- Docker通常権限の事前確認はsocket permission denied、許可済み範囲の昇格確認でローカルDocker Desktopと指定イメージ存在を確認して実行。ダウンロード・接続先変更なし。新規コンテナ1個のみ、network none・read-only・tmpfs・port／host mountなし・TCPなし・合成データ。実行中の専用名を確認、終了後は既に自動削除済みでinspectはnot found。既存DB・バックアップ・復元DB・監査DB・クラウドへの接続／書込みなし。
- 他2DB試験は今回のSQL変更の直接対象外で実行せず。過去の冪等性21件成功はcreated_new後の現在版を保証しない。開催回状態管理の現在版の成功証跡も今回新たに認定しない。全自動テスト・型・Lint・ビルド・ブラウザ・保守検証は再実行なし。
- 未確認：PostgRESTのoverload選択、実クラウドDBのRPC／ACL／RLS、Firewall等。今回の成功で正式運用準備全体が完了したとはしない。commit・push・デプロイ・クラウド操作なし。次は結果報告し、残る運用確認の指示を受ける。

### 2026-12-01 余剰ACL隔離検証・Data API手動確認の受領

- ユーザー承認により既存開催回編集DB試験の中へ限定ACLケースを追加し、新規の使い捨て隔離DBだけで検証。対象42付与を再現、明示6表のTRUNCATE／REFERENCES／TRIGGERのみREVOKEし0を確認。対象外ACL・関数・RLS・FK・トリガー・スキーマ／デフォルト権限の不変、前後の代表操作成功。詳細はtests/occurrence-editor.md。実行コード0、36成功・失敗0・skip0、約26秒。クラウドの余剰ACLは変更せず残る。
- 先行する承認済み読取調査ではVercel配信／Firewall、主要16関数本文、9表RLS、参加案内SQLは記録と一致しユーザーが確認範囲を完了扱い。権限追加調査で対象3権限はpostgres直接付与、対象ロールに継承元・列追加付与なし、postgres／supabase_adminのpublicデフォルトにも同3権限あり。以前の読取回は文書更新せず今回引き継ぐ。付与日時・実行履歴は未確認。
- Data APIの現在設定は今回のユーザー手動報告：Enable ON、Exposed schemas publicのみ、Automatically expose new tables OFF、tables 0/9・functions 0/15、設定変更なし。これはCodexのAPI実測ではない。
- 公式公開ソース https://github.com/supabase/supabase/blob/master/packages/pg-meta/src/sql/studio/database/privileges.ts を読取。テーブルは3ロールすべてに4DML権限、関数は3ロールすべてにEXECUTEがあるstatus=grantedだけを公開件数へ計上。部分付与はcustomで件数外。関数は同名overloadを集約する。取得済みの限定ACLでは一律公開対象0であり、0/9・0/15は既存動作と矛盾せず、全アクセス不可を意味しない。画面の0を解消するGRANTは不要。公開ソースmasterと稼働Dashboardの厳密な版一致は未確認。
- Node24は既存導入先（nvm、Homebrew標準パス、/usr/local/bin）で見つからず、確認できたNodeは20.20.0と20.15.1のみ。新規インストール・切替を行わず、Node24のDB無効化全自動テストは未実施。既存Node20の1447成功結果をNode24の成功とみなさない。
- 変更は既存tests/occurrence-editor-db.test.mjs・tests/occurrence-editor.md・本STATUS。既存AGENTS差分を保持。アプリ・追跡SQL・設定・依存非変更。新規管理機構なし。クラウドREVOKE・デフォルト権限変更・業務操作、他2DB試験、Nodeインストール、commit・push・デプロイなし。
- 次：結果報告後、クラウド限定REVOKEの採否とNode24の確認方法は別途承認。完了済みのDB保守・配信／Firewall確認・ブラウザ操作は繰り返さない。

### 2026-12-01 クラウド限定REVOKE適用前の照合

- ユーザー承認済み。既存verify-full接続で検証Project Ref・対象42付与・必要DML／EXECUTE・主要16関数と隔離検証の前提を照合し一致。変更前状態はtests/occurrence-editor.mdへ記録。
- この項目の時点ではREVOKE未実行。適用時に同じ事前ダイジェストを再照合し、同一トランザクションの不変確認が一致した場合のみCOMMITする。想定外はROLLBACK、結果不明なら再適用しない。

### 2026-12-01 承認済みクラウド限定REVOKEの完了

- 対象は検証用Project Ref ofyxyiumpjsfmycchbkiのみ。既存Session pooler・既存CA・verify-full、postgresロールを照合。最初の適用前調査はREAD ONLY。変更前のDML／EXECUTE一覧と不変情報ダイジェストを既存検証記録へ保存してから適用。
- 適用トランザクションで事前ダイジェスト再一致を確認。隔離検証済みの2文だけを実行し、COMMIT前に余剰42権限→0と対象外情報不変を確認してCOMMIT成功。別のREAD ONLY接続でも0と同じダイジェストを確認、終了コード0。詳細は[既存検証記録](tests/occurrence-editor.md)。必要DML／EXECUTE・RLS・FK・トリガー・関数定義・デフォルト権限等は維持。
- 今回のDB変更は6表・3ロールに対する明示対象のTRUNCATE／REFERENCES／TRIGGER除去のみ。デフォルト権限変更・対象外REVOKE・業務RPC・業務データ操作はなし。クラウドの代表操作、完了済み隔離試験・バックアップ・復元・品質検証は再実行していない。既存バックアップ／復元DB・元worktree非変更。
- 旧バックアップの復元で旧ACLが戻り得る。将来は実ACLを再照合して承認済みの権限方針を適用する。再現用の同じ2文を追加マイグレーションにする案を提示するが、今回は追跡SQLを作成・変更しない。既存履歴の書換え・デフォルトACL見直しとは分ける。
- Node24併用案：既存nvmが導入済みで.zprofileから読込、default aliasは20。将来承認後、サブシェル内のnvm install 24でNode20と既定設定を保持して追加し、nvm exec 24で必要コマンドだけ実行する方法を推奨。新しい管理機構・.nvmrc・default変更は不要。今回はNodeインストール／切替／テストを実行せず、Node24のテストは未確認のまま。
- 今回のローカル変更は本STATUSと既存検証記録のみ。既存AGENTS・DB試験差分は保全。アプリ・追跡SQL・依存・設定は変更なし。commit・push・デプロイなし。次は適用結果報告と、Node24併用導入・テストの採否判断。

### 2026-12-01 Node24併用導入・DB無効全自動テスト・追跡SQL保存

- ユーザー承認で既存nvmへNode v24.23.0（npm11.21.3）を追加。サブシェル内インストールとnvm execを使用し、Node20.20.0のバイナリSHA・通常シェル・default alias20を保持。新ツール、既定変更、依存更新なし。
- `nvm exec 24 env SHINSEIKAI_IDEMPOTENCY_DB_TEST=0 SHINSEIKAI_LIFECYCLE_DB_TEST=0 SHINSEIKAI_OCCURRENCE_DB_TEST=0 node --test tests/*.test.mjs` は終了コード0、1450件中1447成功・失敗0・skip3、約19秒、警告なし。前回Node20の全体集計と一致。参加案内・ACL追加ケースはDB試験内なので無効時は集計に加わらない。隔離DB36成功とは別の結果。詳細は[既存検証記録](tests/occurrence-editor.md)。
- 追加SQL：[20261201_revoke_unused_table_privileges.sql](supabase/migrations/20261201_revoke_unused_table_privileges.sql)。クラウド適用済み2文と同じ対象・権限・RESTRICT、同じtransaction／timeoutsを保存。既存隔離試験内の2文とも大小文字／空白を除いて一致。既存マイグレーション・アプリ・package.json・lock・設定は非変更。デフォルト権限変更、クラウド再適用なし。
- 旧ACL復元の可能性・適用済みクラウドへ自動再適用しないことをSQLコメントと既存検証記録に保持。新規環境へ同じ権限方針を再現できるよう前進SQLとして残す。既存バックアップ・復元DBは非変更。
- 今回型・Lint・ビルド・Node20全体・隔離DB・クラウド照合・業務データ操作は再実行なし。ローカル変更は追加SQL、本STATUS、既存検証記録。既存AGENTS／DB試験差分を保持。commit・push・デプロイなし。次は今回の結果報告と正式運用開始に向けた残事項の判断。


### 2026-12-04 確定運用方針と既存文書の最終整理

- ユーザー確定方針（原則週1回＋重要操作前／90日保持／管理・復元・問い合わせは本人／開始日別途決定／講習会案内と合わせて周知）を冒頭とREADMEの運用節へ反映。既存バックアップ取得・復元runbookの安全条件は変更せず、旧ACL復元の注意と参照経路を明記。
- 本書とtests/occurrence-editor.mdへ現在要約と履歴の境界を追加。従来本文は削除せず保全。AGENTSは既存ルールで足りるため今回非変更。総合目次→統合先STATUS／AGENTS、11月30日作業記録への経路を照合し、過去の「次回作業」を現在の未完了と混同しない。現在状態を外部目次や初期化側STATUSへ複製しない。
- 今回の変更は既存STATUS.md・tests/occurrence-editor.md・README.mdのみ。既存AGENTS／DB試験／追加マイグレーションの差分と元worktreeを保全。完了済みテスト・バックアップ・復元・クラウド確認は再実行せず、アプリ・SQL・DB・クラウド設定も非変更。commit・push・デプロイなし。
- 最終コミット案：開催回編集DB試験、限定REVOKE追加マイグレーション、文書整理（既存AGENTS差分を含む）の3単位。コミット実行は未承認・未実施。正式運用開始日は別途決定し、講習会案内と合わせた周知を残す。


### 2026-12-04 中断・AI-Workspaceからの再開手順

- 中断理由：正式開発先のCode Helper (Plugin)と元previewのnode_repl 2件が対象ディレクトリをcwdとして保持。シェル作業先を/private/tmpへ変更しても解放されない。強制終了・使用中の移動は実施しない。PIDは再起動で変わるため再開時はパスから再確認する。
- 再開起点：`~/Documents/AI-Workspace` を開いた新しいCodexセッション。旧preview／integrationを開いたエディタのウィンドウ・ターミナル・旧セッションを通常操作で閉じる。会話内容の自動継承に依存せず、本STATUS冒頭・本節・既存総合目次を読む。現在の未コミット3文書と外部総合目次の更新を保全する。
- 完了済み：追加履歴3bundleとdirty成果2組の保全・Git復元／ハッシュ照合、旧本番・recovered・reset-simpleの移動と共有Git修復、独立clone準備、環境4項目／依存21662ファイル照合、参照更新。これらを作り直さない。既存保全証跡は `../../shinseikai-codex-recovery/preview-worktree-snapshots/2026-12-04_independence/` のgit-bundle-verify.txt・artifacts.sha256・git-status-and-files.json。/private/tmpの一時スクリプトが残っていることを再開条件としない。
- 残作業1：使用中プロセス不在・正式開発先develop/local／a935fff・想定差分AGENTS/README/STATUSだけ・一時独立cloneの存在と同HEADを照合。今回以後の追加変更があれば保全し、一時cloneへ必要な差分だけ反映する。既存bundle再作成や完了済み全試験は行わない。
- 残作業2：旧正式開発先を `~/Documents/shinseikai-codex-recovery/.shinseikai-hub-preview-integration-before-independence-20261204` へ退避し、準備済み `.shinseikai-hub-preview-integration-staging-20261204` を `~/Documents/GitHub/shinseikai-hub-preview-integration` へ配置。退避先が存在する場合は上書きせず停止。正式パス、a935fff、develop/local、環境・依存を保持する。
- 残作業3：元previewを `~/Documents/shinseikai-codex-recovery/shinseikai-hub-preview` へ移動し、移動した元previewから `git worktree repair` で退避した旧integrationの参照を修復する。新正式開発先を旧worktreeの修復先に指定しない。旧previewのmain／0b96a96とAGENTS/STATUS差分、退避worktreeのdevelop/local／a935fffと文書差分を照合。既存51件の消失worktree登録は削除・pruneしない。
- 残作業4：新正式開発先のgit-dir／common-dirが自身の.gitであり、alternates・外部オブジェクト依存・元previewとのhardlink共有なし、origin URL不変を確認。既存手順localhost:3000・webpackで最小起動／未認証login画面だけ確認し、サーバーを通常終了する。DB操作・ログイン送信は行わない。
- 残作業5：AGENTS／STATUS／READMEの現在要約と元preview保守ツールへの参照、総合目次の入口を最小限更新し、リンク・git diff --check・予定外差分と秘密値混入を確認して報告。STATUSでは現在HEAD a935fffと配信アプリ基準1685bebを区別する。
- 異常時：切替途中の原本・退避・一時cloneを削除せず停止。必要なら旧正式開発先を元パスへ戻し、元previewとのworktree参照をrepairする。文書差分も失わない。生成物・旧Git・退避コピーの削除、commit・push・デプロイ、DB・Docker・クラウド操作は禁止のまま。正式運用開始は未決定。


### 2026-12-04 再開後：正式開発先の独立化・最小起動確認

- 正式開発先の使用中プロセス不在を確認して既存の準備済みcloneへ切替。Git保全・復元・依存全件照合は既存証跡を再利用。HEAD a935fff／develop/local、既存文書差分、環境内容・0600、origin URL不変。自身の.git／common-dir、alternatesなし、元previewとオブジェクトのhardlink共有なしを確認。旧integrationはbefore-independence-20261204へ保持し、元previewからworktree repair成功。
- `npm run dev -- --hostname localhost --port 3000 --webpack` でNext16.3.5 Ready、.env.local読込。GET /loginは200・formあり。通常サンドボックスからのlocalhost接続は拒否されたため許可されたローカル接続で確認し、サーバーをCtrl-Cで通常終了（終了コード0）。認証送信・業務DB操作なし。
- 警告：上位 `/Users/takashima/package-lock.json` は現在のGitリポジトリ外のためNext.jsが無視。起動・画面取得は成功し、設定や上位ファイルは変更していない。
- 残る元preview使用中プロセスはChatGPT.app配下のcua_node/bin/node_repl 2件（確認時PID15293・15294、親15242）。ツールの通常リセットを試したがcwdは元previewのままで、強制終了はしない。元preview移動は未実施。再開時は正式開発先の切替を繰り返さず、元previewを保持するツールホストが解放されたことをパスから確認して残作業3・5のみ進める。プロセスPIDの固定値に依存しない。
- READMEの現行元preview手順リンクは有効。正式側はAGENTS／README／STATUSの3差分、退避側は中断時の同3差分をそれぞれ保持。元previewはmain／0b96a96と既存AGENTS／STATUS差分不変。文書リンク・git diff --check成功。削除・commit・push・デプロイ・DB／Docker／クラウド変更なし。正式運用開始は未決定。


### 2026-12-04 元preview移動再開の確認：使用中プロセス残存により停止

- AGENTS・現在要約・再開手順を読み、正式開発先develop/local／a935fff、既存差分AGENTS／README／STATUSを確認。シェル起点は/private/tmp。
- lsofによる今回の実測でも元previewをcwdとして保持するnode_repl 2件（PID15293・15294）が残存。ユーザー指定の停止条件に従い、移動・worktree修復・移動後参照更新へ進まず停止。プロセスの終了・リセットは実施していない。
- 今回の変更は本STATUSへの結果追記のみ。完了済みの独立化・保全／復元・環境移設・最小起動は再実行なし。次回も元previewのプロセス不在確認から再開し、残る移動・参照修復／更新だけを行う。削除・commit・push・デプロイ・DB／Docker／クラウド変更なし。正式運用開始は未決定。


### 2026-12-04 元preview現位置保全の確定・承認済み生成物整理

- 元preview移動を後日の任意作業に変更し、追加のプロセス調査・終了操作を行わない方針をAGENTS・README・冒頭へ反映。過去の保留・再開記録は残す。3文書を指定メッセージで1ローカルコミットにまとめる。総合目次の正式開発先・過去資料・12月4日更新版への既存経路は維持し、新しい管理ファイルは作らない。
- 削除前に今回の候補だけについてパス実体・使用中ファイルなし・Git追跡なし・対象外へ出るリンクなしを確認。node_modules内の.bin等は候補内へのリンクだけ。依存の.package-lock.jsonやNext生成物の識別を確認し、プロジェクトの固有資料は対象に含めない。元previewを対象としたプロセス調査は実施なし。
- 削除した正確なパス（すべて `~/Documents/` からの相対パス）：

- `GitHub/shinseikai-hub-preview-integration/.next`
- `GitHub/shinseikai-hub-preview-integration/tsconfig.tsbuildinfo`
- `shinseikai-codex-recovery/shinseikai-hub/.next`
- `shinseikai-codex-recovery/build-validation-20261111/node_modules`
- `shinseikai-codex-recovery/build-validation-20261111/.next`
- `shinseikai-codex-recovery/build-validation-20261111-final/node_modules`
- `shinseikai-codex-recovery/build-validation-20261111-final/.next`
- `shinseikai-codex-recovery/build-validation-20261111-retry/node_modules`
- `shinseikai-codex-recovery/build-validation-20261111-retry/.next`
- `shinseikai-codex-recovery/build-validation-root-fixed-20261111/node_modules`
- `shinseikai-codex-recovery/build-validation-root-fixed-20261111/.next`
- `shinseikai-codex-recovery/build-validation-webpack-20261111/node_modules`
- `shinseikai-codex-recovery/build-validation-webpack-20261111/.next`
- `shinseikai-codex-recovery/validation-webpack-script-20261111/node_modules`
- `shinseikai-codex-recovery/quality-check-20261110/project/node_modules`
- `shinseikai-codex-recovery/validation-safe-20261110/project/node_modules`
- `shinseikai-codex-recovery/validation-stage1-20261110/project/node_modules`

- 17件すべて不存在を確認。削除前合計5,165,328KiB／約4.93GiB（du集計）。不適合による保留0件。保護対象6444非生成ファイルのハッシュは全件不変。正式側package.json／package-lock／環境ファイルも不変。既存フォルダと資料本体は保持し、全品質・起動・Git／DB復元・クラウド確認は再実行なし。
- 現在の保全構成：GitHub配下に独立した正式開発先と元preview、recovery配下に旧本番／recovered／reset-simple／旧integration退避／過去復旧資料と既存スナップショット、AI-WorkspaceとDBバックアップは元の場所。旧Git領域・退避コピーは削除しない。正式運用開始は未決定。
