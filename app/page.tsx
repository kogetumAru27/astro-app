import { signIn, signOut, auth } from "@/lib/auth";
import { createTodayNotification } from "@/lib/actions/notification";
import { prisma } from "@/lib/prisma";
export default async function Home() {
  const session = await auth();
  await createTodayNotification();
  const notifications= await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div>
      {notifications.map((n) => (
        <p key={n.id}>{n.message}</p>
      ))}
      {session ? (
        <>
          <p>ログイン中: {session.user?.email}</p>
          <form action={async () => {
            "use server";
            await signOut();
          }}>
            <button type="submit">ログアウト</button>
          </form>
        </>
      ) : (
        <form action={async () => {
          "use server";
          await signIn("google");
        }}>
          <button type="submit">Googleでログイン</button>
        </form>
      )}
    </div>
  );
}