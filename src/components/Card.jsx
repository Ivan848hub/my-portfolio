export function Card1() {
  const title = "About me";
  const description = "Im really tired and im doiung this when it less than an hour before its due";
  const emoji = "🚀";
  const funfact = "I chudded out my entire weekend";

  return (
    <div className="card1">
      <span style={{ fontSize: "48px" }}>{emoji}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <p>{funfact}</p>
    </div>
  );
}


export function Card2() {
  const title = "Intrest Card";
  const description = "Fav hobby is sleeping becaause i dont get enough of it";
 
  return (
    <div className="card2">
      <span style={{ fontSize: "48px" }}></span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
export default Card1;
