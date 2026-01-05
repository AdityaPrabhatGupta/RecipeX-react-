import "./About.css";

function About() {
  return (
    <div className="about-glass fade-in">
      <h1>About RecipeX 🍲</h1>

      <p className="about-tagline">
        Discover • Cook • Enjoy
      </p>

      <div className="about-card">
        <h3>📌 What is RecipeX?</h3>
        <p>
          RecipeX is a modern recipe discovery web application that helps users
          explore delicious meals from around the world. Users can search for
          recipes, view detailed cooking instructions, and save their favorite
          dishes.
        </p>
      </div>

      <div className="about-card">
        <h3>⚛️ Technologies Used</h3>
        <ul>
          <li>React.js (Functional Components & Hooks)</li>
          <li>React Router DOM (Routing & Navigation)</li>
          <li>CSS (Glassmorphism UI)</li>
          <li>LocalStorage (Authentication & Favorites)</li>
          <li>TheMealDB Public API</li>
        </ul>
      </div>

      <div className="about-card">
        <h3>✨ Key Features</h3>
        <ul>
          <li>Search recipes with debounced API calls</li>
          <li>User login system with local storage</li>
          <li>Add & remove favorite recipes</li>
          <li>Protected routes for authenticated users</li>
          <li>Modern UI with skeleton loaders & animations</li>
        </ul>
      </div>

      <div className="about-footer">
        <p>
          Built with using <strong>React.js</strong>
        </p>
        <p className="author">
          Developed by <strong>Aditya Prabhat Gupta</strong>
        </p>
      </div>
<div className="chef-note">
  <div className="chef-badge">⭐ Special Note</div>
  <p className="chef-text">
    Mrs. <strong>Malti Gupta</strong> is the <strong>best chef</strong> 👩‍🍳 —
    her cooking is made with love, perfection, and unmatched taste.
    <br />
    <span>
      This application is inspired by her food and flavors ❤️
    </span>
  </p>
</div>

    </div>
  );
}

export default About;
