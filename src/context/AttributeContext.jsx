import { createContext, useContext, useEffect, useState } from "react";
import { demoAttributes } from "../data/demo"; // ✅ import from demo

const AttributeContext = createContext();

export const AttributeProvider = ({ children }) => {
  const [attributes, setAttributes] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("attributes");
    let merged = [...demoAttributes]; // default base

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const onlyNew = parsed.filter(
          (item) =>
            !demoAttributes.some((demo) => demo.id === item.id)
        );
        merged = [...merged, ...onlyNew];
      } catch (err) {
        console.error("Error parsing stored attributes:", err);
      }
    }

    setAttributes(merged);
  }, []);

  useEffect(() => {
    // Save only admin-created (non-demo) attributes
    const customOnly = attributes.filter(
      (attr) => !demoAttributes.some((demo) => demo.id === attr.id)
    );
    localStorage.setItem("attributes", JSON.stringify(customOnly));
  }, [attributes]);

  return (
    <AttributeContext.Provider value={{ attributes, setAttributes }}>
      {children}
    </AttributeContext.Provider>
  );
};

export const useAttributes = () => useContext(AttributeContext);
