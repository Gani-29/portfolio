import aboutImg from "../assets/about.png";

export default function About() {
  return (
    <section id="about" className="px-16 py-28 flex justify-between items-start">

      <img src={aboutImg} className="w-[420px] rounded-xl" />

      <div className="max-w-2xl ml-12">
        <h3 className="text-red-500 font-semibold">About us</h3>
        <h1 className="text-4xl font-bold">Who We are</h1>

        <p className="text-gray-300 mt-4 leading-relaxed">
          We are passionate Full-Stack developers who loves creating beautiful and functional user interfaces.
        </p>

        {/* SKILLS */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">HTML</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">CSS</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">JavaScript</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">React</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">Next.js</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">Node.js</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">Express.js</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">MongoDB</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">SQL/MY SQL</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">REST APIs</span>
          <span className="bg-[#181818] px-4 py-2 rounded-md border border-gray-700">Git and Deployment</span>
        </div>

         <a
          href="https://github.com/Gani-29"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block bg-red-600 px-6 py-3 rounded-md font-semibold hover:bg-red-700 transition"
        >
          Visit our GitHub
        </a>
        
      </div>
    </section>
  );
}
