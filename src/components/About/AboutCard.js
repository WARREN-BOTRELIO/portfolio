import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">DONFACK WARREN</span>{" "}
            from <span className="purple">Douala, CAMEROON</span>.
            <br />
            I’m constantly working as a{" "}
            <span className="purple">Software Developer</span> so as to{" "}
            <span className="purple">to boost my knowledge</span>.
            <br />I hold a Bachelor's degree (BSc) in{" "}
            <span className="purple">Software Computing</span> {" "}
            {/* <span className="purple">BIT Mesra</span>. */}
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs ✍️
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places whenever possible 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference cuz knowledge has no price!"{" "}
          </p>
          <footer className="blockquote-footer">Warren Donfack</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
