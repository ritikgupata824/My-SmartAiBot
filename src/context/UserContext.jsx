import React, { createContext, useState, useEffect } from "react";

export const DataContext = createContext();

function UserContext({ children }) {
  const [user, setUser] = useState({
    data: null,
    mime_type: null,
    imgUrl: null,
  });

  const [prevuser, setPrevuser] = useState({
    data: null,
    mime_type: null,
    prompt: null,
    imgUrl: null,
  });

  const [startRes, setStartRes] = useState(false);
  const [popUp, setPopUp] = useState(false);
  const [input, setInput] = useState("");
  const [feature, setFeature] = useState("chat");
  const [showresult, setShowResult] = useState("");
  const [generatedImage, setGeneratedImage] = useState(null);

  // ✅ Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      const popup = document.querySelector(".pop-up");
      const addBtn = document.querySelector("#add");
      if (popup && !popup.contains(e.target) && !addBtn.contains(e.target)) {
        setPopUp(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const value = {
    user,
    setUser,
    prevuser,
    setPrevuser,
    startRes,
    setStartRes,
    popUp,
    setPopUp,
    input,
    setInput,
    feature,
    setFeature,
    showresult,
    setShowResult,
    generatedImage,
    setGeneratedImage,
  };

  return (
    <DataContext.Provider value={value}>{children}</DataContext.Provider>
  );
}

export default UserContext;
