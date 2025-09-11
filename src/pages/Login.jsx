// import { useState } from "react";

// const LoginPage = () => {
//   const [showModal, setShowModal] = useState(false);
//   const [role, setRole] = useState(""); // "", "student", "teacher"

//   const openModal = () => setShowModal(true);
//   const closeModal = () => setShowModal(false);

//   const selectRole = (selectedRole) => {
//     setRole(selectedRole);
//     closeModal();
//     document.title =
//       selectedRole === "student" ? "Student Login" : "Teacher Login";
//   };

//   const renderLoginForm = () => {
//     if (role === "student") {
//       return (
//         <div className="flex-grow flex student-form-main-wrapper items-center justify-center p-4">
//           <div className="bg-white rounded-2xl shadow-xl w-full max-w-md login-form-container">
//             <h2 className="text-3xl font-bold text-center text-gray-900 font-gilroy-bold">
//               Student Login
//             </h2>
//             <p className="text-sm text-gray-400  font-gilroy-bold text-center">
//               Please enter your credentials to log in.
//             </p>
//             <form className="login-form">
//               <div>
//                 <label
//                   htmlFor="student-email"
//                   className="block text-sm font-medium text-gray-700"
//                 >
//                   Student Email
//                 </label>
//                 <input
//                   type="email"
//                   id="student-email"
//                   placeholder="e.g., john.doe@school.edu"
//                   className="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 transition-all duration-300"
//                 />
//               </div>
//               <div>
//                 <label
//                   htmlFor="student-password"
//                   className="block text-sm font-medium text-gray-700"
//                 >
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   id="student-password"
//                   placeholder="••••••••"
//                   className="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 transition-all duration-300"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="w-full py-4 px-6 rounded-lg font-semibold text-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300 shadow-md"
//               >
//                 Login
//               </button>
//             </form>
//             <div className="mt-6 text-center">
//               <a href="#" className="text-sm text-blue-600 hover:underline">
//                 Forgot Password?
//               </a>
//             </div>
//           </div>
//         </div>
//       );
//     } else if (role === "teacher") {
//       return (
//         <div className="flex-grow teacher-form-main-wrapper flex items-center justify-center p-4">
//           <div className="bg-white rounded-2xl shadow-xl w-full max-w-md login-form-container">
//             <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">
//               Teacher Login
//             </h2>
//             <p className="text-sm text-gray-500 mb-8 font-gilroy-bold text-center">
//               Please enter your credentials to log in.
//             </p>
//             <form className="login-form">
//               <div>
//                 <label
//                   htmlFor="teacher-email"
//                   className="block text-sm font-medium text-gray-700"
//                 >
//                   Teacher Email
//                 </label>
//                 <input
//                   type="email"
//                   id="teacher-email"
//                   placeholder="e.g., jane.doe@school.edu"
//                   className="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring focus:ring-teal-200 transition-all duration-300"
//                 />
//               </div>
//               <div>
//                 <label
//                   htmlFor="teacher-password"
//                   className="block text-sm font-medium text-gray-700"
//                 >
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   id="teacher-password"
//                   placeholder="••••••••"
//                   className="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring focus:ring-teal-200 transition-all duration-300"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="w-full py-4 px-6 rounded-lg font-semibold text-lg text-white bg-teal-600 hover:bg-teal-700 transition-colors duration-300 shadow-md"
//               >
//                 Login
//               </button>
//             </form>
//             <div className="mt-6 text-center">
//               <a href="#" className="text-sm text-teal-600 hover:underline">
//                 Forgot Password?
//               </a>
//             </div>
//           </div>
//         </div>
//       );
//     } else {
//       return (
//         <div className="flex-grow flex flex-col items-center justify-center gap-6 p-4 text-center">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
//             Redefining <span className="text-orange-500">Attendance</span> With
//             <br />
//             Trust & Technology
//           </h1>
//           <p className="text-lg md:text-xl text-gray-600 max-w-xl">
//             An automated attendance system with increased security and proxy
//             protection. Empowering institutions to manage attendance with
//             confidence.
//           </p>
//           <button
//             onClick={openModal}
//             className="login-btn px-6 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 bg-white text-black hover:bg-gray-900 hover:text-white"
//           >
//             Login
//           </button>
//         </div>
//       );
//     }
//   };

//   return (
//     <div className="flex flex-col min-h-screen">
//       {renderLoginForm()}

//       {/* Modal */}
//       {showModal && (
//         <div className="login-modal fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white login-modal rounded-lg shadow-2xl p-8 max-w-sm w-full transform transition-transform duration-300 scale-100 relative">
//             <h2 className="text-2xl login-text font-bold text-center text-gray-800 modal-title">
//               Login As:
//             </h2>
//             <div className=" space-y-4">
//               {/* Student Button */}
//               <button
//                 onClick={() => selectRole("student")}
//                 className="w-full login-student py-4 student-btn px-6 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center gap-3 shadow-md hover:shadow-lg"
//               >
//                 <svg
//                   className="w-6 h-6"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M12 4.354a4 4 0 110 5.292a4 4 0 010-5.292zM12 15h.01M17 15h.01M17 19h.01M12 19h.01M7 19h.01M7 15h.01M14 8c-2.209 0-4 1.791-4 4s1.791 4 4 4s4-1.791 4-4s-1.791-4-4-4z"
//                   ></path>
//                 </svg>
//                 Student
//               </button>

//               {/* Teacher Button */}
//               <button
//                 onClick={() => selectRole("teacher")}
//                 className="login-teacher w-full py-4 px-6 rounded-lg font-semibold text-white bg-teal-600 hover:bg-teal-700 transition-colors duration-300 flex items-center justify-center gap-3 shadow-md hover:shadow-lg"
//               >
//                 <svg
//                   className="w-6 h-6"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M21 13.255A23.931 23.931 0 0112 15c-3.18 0-6.22-1.28-8.49-3.745M12 13h.01M16 13h.01M12 17h.01M16 17h.01M12 21h.01M16 21h.01M12 5h.01M16 5h.01M12 9h.01M16 9h.01M12 3c-4.418 0-8 3.582-8 8s3.582 8 8 8s8-3.582 8-8s-3.582-8-8-8z"
//                   ></path>
//                 </svg>
//                 Teacher
//               </button>
//             </div>

//             {/* Close Button */}
//             <button
//               onClick={closeModal}
//               className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors text-2xl font-bold"
//             >
//               &times;
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LoginPage;

import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted", { email, password });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 font-inter">
      <div
        className="
          flex flex-col justify-center items-center gap-12
          h-[80vh] w-[30vw]
          border-4 border-black rounded-[5rem]
          shadow-[0_5px_0_black] bg-white
          max-w-[420px] px-8 py-10
        "
      >
        <div className="w-full">
          <h1 className="text-3xl font-bold text-gray-900 text-center">
            Welcome Back!
          </h1>
          <p className="text-gray-600 text-center mt-2">
            Login to your account
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center justify-center gap-12 w-full"
        >
          {/* Email */}
          <input
            type="text"
            required
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email"
            className="
              w-[20vw] max-w-[320px]
              text-lg px-4 py-3
              border-4 border-black rounded-[3rem]
              shadow-[0_5px_0_black]
              placeholder:text-gray-700
              focus:outline-none
              hover:bg-gray-100
            "
          />

          {/* Password */}
          <input
            type="password"
            required
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-label="Password"
            className="
              w-[20vw] max-w-[320px]
              text-lg px-4 py-3
              border-4 border-black rounded-[3rem]
              shadow-[0_5px_0_black]
              placeholder:text-gray-700
              focus:outline-none
              hover:bg-gray-100
            "
          />

          {/* Forgot password link */}
          <div className="flex justify-center">
            <a href="#" className="text-black hover:underline text-base">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="
              w-full max-w-[320px]
              px-4 py-3
              text-lg font-medium
              bg-blue-600 text-white
              rounded-xl
              shadow-md
              hover:bg-blue-700
              transition
            "
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
