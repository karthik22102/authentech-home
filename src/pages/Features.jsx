import React from "react";
import { Link } from "react-router";

const Features = () => {
  return (
    <div>
      <section id="frontFeatures">
        <div id="beforeMoreInfoFeatures">
          <div id="mainLine">
            <h1 className="font-gilroy-bold mt-1" style={{ fontSize: "3em" }}>
              Our Features
            </h1>
          </div>
          <div id="cards">
            <div className="card">
              <h2>Proxy-Proof Attendance</h2>
              <img src="/assets/feature1.png" alt="lock" />
              <p>
                Proxy-Proof Attendance with Unique, time-bound QR codes combined
                with device-based validation make proxy attendance near to
                impossible. Every scan is authentic and verifiable.
              </p>
            </div>
            <div className="card">
              <h2>Real-Time Tracking & Insights</h2>
              <img src="/assets/feature2.png" alt="graph" />
              <p>
                Real-Time Tracking & Insights that allows Teachers and
                administrators get live attendance updates, detailed analytics,
                and participation trends — all in one dashboard, combined with
                students also able to check their analytics.
              </p>
            </div>
            <div className="card">
              <h2>Seamless Integration & Ease of Use</h2>
              <img src="/assets/feature3.png" alt="mobile" />
              <p>
                Seamless Integration & Ease of Use provided by A modern mobile
                app for students and teachers, paired with a powerful web
                dashboard for admins, teachers and students ensuring a smooth
                and scalable experience.
              </p>
            </div>
          </div>

          <div id="cards" style={{ marginTop: "2rem" }}>
            <div className="card">
              <h2>Scalable & Robust</h2>
              <img src="/assets/feature4.png" alt="lock" />
              <p>
                AuthenTech is designed to grow with your institution. Whether
                you are managing a single classNameroom or a multi-campus
                university, our system delivers consistent performance without
                compromise.
              </p>
            </div>
            <div className="card">
              <h2>Geo-Tagging and QR</h2>
              <img src="/assets/feature5.png" alt="graph" />
              <p>
                AuthenTech combines secure, time-bound QR codes with precise
                geo-tagging to ensure students are present inside the
                classNameroom and not scanning remotely. This dual-layer
                verification makes proxy attendance virtually impossible while
                keeping the process fast and seamless.
              </p>
            </div>
            <div className="card">
              <h2>Safe, Secure & Encrypted</h2>
              <img src="/assets/feature6.png" alt="mobile" />
              <p>
                AuthenTech ensures that every attendance record is protected
                with end-to-end encryption and secure validation. From QR
                generation to student scans, all data is handled with integrity
                and confidentiality, making the system tamper-proof and highly
                reliable for institutions of any scale.
              </p>
            </div>
          </div>
        </div>
        <div id="joinNow">
          <div>
            <h1>
              Don't just read about the features — <br />
              start using them now.
            </h1>
            <p>
              Seamless, authentic, and data-driven. Log in to unlock your
              AuthenTech experience.
            </p>
          </div>
          <Link to="/login" className="button">
            Login
          </Link>
          <div id="loginBox">
            <div>
              <p>By proceeding, you will be redirected to the login page.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
