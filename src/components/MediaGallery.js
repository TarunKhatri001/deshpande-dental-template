export default function MediaGallery({ items }) {
  // If no items, return nothing
  if (!items || items.length === 0) return null;

  return (
    <div className="mt-12">
      <div className="flex justify-center mb-16 md:mb-20">
        <div className="relative z-10">
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
          <div className="relative bg-white rounded-full px-12 py-4 shadow-sm">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight text-center">
              Media{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Gallery
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* Grid showing ALL items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {items.map((item, index) => (
          <div
            key={index}
            className="group relative bg-slate-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200"
          >
            {item.type === "video" ? (
              <video
                controls
                className="w-full h-full object-cover"
                poster={item.thumbnail}
                preload="metadata" // Lazy load video data
              >
                <source src={item.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <img
                src={item.src}
                alt={`Gallery item ${index + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy" // Explicit lazy loading ("lady loading")
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
