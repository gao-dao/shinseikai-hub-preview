This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## 通常開発先と過去成果

通常開発は、この `shinseikai-hub-preview-integration` の独立Gitリポジトリで行う。現在状態と履歴の入口は [STATUS.md](STATUS.md)、作業ルールは [AGENTS.md](AGENTS.md)。
元previewは `../shinseikai-hub-preview` の現位置に保全し、移動は後日の任意作業とする。移動のための追加プロセス調査は行わない。旧本番・recovered・reset-simpleは `../../shinseikai-codex-recovery` に集約済み。元previewの保守ツールは下記の既存手順から参照する。

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## バックアップと復元の運用

現在の開発状態と確定した運用方針の正本は [STATUS.md](STATUS.md)。正式運用開始日は未決定で、別途決定する。

- バックアップは原則週1回と重要操作前に手動で取得し、90日保持する。管理・復元・問い合わせ担当はユーザー本人。保持期限を管理し、期限到来時に本人が対象と保存先を確認して廃棄する。今回、既存バックアップの削除・移動は行わない。
- 取得は成果保全用の元worktreeにある[既存バックアップ手順](../shinseikai-hub-preview/README.md#検証用supabaseのdbバックアップ)を使用する。スクリプトも元worktreeに保全されており、統合先へ複製しない。対象確認・アクセス制限・暗号化保管・SHA照合を継続する。頻度の決定は接続や実行の承認を兼ねない。
- 通常取得は既存のオンライン取得条件（定義変更停止）、重要操作前は必要に応じて全書込み停止等の既存整合性条件を満たす。フラグだけで書込み停止したとみなさない。取得成功は同一時点整合性や復元成功の保証ではない。
- 復元・初期化時は[既存runbook](../../shinseikai-codex-recovery/shinseikai-hub-reset-simple/docs/business-data-reset-runbook.md)と[検証手順](../../shinseikai-codex-recovery/shinseikai-hub-reset-simple/docs/verification-protocol.md)の対象照合・停止条件・別途承認を維持する。過去の復元成功は記録を再利用し、今回再実行しない。将来の別バックアップの復元可能性まで保証するものではない。
- 旧バックアップを復元すると除去済みの余剰ACLが戻る可能性がある。実ACL・必要権限を照合してから、[限定REVOKEの追跡SQL](supabase/migrations/20261201_revoke_unused_table_privileges.sql)との整合を別途承認の下で判断する。Auth・ロール参照SQLの一括適用や、適用済み環境への自動再適用は行わない。
- 利用者への案内は講習会の案内に合わせて行う。開始日の決定と案内の実施は未完了。自動バックアップ・自動廃棄の仕組みは追加しない。
