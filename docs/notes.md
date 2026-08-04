# 学習メモ

## NextAuth v5 - JWT戦略でのcallbacks

Credentialsプロバイダーを使うときは、session strategyをjwtにする必要がある。
(database戦略だと、セッションがうまく機能しないため)

\`\`\`typescript
callbacks: {
  async jwt({ token, user }) {
    if (user) {
      token.id = user.id;
    }
    return token;
  },
  async session({ session, token }) {
    if (session.user) {
      session.user.id = token.id as string;
    }
    return session;
  },
},
\`\`\`
## Zodの基本パターン

```typescript
const parsed = スキーマ名.safeParse(データ);
if (!parsed.success) {
  return { success: false, error: parsed.error.issues[0].message };
}
```