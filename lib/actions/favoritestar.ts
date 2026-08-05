"use server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { favoriteStarSchema } from "@/lib/validations";
export async function addFavoriteStar(formDate:FormData){
    const session = await auth();
    if (!session?.user?.id) {
        return { success: false, error: "ログインが必要です" };
      }
    const starName = formDate.get("starName") as string;
    const parsed = favoriteStarSchema.safeParse({starName});
    if(!parsed.success){
        return {success:false,error:parsed.error.issues[0].message}
    }
    const existing = await prisma.favoritStar.findUnique({
      where:{
        starName_userId:{
            starName,
            userId:session.user.id
        }
      }
    });
    if (existing) {
        return { success: false, error: "すでにお気に入りに登録されています" };
      }
      try{
        await prisma.favoritStar.create({
            data:{starName,userId:session.user.id}
        });
        return {success:true}
      }catch(error){
        return {error:"お気に入り登録に失敗しました"}
      }
}