import * as Astronomy from "astronomy-engine";
export function parseDec(decString:string):number{
    const match = decString.match(/([+-]?\d+)°\s*(\d+)′\s*([\d.]+)″/);//ここはプライムとダブルプライム
    if(!match){
        throw new Error(`Decの形式が正しくありません: ${decString}`);
    }
    const [, degrees, minutes, seconds] = match;
    const sign= Number(degrees) < 0?-1:1;
    return Number(degrees) + sign * (Number(minutes) / 60 + Number(seconds) / 3600);
}
export function parseRa(raString:string):number{

    const match = raString.match(/(\d+)h\s*(\d+)m\s*([\d.]+)s/);//赤経（RA）: 6h 45m 09sこれを持ってこれる.
    if (!match) {
      throw new Error(`RAの形式が正しくありません: ${raString}`);
    }
    const [, hours, minutes, seconds] = match;
    return Number(hours) + Number(minutes) / 60 + Number(seconds) / 3600;
}
export function getHorizon(ra:number,dec:number,distanceLightYears: number){
    //自分が定義した星の情報が必要になる、それは調べて
    Astronomy.DefineStar(Astronomy.Body.Star1,ra,dec,distanceLightYears)
    //観測地(例),時刻
    const observer =  new Astronomy.Observer(35.6762, 139.6503, 0)//東京
    const time = Astronomy.MakeTime(new Date());
    //星の現在位置
    const equator = Astronomy.Equator(Astronomy.Body.Star1,time,observer,true,true)
     return Astronomy.Horizon(time,observer,equator.ra,equator.dec,"normal");
}