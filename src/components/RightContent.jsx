import React from "react";

const RightContent = () => {
  return (
    <div className="right">
      <h1>
        <span className="first">VAISHNAVI</span> <br />
        <span className="last">LAMKANE</span>
      </h1>

      <h2 className="role">WEB DEVELOPER</h2>
      <p className="summary">
        Motivated Web Developer with a strong foundation in HTML, CSS, 
        JavaScript, and React, seeking an entry-level role to build responsive, 
        user-friendly web applications while continuously improving technical and 
        problem-solving skills..
      </p>

      <div className="section">
        <h3>PROJECT</h3>

        <div className="item">
          <h4>PERSONAL PORTFOLIO</h4>
          <span>React.js | JavaScript (ES6+) | HTML5 | CSS3 | Create React App | Git & GitHub</span>
          <div>Designed and developed a responsive personal portfolio website 
            using React.js and CSS to showcase projects, technical skills, and 
            professional information in a clean and structured layout. The 
            application focuses on modern UI design, component reusability, 
            and mobile-friendly user experience.</div>
        </div>

      </div>

      <div className="section">
        <h3>EDUCATION</h3>

        <div className="item">
          <h4>BACHELOR OF TECHNOLOGY IN CSE</h4>
          <span>PAHSU, Solapur| 2027</span>
        </div>

        <div className="item">
          <h4>HSC from Karmayogi Vidyaniketan Jr. College | 2023</h4>
        </div>

        <div className="item">
          <h4>SSC from Patwardhan Kuroli Prashala | 2021</h4>
        </div>
      </div>
    </div>
  );
};

export default RightContent;
