"use client";
import { useQuery } from "@tanstack/react-query";
type favoritestarprops = {
    id:string,
    starName:string,
    imageUrl:string,
}
export function FavoritestarList(){
    const {data,isLoading} = useQuery<favoritestarprops[]>({
        queryKey:["favorites"],
        queryFn: async() => {
            const res = await fetch("/api/favorites");
            return res.json();
        }
    });
    if(!data)return null;
    return(
        <div>
            <h2 className="text-lg font-bold mt-6 mb-2">お気に入りの星</h2>
            {isLoading && <p className="text-sm text-green-500">読み込み中・・・</p>}
            {data.map((d) => (
                <div key={d.id}>
                    {d.imageUrl && (<img src={d.imageUrl} alt={d.starName}/>)}
                    <p className="border rounded p-2">{d.starName}</p>
                </div>
            ))}

        </div>
    )
}