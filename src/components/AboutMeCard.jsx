function AboutMeCard() {
  const name = "Ivan";
  const bio = "I am learning React and building colorful projects for the web.";
  const funFact = "My favorite color is light blue.";

  return (
    <article className="card about-card">
      <div className="card-emoji" aria-label="computer and rabbit emoji">
        🐰💻
      </div>
      <h2>About Me: {name}</h2>
      <p>{bio}</p>
      <p><strong>Fun fact:</strong> {funFact}</p>
    </article>
  );
}

export default AboutMeCard;
