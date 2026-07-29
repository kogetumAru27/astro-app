export type StarData = {
    name: string;      // API検索用の英語名
    jpName: string;    // 日本語名
    season: "spring" | "summer" | "autumn" | "winter"
    imageUrl:string
  };
  
  export const starNames: StarData[] = [
    // 冬
    { name: "sirius", jpName: "シリウス", season: "winter" ,imageUrl:"https://assets.science.nasa.gov/content/dam/science/missions/hubble/releases/2005/12/STScI-01EVT7ZJ6D77V1MAV8F65NSFE7.tif/jcr:content/renditions/733x800.jpg"},
    { name: "canopus", jpName: "カノープス", season: "winter" ,imageUrl:""},
    { name: "rigel", jpName: "リゲル", season: "winter" ,imageUrl:""},
    { name: "betelgeuse", jpName: "ベテルギウス", season: "winter" ,imageUrl:"https://assets.science.nasa.gov/content/dam/science/missions/hubble/releases/1996/12/STScI-01EVTASFNAT35WSB0DW9XR49ZX.jpg/jcr:content/renditions/800x550.jpg"},
    { name: "capella", jpName: "カペラ", season: "winter" ,imageUrl:""},
    { name: "procyon", jpName: "プロキオン", season: "winter" ,imageUrl:""},
    { name: "aldebaran", jpName: "アルデバラン", season: "winter" ,imageUrl:""},
    { name: "pollux", jpName: "ポルックス", season: "winter" ,imageUrl:""},
    { name: "castor", jpName: "カストル", season: "winter" ,imageUrl:""},
    { name: "bellatrix", jpName: "ベラトリックス", season: "winter",imageUrl:"" },
  
    // 春
    { name: "arcturus", jpName: "アークトゥルス", season: "spring",imageUrl:"" },
    { name: "spica", jpName: "スピカ", season: "spring" ,imageUrl:""},
    { name: "regulus", jpName: "レグルス", season: "spring" ,imageUrl:""},
    { name: "denebola", jpName: "デネボラ", season: "spring" ,imageUrl:""},
    { name: "polaris", jpName: "ポラリス", season: "spring" ,imageUrl:""},
  
    // 夏
    { name: "vega", jpName: "ベガ", season: "summer",imageUrl:"https://assets.science.nasa.gov/content/dam/science/missions/hubble/releases/2024/11/STScI-01JBF24ASG9Y38CZJJYB6S63RK.tif/jcr:content/renditions/2000x1998.jpg" },
    { name: "altair", jpName: "アルタイル", season: "summer",imageUrl:"" },
    { name: "deneb", jpName: "デネブ", season: "summer" ,imageUrl:""},
    { name: "antares", jpName: "アンタレス", season: "summer",imageUrl:"" },
    { name: "shaula", jpName: "シャウラ", season: "summer",imageUrl:"" },
  
    // 秋
    { name: "fomalhaut", jpName: "フォーマルハウト", season: "autumn",imageUrl:"" },
    { name: "achernar", jpName: "アケルナル", season: "autumn",imageUrl:"" },
    { name: "hamal", jpName: "ハマル", season: "autumn",imageUrl:"" },
    { name: "mirach", jpName: "ミラク", season: "autumn",imageUrl:"" },
    { name: "alpheratz", jpName: "アルフェラッツ", season: "autumn" ,imageUrl:""},
  
    // その他有名な星(通年)
    { name: "alnilam", jpName: "アルニラム", season: "winter",imageUrl:"" },
    { name: "alnitak", jpName: "アルニタク", season: "winter",imageUrl:"" },
    { name: "mintaka", jpName: "ミンタカ", season: "winter",imageUrl:"" },
    { name: "acrux", jpName: "アクルックス", season: "autumn",imageUrl:"" },
    { name: "gacrux", jpName: "ガクルックス", season: "autumn",imageUrl:"" },
  ];