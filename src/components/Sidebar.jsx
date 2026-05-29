import { Link, useLocation } from "react-router-dom";
import { AuthContext, useAuth } from "../context/AuthContext";
import {
  FaUsers,
  FaStar,
  FaRegNewspaper,
  FaMoneyCheck,
  FaFileAlt,
  FaTags,
  FaCog,
  FaHome,
  FaImage,
  FaPlus,
  FaBolt,
  FaThLarge,
  FaTachometerAlt,
  FaBox,
  FaClipboardList,
  FaChevronDown,
  FaChevronUp,
  FaList,
} from "react-icons/fa";
import { useState, useEffect, useContext } from "react";

const Sidebar = () => {
  const { admin } = useContext(AuthContext);
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  // Load openMenus state from localStorage on mount
  useEffect(() => {
    const storedMenus = localStorage.getItem("openMenus");
    if (storedMenus) {
      setOpenMenus(JSON.parse(storedMenus));
    }
  }, []);

  const isActive = (path) => location.pathname === path;

  const toggleMenu = (label) => {
    setOpenMenus((prev) => {
      const updated = {
        ...prev,
        [label]: !prev[label],
      };
      localStorage.setItem("openMenus", JSON.stringify(updated));
      return updated;
    });
  };

  const adminLinks = [
    { label: "Dashboard", to: "/", icon: <FaTachometerAlt /> },
    { label: "Orders", to: "/orders", icon: <FaClipboardList /> },

    {
      label: "Management",
      icon: <FaBox />,
      subLinks: [
        { label: "All Products", to: "/products", icon: <FaBox /> },
        { label: "Categories", to: "/categories", icon: <FaThLarge /> },
        { label: "Subcategories", to: "/sub-category", icon: <FaList /> },
        { label: "AddAttribute", to: "/add-attribute", icon: <FaPlus /> },
        {label : "Pincode" , to: "/pincode-form", icon:<FaPlus/>}
      ],
    },

    {
      label: "Home",
      icon: <FaHome />,
      subLinks: [
        { label: "Add Banner", to: "/add-banner", icon: <FaImage /> },
        { label: "Trending Products", to: "/trending", icon: <FaStar /> },
        { label: "Promo Section", to: "/promo", icon: <FaBolt /> },
        { label: "Get in Touch", to: "/contact-usdetails", icon: <FaBolt /> },
        { label: "Customization Requests", to: "/customize-products", icon: <FaBolt /> },
      ],
    },

    { label: "Users", to: "/users", icon: <FaUsers /> },
    { label: "Reviews", to: "/reviews", icon: <FaStar /> },
    { label: "Add Blog", to: "/add-blog", icon: <FaRegNewspaper /> },
    { label: "Transaction", to: "/transaction", icon: <FaMoneyCheck /> },
    { label: "CMS", to: "/cms", icon: <FaFileAlt /> },
    { label: "Coupons", to: "/coupons", icon: <FaTags /> },
    { label: "Settings", to: "/settings", icon: <FaCog /> },
  ];

  // const fullLinks = admin?.role === "admin" ? adminLinks : [];
  const fullLinks = admin?.accountType === "Admin" ? adminLinks : [];


  return (
    <aside className="bg-[#0f2c5c] text-white w-64 min-h-screen p-4 space-y-4 fixed overflow-y-auto">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

      {fullLinks.map((item, index) =>
        item.subLinks ? (
          <div key={index} className="space-y-1">
            {/* Dropdown Header */}
            <button
              onClick={() => toggleMenu(item.label)}
              className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md hover:bg-blue-600 text-left"
            >
              <span className="flex items-center gap-2">
                {item.icon}
                {item.label}
              </span>
              {openMenus[item.label] ? <FaChevronUp /> : <FaChevronDown />}
            </button>

            {/* Sub-links */}
            {openMenus[item.label] && (
              <div className="ml-6 space-y-1 transition-all duration-300">
                {item.subLinks.map((sub) => (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    className={`flex items-center gap-2 px-2 py-1 rounded-md ${
                      isActive(sub.to)
                        ? "bg-blue-700 text-white"
                        : "hover:bg-blue-600 text-gray-200"
                    }`}
                  >
                    {sub.icon}
                    <span>{sub.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Link
            key={item.to}
            to={item.to}
            className={`flex items-center gap-3 px-3 py-2 rounded-md ${
              isActive(item.to)
                ? "bg-blue-700 text-white"
                : "hover:bg-blue-600 text-gray-200"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        )
      )}
    </aside>
  );
};

export default Sidebar;
