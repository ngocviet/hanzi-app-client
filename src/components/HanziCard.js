function HanziCard({ hanzi, showMeaning }) {
  return (
    <div>
      <h1 style={{ fontSize: "80px" }}>{hanzi.char}</h1>
      <p>{hanzi.pinyin}</p>
      {showMeaning && <h2>{hanzi.meaning}</h2>}
    </div>
  );
}

export default HanziCard;