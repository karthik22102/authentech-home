import React from "react";

const About = () => {
  return (
    <div>
      <section id="aboutMain">
        <div id="aboutFirst">
          <div id="aboutFirstLeft">
            <h1>About AuthenTech</h1>
            <p>
              AuthenTech is more than just a tech company; we are a partner in
              digital transformation for education and enterprise sectors. Our
              flagship solution, the Automated Attendance Monitoring & Analytics
              System, is designed to address the long-standing issues of
              attendance management by providing a secure, efficient, and
              intelligent alternative. Advanced Technology Stack: We leverage QR
              code verification, cryptographic signatures, and device-based
              authentication to eliminate proxies and ensure attendance records
              are genuine.Seamless User Experience: Our Flutter-based mobile app
              empowers students and teachers with a fast, intuitive, and
              reliable interface, while the backend ensures smooth data flow and
              analysis.Robust Infrastructure: Powered by PostgreSQL databases,
              microservices, and real-time validation, AuthenTech ensures that
              every attendance entry is recorded with precision and can never be
              tampered with.Actionable Analytics: Beyond marking attendance, our
              system delivers detailed insights, reports, and trends that help
              administrators improve participation, optimize scheduling, and
              make data-driven decisions.At AuthenTech, we don't just stop at
              solving today's problems — we are building systems that are
              future-proof, scalable, and adaptable to the evolving needs of
              institutions. Whether you are a small college or a large-scale
              university, our solutions can grow with you.
            </p>
          </div>
          <div id="aboutFirstRight">
            <img src="assets/aboutauthentech.png" alt="student scanning qr" />
          </div>
        </div>
        <div id="aboutSecond">
          <div id="aboutSecondLeft">
            <img src="assets/studentqr.png" alt="student scanning qr" />
          </div>
          <div id="aboutSecondRight">
            <h1>Who Are We?</h1>
            <p>
              We are AuthenTech, a team of innovators, problem-solvers, and
              technologists driven by a single vision: to create technology that
              strengthens trust and accountability in everyday systems. We
              recognize that in schools, colleges, and organizations, attendance
              is not just a formality — it is the foundation of discipline,
              performance tracking, and overall management. Unfortunately,
              traditional methods are plagued by loopholes such as proxy
              attendance, manual errors, and tedious record-keeping. At
              AuthenTech, we bridge this gap by combining secure authentication
              methods with modern digital platforms. We are passionate about
              delivering solutions that are accurate, scalable, and intuitive,
              ensuring that institutions can focus on growth and learning while
              our technology takes care of authenticity.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
