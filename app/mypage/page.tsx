import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Profilecard } from "@/components/ProfileCard";
export default async function MyPage() {
  const session = await auth();
  console.log(session);
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <div className="p-6 flex flex-col justify-center items-center">
      <h1 className="text-xl font-bold mb-4">マイページ</h1>
      <Profilecard name={session.user.name ?? ""} image={session.user.image ?? null}/>
      <div className="grid grid-cols-3 gap-4">
      </div>
    </div>
  );
}