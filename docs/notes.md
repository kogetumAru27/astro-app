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
## Parallaxスクロール(視差効果)- Motion(旧Framer Motion)

スクロールに応じて、要素を上下に動かす、視差効果。

\`\`\`typescript
"use client";
import { useScroll, useTransform, motion, useReducedMotion } from "motion/react";
import { useRef } from "react";

export function ParallaxStarCard({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : index % 2 === 0 ? [40, -40] : [15, -15]
  );

  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
}
\`\`\`

- useScroll: スクロールの進み具合(0〜1)を追跡
- useTransform: その進み具合を、実際の移動量(px)に変換
- indexで偶数/奇数を分けると、列ごとに違う速度で動く視差効果になる

## 天体アプリ:お気に入り機能、全体の設計図

### データの元
lib/data/stars.ts
  - englishName(検索・DB保存用)
  - jpName(表示用)
  - imageUrl

### 1. 一覧表示の流れ
app/star/page.tsx (司令塔、データ取得・加工)
  → API Ninjas + astronomy-engine で位置計算
  → StarInfo に、1件ずつ、渡す

components/starinfo.tsx (1件の見た目、テンプレート)
  → 表示 + FavoriteStar を、内部に埋め込む

components/favoritestar.tsx (お気に入りボタン、useMutation)
  → 押すと、DBに保存 + "favoritesは古くなった"と、React Queryに知らせる

### 2. マイページの流れ
app/api/favorites/route.ts (窓口、GET)
  → DBから取得 + stars.ts と照合して、詳細を付け足す

components/FavoriteList.tsx (一覧の見た目、useQuery)
  → route.ts に問い合わせる
  → invalidateQueries の知らせを受けると、自動で再取得する

app/mypage/page.tsx (司令塔)
  → ログイン確認 + FavoriteList、ProfileCard を呼び出す

### 教訓
- 「名前」が、複数の場所で、似た意味で使われると、混乱しやすい
  (例: name, jpName, starName, englishName)
- コードを書く前に、まず「誰が、何を、どこから受け取り、どこに渡すか」の表を作る
- コンポーネントを分ける理由 = 「繰り返し使う、見た目」をテンプレート化するため