import websiteData from "@/data/websiteData.json";
import AboutDrRucha from "./AboutDrRucha";
import AboutDrVarun from "./AboutDrVarun";

export default function AboutDoctors() {
  const drVarunData = websiteData.doctors.find((d) => d.id === "dr-varun");
  const drRuchaData = websiteData.doctors.find((d) => d.id === "dr-rucha");

  return (
    <div id="about-doctors" className="py-16">
      <div id="dr-varun">
        <AboutDrVarun data={drVarunData} />
      </div>

      <div id="dr-rucha">
        <AboutDrRucha data={drRuchaData} />
      </div>
    </div>
  );
}
