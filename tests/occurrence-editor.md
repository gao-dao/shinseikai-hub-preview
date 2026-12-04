# 開催回編集：現在の検証状態と過去の記録

## 現在の整理（2026-12-04）

- 対象は正式開発先 `develop/local`／アプリ基準1685bebと未コミットの追加DB試験。初期Phase 2仕様だけを現在の仕様・SQL適用状態として扱わない。参加案内を含む後続SQLの適用・主要RPC定義との一致は2026-12-01のクラウド確認記録に基づく。
- 参加案内RPCの追加検証は完了。保存・取得、旧形式互換、同一キー再実行、競合、失敗時ロールバックを検証済み。後続の限定REVOKE試験を含む隔離DB試験は36件成功・失敗0・skip0。下記の日付別記録に試験条件と対象を保持する。
- Node20とNode24のDB無効全自動テストは各1450件中1447成功・失敗0・skip3。3件のskipはDB試験の親であり、上記36件とは集計範囲が異なる。残り2件の隔離DB試験全体やPostgREST新旧getterの直接追加照合を実施済みとはしない。
- 限定REVOKEはクラウド適用・別読み取り専用接続による事後確認まで完了。[追加マイグレーション](../supabase/migrations/20261201_revoke_unused_table_privileges.sql)は適用済み2文の追跡用で、今回再適用しない。旧バックアップ復元後は旧ACLが戻り得るため、実ACL照合と別途承認した調整が必要。
- 今回は文書整理のみ。完了済み検証は再実行していない。運用方針と開始判断は[STATUSの現在状態](../STATUS.md)、手順への入口は[README](../README.md#バックアップと復元の運用)。**正式運用開始は未決定**。

## 以下は初期Phase 2の仕様・実施前条件と後続の日付別履歴

初期本文の「End times are never writable」「New class reception is disabled」「SQL (NOT applied to cloud)」や実施前チェックは当時の記録として残す。現在の仕様・適用済み状態・検証結果は後続記録と上記要約を優先する。履歴中の未実行・次の作業も記録当時の状態を示す。

# Phase 2: occurrence editor (preview local only)

## Screens
- `/admin/event-groups/new`: one class initially; common title/date/venue and class start time; add rows for multiple classes.
- `/admin/event-groups/[id]/edit`: all existing classes and raw edit-start snapshot. Existing rows cannot be removed. End times are never writable.
- Common date/venue inherit until a class explicitly overrides them. The occurrence start/end dates are the minimum/maximum class dates.
- New capacity is 10. Capacity/type/class reception are inside details. New class reception is disabled. Existing capacity/reception/end time are preserved. Group reception is never changed by saving.
- Confirm all classes, then save once. Definite rejection retains input. Unknown outcome locks editing and permits only manual same-key/body retry.
- Frozen save attempts are written to per-tab sessionStorage before transmission. Reload restores the attempt; metadata only, no passwords/tokens/applicants. Browser storage must be available. Closing the tab/clearing storage can lose the recovery key: check the admin list before creating again. No automatic retry.
- Existing unassigned schedules and the legacy schedule manager remain unchanged.

## SQL (NOT applied to cloud)
`supabase/migrations/20261024_add_atomic_occurrence_editor.sql` adds:
- `occurrence_private.save_requests`, RLS, no direct role access. UUID keys stay reserved indefinitely; no expiry-to-new-create conversion.
- authenticated/admin-only `admin_get_occurrence_editor(bigint)` and `admin_save_occurrence(uuid,jsonb)`, SECURITY DEFINER with empty search_path.
- Read-committed isolation is required (other isolation levels fail closed). Parent-first/all-class row locks, complete snapshot comparison, membership and capacity validation, transactional reservation and result. No registration RPC is altered.
- Apply only after review and isolated PostgreSQL tests. Existing occurrence metadata migration 20261022 must already exist. The pending deletion migration is NOT a prerequisite.
- Never apply the baseline or any SQL to production. This change does not deploy or apply SQL automatically. No rollback SQL is executed by tests outside the temporary container. Before undoing a deployed migration, stop editor use; drop only the two new functions, then separately decide retention/export of private request tombstones. Dropping them loses retry protection, so do not recreate the editor with old keys after deleting tombstones.

## Automated checks (no cloud connection)
`node --test tests/occurrence-editor.test.mjs tests/occurrence-editor-screen.test.mjs`

Isolated DB test, only after local Docker Desktop and the already-downloaded image are verified:
`SHINSEIKAI_OCCURRENCE_DB_TEST=1 node --test tests/occurrence-editor-db.test.mjs`

It uses `ghcr.io/supabase/postgres:17.11.0.004`, `--pull=never`, `--network none`, no host mounts/ports, TCP disabled, a private tmpfs DB and `--rm`/`t.after`. Only synthetic data in its own container. No existing containers or cloud databases are used. All DB tests are skipped in the default suite.

Before preview deployment: run the isolated DB test (including rollback, replay, concurrent edit and capacity), review the SQL, apply only the new migration to verified preview separately, then verify function owner/grants and perform a synthetic preview browser check. Commit/push/deploy/cloud migration are not part of this local implementation.

## Limits / remaining manual checks
- Up to 100 classes and 128 KiB request (including snapshot); fail closed rather than show/save partial data.
- Snapshot detects changed values, not an ABA change that returns to the identical values; no additional version column is introduced.
- Old admin schedule APIs remain available; changes there cause editor conflicts. A later legacy change can place a class outside the saved period; global cross-table date enforcement is not added in this phase.
- One request key belongs to one authenticated admin. A different admin cannot replay it. Concurrent same-key saves wait for the first transaction.
- Confirm real mobile date/time widgets, keyboard navigation, all-class confirmation, stopped reception, storage/reload recovery, and historic end-time retention on preview after approval.

## 2026-12-01 参加案内RPCの隔離DB検証

対象は `develop/local / 1685beb` に含まれる参加案内SQL。既存の開催回編集DB試験を拡張し、新しい基盤は追加しない。

- 既存順で20261027まで適用し、旧版RPC置換の既存ケースを先に実行。旧形式の保存要求を作成してから20261106参加案内SQLを一度適用し、残りの既存ケースと追加ケースを最終版RPCに対して実行する。
- 追加8サブテスト：RPC属性・旧getter・適用前要求の再確認、参加案内の保存取得／NULL／日本語改行／3000文字境界と不正型、旧形式の保全と新形式snapshot必須、新形式の同一キー並行保存・再確認・本文変更拒否、ロック待機後の新形式競合拒否、旧形式による並行参加案内の保持、後段クラス失敗時の参加案内／クラス／要求のrollbackと同一キー再実行、ログイン済み非管理者等の拒否。
- 実行：`SHINSEIKAI_OCCURRENCE_DB_TEST=1 node --test tests/occurrence-editor-db.test.mjs`。終了コード0、親1＋サブテスト34＝35件成功・失敗0・skip0、約23秒。既存26サブテストと追加8サブテストを確認。前回全体の1447件とは異なる集計範囲で、全回帰の再実行ではない。
- Docker Desktop／desktop-linux／ローカルUnix socketと既存イメージを事前確認。イメージID：`sha256:8fac45379c5953558656db67e8741800ecb5771b57225a1a00e7657780e1b3c8`。既存試験の `--pull=never --network none --read-only`、tmpfs／512MiB、ポート・ホストマウントなし、listen_addresses空、コンテナ内Unix socketを使用。合成ロール・合成データのみ、.envやクラウド接続先を読み込まない。
- 今回の専用コンテナ `shinseikai-occurrence-37b3d733-412` は実行中の存在を確認し、終了後はt.after＋--rmにより削除。終了後のinspectはnot found（後追いのため稼働中HostConfigは採取できず、隔離フラグは試験の実行引数で確認）。既存コンテナ・バックアップ・復元DB・監査DBへの操作なし。
- 今回の対象はPostgreSQL内のRPC・権限・競合・rollback。PostgRESTの引数名によるoverload選択、クラウドの現設定、ブラウザは対象外。申込冪等性・開催回状態管理の他2DB試験、全品質検証は再実行していない。

## 2026-12-01 余剰ACLの限定REVOKE隔離検証

- 既存の使い捨て開催回編集DB試験に限定ケース1件を追加。既存fixtureと新規隔離コンテナを共用するため、同ファイルの既存ケースも回帰実行した。クラウド・既存復元DB・監査DBには接続しない。
- ACLケースの前提として、同じ新規DBに既存20261019冪等性SQLと20261102 created_new SQLを適用。これは代表操作の準備であり、他2件の独立DB試験は実行していない。
- 実クラウドで取得済みの対象付与だけを再現：profiles／event_groups／schedules／videosはanon・authenticated・service_role、registrations／registration_itemsはservice_roleにTRUNCATE／REFERENCES／TRIGGER。合計42の実効権限を確認し、前回提示の明示6表・限定3権限REVOKEだけで0になることを確認。デフォルト権限変更なし。クラウド全ACLを複製した試験ではない。
- REVOKE前後で、対象以外のテーブル／シーケンスACL、関数定義・所有者・EXECUTE・設定、RLSフラグ／ポリシー、制約（FK含む）・トリガー定義／有効状態、スキーマ権限、デフォルトACLの完全一致を確認。
- 前後両方で公開の冪等申込（新規・同キー再確認）、管理者代理申込、取消、参加案内を含む開催回作成・編集、匿名の開催回／クラス読取、管理者profile読取、管理者の動画INSERT／UPDATE／DELETEが成功。すべて合成データ。
- 実行：`SHINSEIKAI_OCCURRENCE_DB_TEST=1 node --test tests/occurrence-editor-db.test.mjs`。終了コード0、35サブテスト＋親1＝36件成功・失敗0・skip0、約26秒。構文チェック・git diff --checkも成功。既存Docker Desktop／指定既存イメージ、network none／pull never／read-only／tmpfs、ポート・ホストマウントなしを維持。終了後の試験用コンテナ残存なし。
- クラウドREVOKEの承認・実行とは区別する。アプリ・追跡SQL・設定・依存の変更、クラウド操作、commit／push／配信なし。

## 2026-12-01 クラウド限定REVOKE：適用前記録

ユーザーが検証済みの限定REVOKEのみを明示承認。対象Project Refはofyxyiumpjsfmycchbki。既存Session poolerのプロジェクト指定ユーザー・5432・postgres DB、既存Supabase Root 2021 CA・verify-fullで照合。READ ONLY接続のcurrent_user／session_userはpostgres、対象42付与の集合・postgres直接付与／grant optionなし・6表RLS有効を確認。主要16関数本文は最新追跡SQLと一致。以下の記録時点ではREVOKE未実行。

### 変更前の必要DML（対象3ロール）

| public表 | anon | authenticated | service_role |
| --- | --- | --- | --- |
| profiles | なし | SELECT | SELECT |
| event_groups | SELECT | SELECT/INSERT/UPDATE/DELETE | なし |
| schedules | SELECT | SELECT/INSERT/UPDATE/DELETE | なし |
| videos | なし | SELECT/INSERT/UPDATE/DELETE | なし |
| registrations | なし | SELECT | なし |
| registration_items | なし | SELECT | なし |

EXECUTE変更前：anonはget_event_group_availabilityのみ、service_roleはsubmit_registration／submit_registration_idempotentのみ。authenticatedは残席取得・is_admin・管理者用登録／追加／取消／詳細更新／状態変更／保存／getter両シグネチャ。内部create_registration／add_registration_items／状態・定員トリガー関数は3ロールにEXECUTEなし。各管理RPCは内部でも管理者判定を行う。すべて今回維持する。

変更対象：profiles／event_groups／schedules／videosのanon・authenticated・service_role、registrations／registration_itemsのservice_roleのTRUNCATE／REFERENCES／TRIGGER、合計42。対象以外のACL・関数・RLS・制約・トリガー・デフォルト権限・スキーマ・列ACL・ロール属性／継承の事前不変情報SHA256：`8c28cd36ee068710069ed011476035ca56cd16381fd046a0bac31618d46a7440`。業務行・秘密情報は取得しない。カタログ全文はメモリ内比較のみ、記録へは権限表・識別子・ダイジェストだけを残す。

### クラウド適用結果（2026-12-01）

- 適用直前にREAD WRITEトランザクション内で対象42付与・関数本文16件・事前不変情報を再照合し、適用前記録と一致。READ COMMITTED、lock_timeout 5秒／statement_timeout 30秒、ON_ERROR_STOPを使用。
- 隔離検証と同じREVOKE2文だけを実行。profiles／event_groups／schedules／videosからanon・authenticatedのTRUNCATE／REFERENCES／TRIGGER、上記4表＋registrations／registration_itemsからservice_roleの同3権限を除去。CASCADE・REVOKE ALL・デフォルト権限変更なし。
- COMMIT前に対象42実効権限・直接付与の双方が0、不変情報SHA256が変更前と完全一致することを確認。対象外ACL（必要DML／EXECUTE含む）、関数全文・所有者・設定、RLS・ポリシー、FK／制約、トリガー、スキーマ・列ACL・ロール属性／継承・デフォルトACLは不変。COMMIT応答確認済み。
- 独立した新規READ ONLY接続でも余剰権限0、同じ不変情報SHA256 `8c28cd36ee068710069ed011476035ca56cd16381fd046a0bac31618d46a7440` を確認。業務RPC呼出し0、業務行の取得・追加・更新・削除なし。クライアント処理終了コード0。クラウドで代表操作は繰り返さず、隔離試験36成功を再利用。
- 既存バックアップ・復元DBは非変更。今回以前のバックアップを復元すると旧ACLが戻る可能性がある。将来の復元後は実ACLを照合し、承認済み権限方針を必要に応じ別途適用する。過去dumpを編集せず、今回の結果を過去バックアップへ遡及したと扱わない。
- 将来の再現性：既存の履歴SQLを書き換えず、6表作成後に実行する追加マイグレーションとして同じ2文と対象／理由を追跡する案を推奨。今回は追跡SQLを作成・変更していない。デフォルト権限は現状のままなので、将来作成する表へ自動的に本方針が適用される保証はない。

## 2026-12-01 Node24全自動テスト・限定REVOKEの履歴化

- 既存nvmで、サブシェル内の `nvm install 24 --skip-default-packages --no-progress` を実行。Node v24.23.0／同梱npm11.21.3を追加、配布物チェックサム一致。Node20.20.0のバイナリSHA・default alias 20・親シェルのnode v20.20.0は不変。新しいバージョン管理ツール・.nvmrc・既定変更は追加しない。
- 実行：`nvm exec 24 env SHINSEIKAI_IDEMPOTENCY_DB_TEST=0 SHINSEIKAI_LIFECYCLE_DB_TEST=0 SHINSEIKAI_OCCURRENCE_DB_TEST=0 node --test tests/*.test.mjs`。終了コード0、総数1450・成功1447・失敗0・skip3・cancelled0・todo0、約19秒。警告なし。
- 前回Node20の全自動テスト1447成功／skip3と一致。追加の参加案内8件・ACL1件はskip対象の開催回編集DB試験内にあるため、DB無効の集計は増えない。前回のDB有効36成功とは別の実行範囲。DBコンテナ作成・業務操作・クラウド接続なし。型・Lint・ビルド・Node20テストは再実行していない。
- `supabase/migrations/20261201_revoke_unused_table_privileges.sql` を追加。適用済みの限定REVOKE2文、同じtransaction／search_path／lock_timeout 5秒／statement_timeout 30秒を記録。既存隔離試験の実行文とも比較し、大小文字・空白を除いて一致。最初の補助的な厳密文字比較はカンマ空白差を不一致としたが、SQLに差異はなく、トークン相当の再照合で一致を確認（SQL修正なし）。既存SQLは書き換えず、デフォルト権限変更なし。
- この追加SQLは履歴保存であり、適用済みクラウドへの再適用はしていない。将来の環境／旧バックアップ復元後は6表の存在・実ACLを確認し、別途承認の上で必要な整合を行う。
- package.json／package-lock.jsonは開始時SHAと不変、依存更新なし。Node24でのビルドを新たに検証したわけではなく、既存Vercel配信成功記録と区別する。commit・push・デプロイなし。
