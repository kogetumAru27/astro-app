import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { FavoritestarList } from "@/components/FavoriteList";
import ProfileEdit from "@/components/ProfileEditForm";
import { Avator } from "@/components/Avatar";
export default async function MyPage() {
  const session = await auth();
  console.log(session);
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">マイページ</h1>
      <p>{session.user.name}</p>
      <Avator name={session.user.name ?? ""} image={session.user.image ?? null} />
      <ProfileEdit
      currentName={session.user.name ?? ""}
      currentImage={session.user.image ?? ""}
      />
      <div className="grid grid-cols-3 gap-4">
       <FavoritestarList />
      </div>
    </div>
  );
}