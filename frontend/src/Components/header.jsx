import React from "react";

const Header = () => {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Mi Sitio</h1>

      <nav>
        <ul className="flex gap-6">
          <li><a href="/" className="hover:underline">Inicio</a></li>
          <li><a href="/about" className="hover:underline">Acerca</a></li>
          <li><a href="/contact" className="hover:underline">Contacto</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
