import { parseDec, getHorizon,parseRa } from "@/lib/astoronomy";
import { getStarInfo } from "@/lib/actions/star";
import { starNames } from "@/lib/data/stars";
import { StarTab } from "@/components/monthfilter";
export default async function StarPage() {
  const starResults = await Promise.all(
    starNames.map(async (star) => {
      const starData = await getStarInfo(star.name);
      if(!starData){
        return null
      }
      const ra = parseRa(starData.right_ascension);
      const dec = parseDec(starData.declination);
      const distanceLightYears = parseFloat(starData.distance_light_year);

      const horizon = getHorizon(ra, dec, distanceLightYears);

      return {
        jpName: star.jpName,
        azimuth: horizon.azimuth,
        altitude: horizon.altitude,
        imageUrl:star.imageUrl,
        englishname:star.name,
        months:star.months
      };
    })
  );
  const validStars = starResults.filter(
    (star)/*ここは引数*/: star is NonNullable<typeof star> => star !== null
  );

  return (
    <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto py-12 px-6">
        <StarTab stars={validStars}/>
    </div>
  );
}