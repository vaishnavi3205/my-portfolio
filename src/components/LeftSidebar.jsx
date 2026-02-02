import React from "react";

const LeftSidebar = () => {
  return (
    <div className="left">
      <div className="profile">
        <img
          src="https://asianetbroadband.in/wp-content/uploads/2021/10/work-from-home.jpg"
          alt="profile"
        />
      </div>

      <section>
        <h3 className="title">CONTACT</h3>
        <p>📞 +91 2444666667</p>
        <p>✉️ vaish-navi@gmail.com</p>
        <p>💼 linkedin.com/in/vaishnavi-lamkane</p>
        <p>💻 github.com/vaishnavi3205</p>
        <p>📍 Pandharpur, Maharashtra</p>
      </section>

      <section>
        <h3 className="title">SKILLS</h3>
        <ul>
          <li>HTML5</li>
          <li>CSS3</li>
          <li>React.js</li>
          <li>Responsive Design</li>
           <li>Tailwind CSS</li>
        </ul>
      </section>

      <section>
        <h3 className="title">LANGUAGES</h3>
        <ul>
          <li>Marathi</li>
          <li>Hindi</li>
          <li>English</li>
        </ul>
      </section>
    </div>
  );
};

export default LeftSidebar;
