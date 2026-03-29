import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, ArrowLeft } from "lucide-react";

export default function AddHanziPage() {
  const navigate = useNavigate();

  const [character, setCharacter] = useState("");
  const [topics, setTopics] = useState("");
  const [difficulty, setDifficulty] = useState("medium");

  const [senses, setSenses] = useState([
    {
      pinyin: "",
      partOfSpeech: "",
      partOfSpeechSymbol: "",
      meaningVi: "",
      meaningEn: "",
      explanation: "",
    },
  ]);

  // =====================
  // SENSE HANDLERS
  // =====================
  const addSense = () => {
    setSenses([
      ...senses,
      {
        pinyin: "",
        partOfSpeech: "",
        partOfSpeechSymbol: "",
        meaningVi: "",
        meaningEn: "",
        explanation: "",
      },
    ]);
  };

  const updateSense = (index, field, value) => {
    const newSenses = [...senses];
    newSenses[index][field] = value;
    setSenses(newSenses);
  };

  const removeSense = (index) => {
    setSenses(senses.filter((_, i) => i !== index));
  };

  // =====================
  // SUBMIT
  // =====================
  const handleSubmit = async () => {
    const payload = {
      character,
      topics: topics.split(",").map((t) => t.trim()).filter(Boolean),
      difficulty,
      senses,
    };

    try {
      await fetch("http://localhost:5000/hanzi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      navigate("/");
    } catch (err) {
      console.error("Error adding hanzi:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden flex flex-col items-center justify-center p-6 sm:p-10">

      {/* BACKGROUND */}
      <div className="absolute top-10 left-10 text-slate-200 opacity-40 text-9xl font-bold pointer-events-none select-none">
        漢
      </div>
      <div className="absolute bottom-10 right-10 text-slate-200 opacity-40 text-9xl font-bold pointer-events-none select-none">
        字
      </div>

      {/* CARD */}
      <div className="max-w-2xl w-full bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white relative z-10">

        {/* HEADER */}
        <div className="text-center pt-10 pb-6 px-10">
          <div className="mx-auto bg-red-50 text-red-600 w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-inner border border-red-100">
            <PlusCircle size={48} strokeWidth={1.5} />
          </div>

          <h1 className="text-3xl font-extrabold text-slate-800">
            Thêm Hán Tự
          </h1>

          <p className="text-slate-500 text-sm mt-2">
            Thêm một ký tự mới vào kho từ vựng của bạn
          </p>
        </div>

        {/* FORM */}
        <div className="px-10 pb-10 space-y-5">

          {/* CHARACTER */}
          <input
            value={character}
            onChange={(e) => setCharacter(e.target.value)}
            placeholder="汉字 (vd: 学)"
            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-red-400 outline-none"
          />

          {/* TOPICS */}
          <input
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            placeholder="topics (food, work, life...)"
            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-red-400 outline-none"
          />

          {/* DIFFICULTY */}
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-red-400 outline-none"
          >
            <option value="easy">easy</option>
            <option value="medium">medium</option>
            <option value="hard">hard</option>
          </select>

          {/* ===================== */}
          {/* SENSES SECTION */}
          {/* ===================== */}
          <div className="space-y-4">
            <h2 className="text-slate-700 font-semibold">
              Nghĩa (Senses)
            </h2>

            {senses.map((s, index) => (
              <div
                key={index}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-600">
                    Sense {index + 1}
                  </span>

                  {senses.length > 1 && (
                    <button
                      onClick={() => removeSense(index)}
                      className="text-red-500 text-sm"
                    >
                      Xóa
                    </button>
                  )}
                </div>

                <input
                  value={s.pinyin}
                  onChange={(e) =>
                    updateSense(index, "pinyin", e.target.value)
                  }
                  placeholder="pinyin"
                  className="w-full p-3 rounded-xl bg-white border"
                />

                <input
                  value={s.partOfSpeech}
                  onChange={(e) =>
                    updateSense(index, "partOfSpeech", e.target.value)
                  }
                  placeholder="part of speech"
                  className="w-full p-3 rounded-xl bg-white border"
                />

                <input
                  value={s.partOfSpeechSymbol}
                  onChange={(e) =>
                    updateSense(index, "partOfSpeechSymbol", e.target.value)
                  }
                  placeholder="symbol (n/v/adj...)"
                  className="w-full p-3 rounded-xl bg-white border"
                />

                <input
                  value={s.meaningVi}
                  onChange={(e) =>
                    updateSense(index, "meaningVi", e.target.value)
                  }
                  placeholder="nghĩa tiếng Việt"
                  className="w-full p-3 rounded-xl bg-white border"
                />

                <input
                  value={s.meaningEn}
                  onChange={(e) =>
                    updateSense(index, "meaningEn", e.target.value)
                  }
                  placeholder="English meaning"
                  className="w-full p-3 rounded-xl bg-white border"
                />

                <textarea
                  value={s.explanation}
                  onChange={(e) =>
                    updateSense(index, "explanation", e.target.value)
                  }
                  placeholder="giải thích / cách dùng"
                  className="w-full p-3 rounded-xl bg-white border"
                />
              </div>
            ))}

            {/* ADD SENSE BUTTON */}
            <button
              onClick={addSense}
              className="w-full border-2 border-dashed border-slate-300 hover:border-red-400 text-slate-500 py-3 rounded-xl transition"
            >
              + Thêm sense mới
            </button>
          </div>

          {/* SUBMIT */}
          <button
            onClick={handleSubmit}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-semibold transition transform hover:-translate-y-1 active:scale-95 shadow-lg"
          >
            Lưu vào kho Hán Tự
          </button>

          {/* BACK */}
          <button
            onClick={() => navigate("/")}
            className="w-full bg-white border-2 border-slate-200 hover:border-red-400 text-slate-600 hover:text-red-600 py-4 rounded-2xl font-semibold transition flex items-center justify-center gap-2"
          >
            <ArrowLeft size={18} />
            Quay lại
          </button>
        </div>
      </div>
    </div>
  );
}