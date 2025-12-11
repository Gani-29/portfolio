export default function Services() {
  const services = [
    { title: "Creative Design", desc: "Beautiful and engaging UI experiences." },
    { title: "Clean Code", desc: "Readable, maintainable, and scalable codebase." },
    { title: "Fast Support", desc: "Quick and reliable assistance." },
    { title: "Deployment", desc: "Managed deployment processes for smooth and reliable application releases." },
    { title: "Site Management", desc: "Performed regular site maintenance to ensure optimal performance and uptime." },
  ];

  return (
    <section id="services" className="px-16 py-20">
      <h1 className="text-4xl font-bold mb-10">Our Services</h1>

      <div className="grid grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={i} className="bg-[#181818] p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-bold mb-2 text-red-500">{s.title}</h2>
            <p className="text-gray-300">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
