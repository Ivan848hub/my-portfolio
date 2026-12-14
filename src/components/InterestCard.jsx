function InterestCard() {
  const interest = "Photography";
  const description = "I enjoy taking photos of animals, nature, and interesting places.";
  const rating = "4.5 / 5";

  return (
    <article className="card interest-card">
      <h2>Favorite Interest: {interest}</h2>
      <p>{description}</p>
      <p><strong>Rating:</strong> {rating}</p>
    </article>
  );
}

export default InterestCard;
