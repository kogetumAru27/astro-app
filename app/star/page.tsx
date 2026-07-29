import { parseDec, getHorizon,parseRa } from "@/lib/astoronomy";
import { getStarInfo } from "@/lib/actions/star";
import { StarInfo } from "@/components/starinfo";
import { starNames } from "@/lib/data/stars";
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
        imageUrl:star.imageUrl
      };
    })
  );
  const validStars = starResults.filter(
    (star)/*ここは引数*/: star is NonNullable<typeof star> => star !== null
  );

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {validStars.map((star) => (
      <StarInfo
        key={star.jpName}
        name={star.jpName}
        azimuth={star.azimuth}
        altitude={star.altitude}
        imageUrl={star.imageUrl}
      />
      ))}
    </div>
  );
}