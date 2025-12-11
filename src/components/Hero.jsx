import heroImg from "../assets/hero.png";

export default function Hero() {
  const scrollToContact = () => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="pt-32 px-16 flex justify-between items-center min-h-screen">

      <div className="max-w-xl">
        <h3 className="text-red-500 text-xl font-semibold">Hello, We are</h3>
        <h1 className="text-6xl font-extrabold mt-2">ZENRIO AGENCY</h1>

        <p className="mt-4 text-gray-300 leading-relaxed">
        Passionate and dedicated web developers, delivering innovative digital solutions for the modern world.
        </p>

        <button
          onClick={scrollToContact}
          className="mt-6 bg-red-600 px-6 py-3 rounded-md font-semibold hover:bg-red-700 transition"
        >
          Contact us
        </button>
      </div>

      <img src={heroImg} className="w-[420px] rounded-xl shadow-xl" alt="Hero" />
    </section>
  );
}
