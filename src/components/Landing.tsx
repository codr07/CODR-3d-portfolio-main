import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              SANKHA
              <br />
              <span>SAHA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Co-Founder & CTO</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">EspoZ</div>
              <div className="landing-h2-2">5EVEN</div>
            </h2>
            <h2>
              <div className="landing-h2-info">5EVEN</div>
              <div className="landing-h2-info-1">EspoZ</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
