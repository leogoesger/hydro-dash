import moment from "moment";
import { NoaaPrediction } from "./components/flowCard/noaaCard";
import { UsgsResponse } from "./components/flowCard/usgsCard";

export interface RiverInfo {
  number: string;
  name: string;
  region: string;
  description: string;
  min: number;
  max: number;
  awLink: string;
  weatherUrl?: string;
  type: string;
  displayGauge?: boolean;
  hideInSettings?: boolean;
  gaugeSource?: string;
  useGaugeHeight?: boolean;
}

export const regions = ["N. Sierra", "Central Sierra", "NorCal", "Idaho", "Oregon", "East Coast"];

// Readme:
// The way to get weather url is through `https://api.weather.gov/points/39.851,-120.902`, and it will return forecast url in the properties.forecast field.
export const defaultGauges: RiverInfo[] = [
  {
    number: "MER",
    type: "aw",
    name: "M. Feather",
    description: "Length: 33 miles.",
    min: 700,
    max: 3000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/193/main",
    region: "N. Sierra",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/STO/72,121/forecast",
    gaugeSource: "CDEC"
  },
  {
    number: "NFEC1",
    type: "noaa",
    name: "N. Feather - Rock Creek",
    description: "Length: 3.8 miles.",
    min: 400,
    max: 2000,
    region: "N. Sierra",
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/196/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/STO/59,128/forecast"
  },
  {
    number: "NFEC1",
    type: "noaa",
    name: "N. Feather - Tobin",
    hideInSettings: true,
    description: "Length: 1.3 miles.",
    min: 400,
    region: "N. Sierra",
    max: 2000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/196/main",
    displayGauge: false,
    weatherUrl: "https://api.weather.gov/gridpoints/STO/59,128/forecast"
  },
  {
    number: "NFEC1",
    type: "noaa",
    name: "N. Feather - Lobin",
    hideInSettings: true,
    region: "N. Sierra",
    description: "Length: 2.7 miles.",
    min: 400,
    max: 2000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/196/main",
    displayGauge: false,
    weatherUrl: "https://api.weather.gov/gridpoints/STO/59,128/forecast"
  },
  {
    number: "F56",
    name: "N. Feather - Cresta",
    region: "N. Sierra",
    description: "Length: 3 miles.",
    min: 400,
    max: 3000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/197/main",
    type: "aw",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/EKA/96,99/forecast",
    gaugeSource: "CDEC"
  },
  {
    number: "TRRN2",
    type: "noaa",
    name: "Truckee - Reno",
    region: "N. Sierra",
    description: "",
    min: 300,
    max: 6000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/322/main",
    weatherUrl: "https://api.weather.gov/gridpoints/REV/38,106/forecast",
    displayGauge: true,
  },
  {
    number: "FARC1",
    type: "noaa",
    name: "Truckee - Farad",
    region: "N. Sierra",
    description: "",
    min: 300,
    max: 6000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/322/main",
    weatherUrl: "https://api.weather.gov/gridpoints/REV/38,106/forecast",
    displayGauge: true,
  },
  {
    number: "NFDC1",
    type: "noaa",
    name: "N. American - Chamby",
    description: "Length: 4.8 miles.",
    region: "N. Sierra",
    min: 300,
    max: 10000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/139/main",
    weatherUrl: "https://api.weather.gov/gridpoints/STO/65,85/forecast",
    displayGauge: true,
  },
  {
    number: "10",
    type: "eid",
    name: "S. American - Kyburz",
    region: "N. Sierra",
    description: "Length: 7.5 miles.",
    min: 800,
    max: 2000,
    awLink:
      "http://www.awetstate.com/SAmericanK.html",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/STO/72,121/forecast"
  },
  {
    number: "cbac1",
    type: "noaa",
    region: "N. Sierra",
    name: "S. American - Chili Bar",
    description: "",
    min: 800,
    max: 20000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/148/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/STO/60,73/forecast",
  },
  {
    number: "SUMMIT", // Can be any identifier
    type: "summit",
    name: "S. Yuba - Summit",
    description: "SUAC1 - FOCC1",
    min: 600,
    max: 1500,
    awLink: "http://www.awetstate.com/SYubaS.html",
    region: "N. Sierra",
    displayGauge: true,
  },
  {
    number: "JNSC1",
    type: "noaa",
    region: "N. Sierra",
    name: "S. Yuba - E to P",
    description: "",
    min: 400,
    max: 3000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/3232/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/STO/64,98/forecast",
  },
  {
    number: "GYRC1",
    type: "noaa",
    region: "N. Sierra",
    name: "N. Yuba - Goodyears",
    description: "",
    min: 800,
    max: 5000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/340/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/STO/75,107/forecast",
  },
  {
    number: "10296000",
    type: "noaa",
    region: "N. Sierra",
    name: "W. Walker - 395",
    description: "",
    min: 700,
    max: 1600,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/330/main",
    weatherUrl: "https://api.weather.gov/gridpoints/REV/48,59/forecast",
    displayGauge: true,
  },
  {
    number: "11266500",
    name: "Merced - Briceburg",
    region: "Central Sierra",
    description: "Length: 14 miles.",
    min: 800,
    max: 8000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/246/main",
    type: "noaa",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/EKA/96,99/forecast"
  },
  {
    // Tuolumne below Early Intake + Cherry Creek below Holm PH, the same sum
    // AW's calculated gauge 35795422 used before it stopped reporting.
    number: "11276900,11278400",
    name: "Tuolumne - Cherry Creek",
    region: "Central Sierra",
    description: "Length: 7.7 miles.",
    min: 600,
    max: 2000,
    awLink:
      "http://www.awetstate.com/TuolumneCC.html",
    type: "usgs",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/EKA/96,99/forecast",
  },
  {
    number: "MBT",
    name: "N. Moke - Tiger",
    region: "Central Sierra",
    description: "Length: 3 miles.",
    min: 400,
    max: 3000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/255/main",
    type: "aw",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/EKA/96,99/forecast",
    gaugeSource: "CDEC"
  },
  {
    number: "M11",
    name: "N. Moke - Devil's",
    region: "Central Sierra",
    description: "Length: 14 miles.",
    min: 500,
    max: 2200,
    awLink:
      "http://www.awetstate.com/NMokDN.html",
    type: "aw",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/EKA/96,99/forecast",
    gaugeSource: "CDEC"
  },
  {
    number: "SEIC1",
    type: "noaa",
    region: "NorCal",
    name: "Klamath - Happy Camp",
    description: "",
    min: 700,
    max: 8000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/234/main",
    weatherUrl: "https://api.weather.gov/gridpoints/MFR/83,52/forecast",
    displayGauge: true,
  },
  {
    number: "FTSC1",
    type: "noaa",
    region: "NorCal",
    name: "Eel - Fort Seward",
    description: "",
    min: 500,
    max: 10000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/183/main",
    weatherUrl: "https://api.weather.gov/gridpoints/EKA/74,78/forecast",
    displayGauge: true,
  },
  {
    number: "P1U",
    type: "aw",
    name: "Pit 1",
    region: "NorCal",
    description: "",
    min: 600,
    max: 3000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/6799/main",
    displayGauge: true,
    gaugeSource: "CDEC",
    weatherUrl: "https://api.weather.gov/gridpoints/STO/45,174/forecast"
  },
  {
    number: "SBRC1",
    type: "noaa",
    region: "NorCal",
    name: "Salmon - Butler",
    description: "Length: 4 miles.",
    min: 1200,
    max: 4500,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/11391/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/MFR/79,32/forecast"
  },
  {
    number: "SBRC1",
    type: "noaa",
    region: "NorCal",
    name: "Salmon - Nordheimer",
    description: "Length: 6.5 miles.",
    min: 1200,
    max: 4500,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/279/main",
    displayGauge: false,
    weatherUrl: "https://api.weather.gov/gridpoints/MFR/79,32/forecast",
  },
  {
    number: "11530000",
    name: "Trinity - Pigeon Point",
    region: "NorCal",
    description: "Length: 5.5 miles.",
    min: 500,
    max: 40000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/316/main",
    type: "usgs",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/EKA/96,99/forecast"
  },
  {
    number: "loci1",
    type: "noaa",
    region: "Idaho",
    name: "Lochsa - Fish Creek",
    description: "Length: 12 miles.",
    min: 1200,
    max: 25000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/570/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/MSO/56,110/forecast",
  },
  {
    number: "13247500",
    type: "noaa",
    region: "Idaho",
    name: "Payette - Upper Main",
    description: "Length: 7 miles.",
    min: 800,
    max: 12000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/4360/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/BOI/139,104/forecast",
  },
  {
    number: "13247500",
    type: "noaa",
    region: "Idaho",
    name: "S. Payette - Staircase",
    description:
      "<b>Gauge is for Upper Main Payette, not Staircase. Estimation can by done by subtracting the NF Payette at Banks from the Main Fork at Horseshoe Bend.</b> <br>Length: 5 miles.",
    min: 800,
    max: 12000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/4360/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/BOI/139,104/forecast",
  },
  {
    number: "13246000",
    type: "noaa",
    region: "Idaho",
    name: "N. Payette",
    description: "Length: 16 miles.",
    min: 400,
    max: 3000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/592/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/BOI/139,104/forecast",
  },
  {
    number: "14123500",
    type: "noaa",
    region: "Oregon",
    name: "White Salmon",
    description: "Length: 4.5 miles.",
    min: 450,
    max: 2500,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/592/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/PDT/46,124/forecast"
  },
  {
    number: "03075500",
    type: "noaa",
    region: "East Coast",
    name: "Top Yough",
    description: "Length: 2.8 miles.",
    min: 200,
    max: 1000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/754/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/PDT/46,124/forecast",
  },
  {
    number: "03070500",
    type: "noaa",
    region: "East Coast",
    name: "Lower Big Sandy",
    description: "Length: 5.1 miles.",
    min: 5,
    max: 8,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/2331/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/PDT/46,124/forecast",
    useGaugeHeight: true,
  },
  {
    number: "03070260",
    type: "noaa",
    region: "East Coast",
    name: "Cheat",
    description: "Length: 11 miles.",
    min: 1000,
    max: 7000,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/2347/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/PDT/46,124/forecast"
  },
  {
    number: "01646500",
    type: "noaa",
    region: "East Coast",
    name: "Great Falls",
    description: "Length: 10 miles.",
    min: 2.8,
    max: 5,
    awLink:
      "https://www.americanwhitewater.org/content/River/view/river-detail/5564/main",
    displayGauge: true,
    weatherUrl: "https://api.weather.gov/gridpoints/PDT/46,124/forecast",
    useGaugeHeight: true,
  }
];

export const fetchLatestReading = async (gauge: RiverInfo) => {
  const now = moment();
  if (gauge.type === "usgs") {
    const response = await fetch(
      `https://waterservices.usgs.gov/nwis/iv/?format=json&sites=${gauge.number}&siteStatus=all&period=PT2H`
    );
    const data = await response.json() as UsgsResponse;
    const filtered = data.value.timeSeries
      .filter(({ variable }) => variable.unit.unitCode === "ft3/s")

    // Several comma-separated sites report the sum of their flows.
    const readings = filtered.map((series) => series.values[0]?.value[0]);
    if (readings.length === 0 || readings.some((d) => !d)) {
      return ":( unknown";
    }
    const hrsSince = moment.duration(now.diff(readings[0].dateTime)).asHours();
    if (hrsSince > 6) {
      return ":( stale data";
    }
    return readings.reduce((total, d) => total + parseFloat(d.value), 0) + " cfs";
  }
  const response = await fetch(`https://api.water.noaa.gov/nwps/v1/gauges/${gauge.number}/stageflow`)
  const data = await response.json() as NoaaPrediction;
  if (!data.observed || !data.observed.data || data.observed.data.length === 0) {
    return ":( unknown";
  }
  const d = data.observed?.data[data.observed.data.length - 1]
  const hrsSince = moment.duration(now.diff(d.validTime)).asHours();
  if (hrsSince > 6) {
    return ":( stale data";
  }

  return (d?.secondary * 1000).toString() + " cfs";
}