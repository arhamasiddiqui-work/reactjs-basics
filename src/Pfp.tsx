function Pfp() {
  const imgUrl = "src/assets/Cute card component.jpg";
  const Click = (e) =>e.target.style.display='none';
  return <img onClick={(e)=>Click(e)} src={imgUrl}></img>;
}
export default Pfp;
