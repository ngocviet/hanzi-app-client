import { useEffect, useState } from "react";
import HanziCard from "../components/HanziCard";
import { getHanzi } from "../services/hanziService";

function Home() {
  const [list, setList] = useState([]);
  const [index, setIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);

  useEffect(() => {
    getHanzi().then(setList);
  }, []);

  if (list.length === 0) return <p>Loading...</p>;

  const current = list[index];

  const next = () => {
    setIndex((prev) => (prev + 1) % list.length);
    setShowMeaning(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <HanziCard hanzi={current} showMeaning={showMeaning} />

      <button onClick={() => setShowMeaning(true)}>Hiện nghĩa</button>

      <div>
        <button onClick={next}>Nhớ rồii</button>
        <button onClick={next}>Chưa nhớ</button>
      </div>
    </div>
  );
}

export default Home;