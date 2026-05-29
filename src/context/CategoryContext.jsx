import { createContext, useContext, useState, useEffect } from "react";
import { category as demoCategories } from "../data/demo";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);

  // Load merged categories on first mount
  useEffect(() => {
    const stored = localStorage.getItem("categories");
    let merged = [...demoCategories];

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Avoid duplicates by checking demo vs stored
        const onlyNew = parsed.filter(
          (sc) =>
            !demoCategories.some(
              (dc) => dc.name.toLowerCase() === sc.name.toLowerCase()
            )
        );
        merged = [...merged, ...onlyNew];
      } catch (err) {
        console.error("Failed to parse localStorage categories:", err);
      }
    }

    setCategories(merged);
  }, []);

  // Save only custom categories (not demo) to localStorage
  useEffect(() => {
    const customCategories = categories.filter(
      (cat) =>
        !demoCategories.some(
          (demo) => demo.name.toLowerCase() === cat.name.toLowerCase()
        )
    );
    localStorage.setItem("categories", JSON.stringify(customCategories));
  }, [categories]);

  return (
    <CategoryContext.Provider value={{ categories, setCategories }}>
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategories = () => useContext(CategoryContext);
