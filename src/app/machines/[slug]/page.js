import Image from "next/image";
import ReactMarkdown from "react-markdown";
import websiteData from "../../../data/websiteData.json";
import AdvancedMachinesSlider from "@/components/home/AdvancedMachinesSlider";

export async function generateStaticParams() {
  if (!websiteData.machines) return [];
  return websiteData.machines.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const machine = websiteData.machines.find((m) => m.slug === slug);
  if (!machine) return { title: "Machine Not Found" };
  return { title: machine.title, description: machine.excerpt };
}

export default async function MachineDetails({ params }) {
  const { slug } = await params;
  const machine = websiteData.machines.find((m) => m.slug === slug);

  if (!machine)
    return <div className="p-20 text-center">Machine Not Found</div>;

  return (
    <>
      <article className="max-w-5xl mx-auto py-12 px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-[#082F3E] mb-10">
          {machine.title}
        </h1>
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-xl mb-10 bg-slate-100">
          <Image
            src={machine.image}
            alt={machine.imageAlt || machine.title}
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>
        <div className="prose prose-lg max-w-none prose-slate mx-auto">
          <ReactMarkdown>{machine.content}</ReactMarkdown>
        </div>
      </article>
      <AdvancedMachinesSlider machines={websiteData.machines} />
    </>
  );
}
