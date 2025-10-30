const GEMINI_KEY = ""
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`;

const HF_URL = "https://api-inference.huggingface.co/models/prompthero/openjourney";
const HF_TOKEN = ""




// 💬 Text/Image (Gemini)
export async function generateResponse({ prompt, imgData, mime }) {
  try {
    const parts = [];
    if (prompt) parts.push({ text: prompt });
    if (imgData) {
      parts.push({
        inline_data: { mime_type: mime, data: imgData },
      });
    }

    const res = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts }] }),
    });

    const data = await res.json();
    if (data.error) return "⚠️ " + data.error.message;
    const textParts =
      data?.candidates?.[0]?.content?.parts?.filter((p) => p.text) || [];
    return textParts.map((p) => p.text).join(" ").trim() || "No response 😅";
  } catch (err) {
    console.error("Gemini error:", err);
    return "⚠️ Error connecting to Gemini API";
  }
}

export async function generateImage(prompt) {
  try {
    const res = await fetch(HF_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: prompt }),
    });

    if (!res.ok) {
      console.error("HuggingFace error:", res.status);
      return null;
    }

    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch (err) {
    console.error("Image generation failed:", err);
    return null;
  }
}
