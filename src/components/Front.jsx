import { Link } from "react-router-dom";

const Front = () => {
  return (
    <div>
      <section
        id="front"
        className="flex justify-center items-center flex-col min-h-[80vh]"
      >
        <div className="beforeMoreInfo flex justify-center mt-5 items-center flex-col gap-[4rem]">
          <div id="mainLine" className="mb-[4rem] ">
            <h1 className="font-bold text-[4em] text-center">
              Redefining <span style={{ color: "#F57C00" }}>Attendance</span>{" "}
              With
              <br />
              Trust And Technology.
            </h1>
            <div>
              <p className="text-center font-[600] text-[1.3em]">
                An automated attendance system with increased security and proxy
                protection.
              </p>
            </div>
          </div>

          <div id="getStarted">
            <Link to="/features">Get Started</Link>
            <p>By proceeding, you will be redirected to the features page.</p>
          </div>

          <div id="moreInfo">
            <p>More Info</p>
            <i className="ri-arrow-down-s-line"></i>
          </div>
        </div>
      </section>

      <div className="custom-shape-divider-bottom-1757354004">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V7.23C0,65.52,268.63,112.77,600,112.77S1200,65.52,1200,7.23V0Z"
            className="shape-fill"
          />
        </svg>
      </div>

      <section id="middle">
        <div className="beforeMoreInfo">
          <div id="mainLine2">
            <h1>
              Who <span style={{ color: "#F57C00" }}>We</span> Are?
            </h1>
            <div id="subLine">
              <p style={{ width: "50%", marginLeft: "25%" }}>
                At AuthenTech, we believe that education deserves authenticity.
                Our mission is to eliminate proxy attendance and bring
                accountability, security, and ease to every classroom. By
                combining modern technologies like QR codes, geo-tagging, and
                device authentication, we empower institutions to manage
                attendance with confidence.
              </p>
            </div>
          </div>

          <div id="getStarted">
            <div id="innerGetStarted">
              <div>
                <img
                  src="/assets/homepage-images/shield.png"
                  alt="shield with check"
                  style={{ position: "absolute" }}
                />
                <div className="innerDiv">
                  <h2>
                    Integrity <br />
                    (No Proxy, Trust, Transparency)
                  </h2>
                </div>
              </div>

              <div>
                <img
                  src="/assets/homepage-images/lightandgear.png"
                  alt="light and gear"
                />
                <div className="innerDiv">
                  <h2>
                    Innovation <br />
                    (Technology-Driven)
                  </h2>
                </div>
              </div>

              <div>
                <img
                  src="/assets/homepage-images/capwithphone.png"
                  alt="cap with phone"
                />
                <div className="innerDiv">
                  <h2>
                    Student-Centricity <br />
                    (Ease of Use)
                  </h2>
                </div>
              </div>

              <div>
                <img
                  src="/assets/homepage-images/magnifying.png"
                  alt="magnifying"
                />
                <div className="innerDiv">
                  <h2>
                    Accountability <br />
                    (Accurate Records, Data Transparency)
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Front;
