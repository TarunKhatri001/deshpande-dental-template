import ReactMarkdown from "react-markdown";
import websiteData from "../../data/websiteData.json";

export default function AboutClinic() {
  return (
    <>
      <div className="flex flex-col h-full  justify-start">
        <div className="p-8 md:p-16 pt-0">
          <h1 className="mt-4 text-4xl lg:text-5xl text-center font-extrabold leading-tight">
            <span>Deshpande Dental Care & </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#065F46] via-[#11CAB7] to-[#0e7ce9]">
              Implant Centre
            </span>
          </h1>

          <div className="mt-5 text-slate-700 text-lg leading-relaxed">
            <ReactMarkdown>{websiteData.clinicInfo.content}</ReactMarkdown>
          </div>
        </div>
      </div>
    </>
  );
}
