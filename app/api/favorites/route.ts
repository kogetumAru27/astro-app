import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { starNames } from "@/lib/data/stars";
export async function GET(){
    const session = await auth();
    if(!session?.user?.id){
      return NextResponse.json({error:"ログインが必要です"}),{status:401}
    }
    const favoritestar = await prisma.favoritStar.findMany({
        where:{userId:session.user.id}
    });
    const favoritesWithDetails = favoritestar.map(fav => {
        const stardetail = starNames.find(s => s.name === fav.starName);
        return {...fav,jpName:stardetail?.jpName ?? fav.starName,imageUrl:stardetail?.imageUrl ?? null}
    })
    return NextResponse.json(favoritesWithDetails)
}