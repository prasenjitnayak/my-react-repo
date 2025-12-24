import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <SkillList />
      </div>
    </div>
  );
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

function Avatar() {
  return <img className="avatar" src="PrasenjitNayak.jpeg" alt=""></img>;
}

function Intro() {
  return (
    <div>
      <h1>Prasenjit Nayak</h1>
      <p>
        Principal Software Engineer with 19+ years of experience in backend
        engineering, specializing in .NET and Oracle Database. Skilled in
        migration projects, system integrations, and high-performance solutions,
        with additional experience in Java and distributed systems. Serves as a
        Scrum Master and Techno-Functional Lead, bridging business and
        technology to deliver results. Recognized OPERA Integration Specialist
        with a proven record of driving modernization and scalable,
        customer-focused outcomes.
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill=".NET Core" emoji="👍" color="red" />
      <Skill skill="EF Core" emoji="✌️" color="blue" />
      <Skill skill="WEB API Core" emoji="✌️" color="orange" />
      <Skill skill="MVC Core" emoji="👍" color="yellow" />
      <Skill skill="Microsoft Azure" emoji="👍" color="pink" />
    </div>
  );
}

function Skill(props) {
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
  );
}
