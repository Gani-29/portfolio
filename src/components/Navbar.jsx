import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center py-5 px-16 bg-black fixed top-0 z-50">

      <img 
        src={logo} 
        alt="Logo" 
        className="w-12 h-12 object-cover rounded-full border border-gray-700"
      />

      <ul className="flex gap-10 font-semibold">
        <li><a href="#home" className="hover:text-red-500">HOME</a></li>
        <li><a href="#about" className="hover:text-red-500">ABOUT US</a></li>
        <li><a href="#services" className="hover:text-red-500">SERVICES</a></li>
        <li><a href="#contact" className="hover:text-red-500">CONTACT</a></li>
      </ul>
    </nav>
  );
}

