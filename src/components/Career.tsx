import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Co-Founder & CTO</h4>
                <h5>EspoZ</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building EspoZ a fully funtional and structured eSports Organisaion and 5EVEN an educational institute and IT service provider.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Google Developer Expert</h4>
                <h5>GDG</h5>
              </div>
              <h3>2018–25</h3>
            </div>
            <p>
              Google Student Developer (Feb 2018 – May 2020). Google Developer Group Attendee (June 2020 – Jan 2022). Google Developers Group Core Member (Dec 2022 –
              Jan 2023). Google Developers Expert (Feb 2023 - Feb 2025)
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Coding Ninjas Student Ambassador</h4>
                <h5>Coding Ninjas </h5>
              </div>
              <h3>2020-22</h3>
            </div>
            <p>
              Organised and conducted various coding events and workshops for students across Kolkata.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Discord.Js Developer</h4>
                <h5>Discord Inc.</h5>
              </div>
              <h3>2020 - present</h3>
            </div>
            <p>
              Developed and maintained various Discord bots, themes and integrations for the Discord platform.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>RSS UK Student Emplyee</h4>
                <h5>RSS UK</h5>
              </div>
              <h3>2023 - present</h3>
            </div>
            <p>
              Working as a Student Emplyee at RSS UK, where I am responsible for reseaches and all.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
