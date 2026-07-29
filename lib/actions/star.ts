"use server";
export async function getStarInfo(starName:string){
    const response = await fetch(`https://api.api-ninjas.com/v1/stars?name=${encodeURIComponent(starName)}`,{
        headers:{
            "X-Api-Key":process.env.NINJAS_API_KEY!,
        }
    });
    if(!response.ok){
        throw new Error(`API error: ${response.status}`)
    }
    const result = await response.json();
    return result[0];
}