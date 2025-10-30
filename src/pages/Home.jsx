import React, { useContext, useEffect, useRef } from "react";
import "../App.css";
import { RiImageAiFill, RiImageAddFill } from "react-icons/ri";
import { IoChatboxOutline } from "react-icons/io5";
import { FiPlus } from "react-icons/fi";
import { FaArrowUpLong } from "react-icons/fa6";
import { DataContext } from "../context/UserContext";
import Chat from "./Chat";
import { generateResponse, generateImage } from "../gemini";

function Home() {
  const {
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
  } = useContext(DataContext);

  const popRef = useRef();

  // 🔹 click outside popup to close
  useEffect(() => {
    const handleClick = (e) => {
      if (popRef.current && !popRef.current.contains(e.target)) {
        setPopUp(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [setPopUp]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim() && !user.imgUrl) return;

    setStartRes(true);
    setShowResult("");

    setPrevuser({
      ...user,
      prompt: input,
    });

    try {
      if (feature === "genImg") {
        // 🖼️ Generate image
        const imgUrl = await generateImage(input);
        setShowResult(
          imgUrl
            ? `<img src="${imgUrl}" alt="Generated" style="max-width:100%;border-radius:10px"/>`
            : "⚠️ Failed to generate image"
        );
      } else {
        // 💬 Chat / Upload image chat
        const result = await generateResponse({
          prompt: input,
          imgData: user.data,
          mime: user.mime_type,
        });
        setShowResult(result);
      }

      setInput("");
      setUser({ data: null, mime_type: null, imgUrl: null });
    } catch (error) {
      console.error("Error generating response:", error);
      setShowResult("❌ Error generating response");
    }
  }

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target.result.split(",")[1];
      setUser({
        data: base64,
        mime_type: file.type,
        imgUrl: `data:${file.type};base64,${base64}`,
      });
      setFeature("upImg");
      console.log("✅ Image Loaded");
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="home">
      <nav>
        <div
          className="logo"
          onClick={() => {
            setStartRes(false);
            setFeature("chat");
          }}
        >
          Smart AI Bot
        </div>
      </nav>

      {/* Hidden Image Input */}
      <input
        type="file"
        accept="image/*"
        hidden
        id="inputImg"
        onChange={handleImage}
      />

      {/* Hero Section / Chat */}
      {!startRes ? (
        <div className="hero">
          {user.imgUrl ? (
            <div className="preview">
              <img
                src={user.imgUrl}
                alt="preview"
                style={{
                  maxWidth: "250px",
                  borderRadius: "12px",
                  marginBottom: "10px",
                }}
              />
            </div>
          ) : (
            <span id="tag">What can I help with?</span>
          )}

          {!user.imgUrl && (
            <div className="cate">
              <div
                className={`upImg ${feature === "upImg" ? "active" : ""}`}
                onClick={() => document.getElementById("inputImg").click()}
              >
                <RiImageAddFill />
                <span>Upload Image</span>
              </div>

              <div
                className={`genImg ${feature === "genImg" ? "active" : ""}`}
                onClick={() => setFeature("genImg")}
              >
                <RiImageAiFill />
                <span>Generate Image</span>
              </div>

              <div
                className={`chat ${feature === "chat" ? "active" : ""}`}
                onClick={() => setFeature("chat")}
              >
                <IoChatboxOutline />
                <span>Let's Chat</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <Chat />
      )}

      {/* Input Box */}
      <form className="input-box" onSubmit={handleSubmit}>
        {popUp && (
          <div className="pop-up" ref={popRef}>
            <div
              className="select-up"
              onClick={() => document.getElementById("inputImg").click()}
            >
              <RiImageAddFill />
              <span>Upload Image</span>
            </div>

            <div
              className="select-gen"
              onClick={() => setFeature("genImg")}
            >
              <RiImageAiFill />
              <span>Generate Image</span>
            </div>
          </div>
        )}

        <div id="add" type="button" onClick={() => setPopUp((p) => !p)}>
          {feature === "genImg" ? <RiImageAiFill /> : <FiPlus />}
        </div>

        <input
          type="text"
          placeholder={
            feature === "genImg"
              ? "Describe the image you want..."
              : "Ask something..."
          }
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />

        {input && (
          <button id="submit" type="submit">
            <FaArrowUpLong />
          </button>
        )}
      </form>
    </div>
  );
}

export default Home;
