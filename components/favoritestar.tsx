"use client";
import { addFavoriteStar } from "@/lib/actions/favoritestar";
import { useQueryClient,useMutation } from "@tanstack/react-query";

type favoritestarprops = {
    starName:string
}
export function FavoriteStar({starName}:favoritestarprops){
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn:async(starName:string) => {
            const formData = new FormData();
            formData.append("starName",starName);
            return await addFavoriteStar(formData)
        },
        onSuccess:() =>{
            queryClient.invalidateQueries({ queryKey: ["favorites"] });
        }
    })
    return(
        <div>
            <button type="button" onClick={() => mutation.mutate(starName)} className="border rounded-2xl px-4 py-2 justify-center items-center cursor-pointer hover:bg-yellow-500 hover:text-black transition">⭐お気に入り登録</button>
        </div>
    )
}