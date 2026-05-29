import { createContext, useContext, useState, useEffect } from "react";
import { subcategory as demoSubcategories } from "../data/demo"; // <-- Import demo subcategories

const SubcategoryContext = createContext();

export const SubcategoryProvider = ({ children }) => {
  const [subcategories, setSubcategories] = useState([]);

  // Merge demo + localStorage subcategories on first load
  useEffect(() => {
    const stored = localStorage.getItem("subcategories");
    let merged = [...demoSubcategories];

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const onlyNew = parsed.filter(
          (sc) =>
            !demoSubcategories.some(
              (dc) =>
                dc.name.toLowerCase() === sc.name.toLowerCase() &&
                dc.categoryName.toLowerCase() === sc.categoryName.toLowerCase()
            )
        );
        merged = [...merged, ...onlyNew];
      } catch (err) {
        console.error("Failed to parse localStorage subcategories:", err);
      }
    }

    setSubcategories(merged);
  }, []);

  // Save only admin-created subcategories (exclude demo)
  useEffect(() => {
    const custom = subcategories.filter(
      (sub) =>
        !demoSubcategories.some(
          (demo) =>
            demo.name.toLowerCase() === sub.name.toLowerCase() &&
            demo.categoryName.toLowerCase() === sub.categoryName.toLowerCase()
        )
    );
    localStorage.setItem("subcategories", JSON.stringify(custom));
  }, [subcategories]);

  return (
    <SubcategoryContext.Provider value={{ subcategories, setSubcategories }}>
      {children}
    </SubcategoryContext.Provider>
  );
};

export const useSubcategories = () => useContext(SubcategoryContext);
