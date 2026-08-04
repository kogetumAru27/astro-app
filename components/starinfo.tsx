import { FavoriteStar } from "./favoritestar";
type Starprops = {
    name:string,
    azimuth: number,
    altitude: number,
    imageUrl:string
}
export function StarInfo({name,azimuth,altitude,imageUrl}:Starprops){
    return (
        <div className="p-6">
          <h1 className="text-xl font-bold mb-4">{name}の位置(東京・現在時刻)</h1>
          <p>方位角: {azimuth.toFixed(2)}°</p>
          <p>高度: {altitude.toFixed(2)}°</p>
          <h2 className="text-xl font-bold mb-3">星座の写真</h2>
          {imageUrl && (<img src={imageUrl} alt={name}/>)}
          <FavoriteStar starName={name}/>
        </div>
      );
}