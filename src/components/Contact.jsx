export default function Contact() {
  return (
    <section id="contact" className="px-16 py-32 text-center">

      <h1 className="text-4xl font-bold">We would love to hear from you!!</h1>

      <form className="max-w-xl mx-auto mt-10 grid gap-5">

        <input className="p-3 rounded bg-white text-black" placeholder="Your Name" />
        <input className="p-3 rounded bg-white text-black" placeholder="E-Mail" />
        <textarea rows="5" className="p-3 rounded bg-white text-black" placeholder="Message"></textarea>

        <button className="bg-red-600 py-3 rounded-md text-lg font-semibold hover:bg-red-700 transition">
          Submit
        </button>
      </form>
    </section>
  );
}
