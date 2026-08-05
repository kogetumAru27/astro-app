"use server"
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { sigInUpSchema } from "@/lib/validations";
export async function signUpAction(formData:FormData){
 const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
 }
   const parsed = sigInUpSchema.safeParse(raw);
   if(!parsed.success){
      return {success:false ,error:parsed.error.issues[0].message}
   }
   
   const {name,email,password} = parsed.data;
   const existingUser = await prisma.user.findUnique({ where: { email } });
   if (existingUser) {
     return { success: false, error: "このメールアドレスは既に登録されています" };
   }
   const hashedPassword = await bcrypt.hash(password,10);
   try{
   await prisma.user.create({
      data: { name, email, password: hashedPassword },
   });
   return {success:true}
}catch(error){
   return {error:"新規登録できませんでした。"}
}
}