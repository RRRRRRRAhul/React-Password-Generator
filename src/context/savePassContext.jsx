import { createContext } from "react";
import { useState, useEffect } from "react";

const SavePassContext = createContext();

export default SavePassContext;

const SavePassProvider = ({ children }) => {
  const [savedList, setSavedList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storeList = JSON.parse(localStorage.getItem("savedPasswords")) || [];
    if (storeList.length) {
      setSavedList(storeList);
    } else {
      setSavedList([]);
    }
  }, []);

  const handleSave = (label, password) => {
    if (!label || !password) return;
    setLoading(true); // start loader
    const newList = [...savedList, { label, password }];
    setSavedList(newList);
    localStorage.setItem("savedPasswords", JSON.stringify(newList)); // Save to localStorage

    setTimeout(() => {
      setLoading(false); // stop loader after 500ms
    }, 500);
  };

  const handleDelete = (index) => {
    const updatedList = savedList.filter((_, i) => i !== index);
    setSavedList(updatedList);
    localStorage.setItem("savedPasswords", JSON.stringify(updatedList));
  };
  return (
    <SavePassContext.Provider
      value={{
        savedList,
        handleSave,
        handleDelete,
        loading,
      }}
    >
      {children}
    </SavePassContext.Provider>
  );
};

export { SavePassProvider };
