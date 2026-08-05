"use server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { updateSchema } from "@/lib/validations";
export async function updateProfile(name:string,image:string){
   const session = await auth();
   if(!session?.user?.id){
    return {success:false,error:"ログインが必要です"}
   } 
   const parsed = updateSchema.safeParse({name:name,image:image});
   if(!parsed.success){
    return {success:false,error:parsed.error.issues[0].message}
   }
   try{
     await prisma.user.update({
        where:{id:session.user.id},
        data:{
            name:name,
            image:image
        }
     })
     return {success:true}
   }catch(error){
    return {error:"プロフィールの編集に失敗しました"}
   }
}