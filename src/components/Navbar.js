export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md fixed w-full z-10">
      <h1 className="text-xl font-bold text-purple-600">Kusuma</h1>
      <ul className="flex gap-6 text-gray-700 font-medium">
        {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className="hover:text-purple-500">{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}