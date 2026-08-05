import { FavoriteStar } from "./favoritestar";
type Starprops = {
    name:string,
    azimuth: number,
    altitude: number,
    imageUrl:string
    englishname:string
}
export function StarInfo({name,azimuth,altitude,imageUrl,englishname}:Starprops){
  return (
<div className="bg-[#f5efe0] text-[#1a1a1a] rounded-2xl overflow-hidden transition-transform hover:scale-[1.02]">
      {imageUrl && (
        <div className="relative aspect-video overflow-hidden">
          <img src={imageUrl} alt={englishname} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="p-5">
        <h2 className="font-serif text-xl mb-3">{name}</h2>

        <div className="flex gap-4 text-sm text-secondary mb-4">
          <span>方位角 {azimuth.toFixed(1)}°</span>
          <span>高度 {altitude.toFixed(1)}°</span>
        </div>
        <FavoriteStar starName={englishname} />
      </div>
    </div>
  );
}