import React, { useEffect, useState } from 'react'

const NavBar = () => {

const [menu, setMenu] = useState(true);
  const [isActive, setIsActive] = useState("");
  const [isScrolle, setIsScrolle] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolle(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handelOnMenuClick = (itemId) => {
    setIsActive(itemId);
    setMenu(true)

    const section = document.getElementById(itemId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

     const menuItems = [
    { id: "Services", label: "Services" },
    { id: "About", label: "About" },
    { id: "Contact", label: "Contact" },
  ];
  return (
    <header className={`flex justify-between items-center px-10 py-6 shadow-sm backdrop-blur-2xl sticky top-0 z-50 ${isScrolle
     ? " bg-opacity-50 backdrop-blur-md shadow-md"
     : "bg-transparent"}`}>
    <h1 className="text-3xl font-bold tracking-wide">Growth.</h1>
    <div>
        <ul className=" hidden md:flex flex-row justify-between gap-10.5 cursor-pointer ">
          {menuItems.map((item) => (
            <li
              onClick={() => handelOnMenuClick(item.id)}
              key={item.id}
              className={`${
                isActive === item.id
                  ? " text-red-500 transition-all font-semibold"
                  : ""
              }`}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    <button className="bg-blue-600 text-white px-5 py-2 rounded-full shadow hover:bg-blue-700 transition">Get Started</button>
  </header>
  )
}

export default NavBar
