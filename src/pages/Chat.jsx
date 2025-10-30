import React, { useContext } from "react";
import { DataContext } from "../context/UserContext";
import "../App.css";

function Chat() {
  const { prevuser, showresult, feature } = useContext(DataContext);

  return (
    <div className="chat-page">
      {/* 🧍 User Message */}
      <div className="user">
        {feature === "upImg" && prevuser.imgUrl ? (
          <div className="user-content">
            <img
              src={prevuser.imgUrl}
              alt="Uploaded"
              className="user-img"
            />
            {prevuser.prompt && <p className="user-msg">{prevuser.prompt}</p>}
          </div>
        ) : (
          <p className="user-msg">{prevuser.prompt}</p>
        )}
      </div>

      {/* 🤖 AI Response */}
      <div className="ai">
        {!showresult ? (
          <div className="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        ) : (
          <p className="ai-msg">{showresult}</p>
        )}
      </div>
    </div>
  );
}

export default Chat;
