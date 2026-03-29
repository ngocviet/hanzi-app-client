export const getHanzi = async () => {
  const res = await fetch("http://localhost:5000/api/hanzi");
  return res.json();
};