import Bird from "../components/bird";
import Spline from "@splinetool/react-spline"


function About() {
  return (
    <section className="relative w-full py-24 bg-linear-to-b from-[#F2F1F3] via-gray-300 to-gray-500 overflow-hidden">
      {/* subtle background */}
      <div className="absolute -right-25 top-1/2 -translate-y-1/2 w-100 h-100 rounded-full bg-white opacity-60 shadow-inner"></div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT (IMAGE) */}
        <div className="relative flex justify-center">

          {/* image */}
          <div className="w-[320px] h-105 rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/images/profile.jpg" 
              alt="me"
              className="w-full h-full object-cover"
            />
          </div>

          {/* small badge */}
          <div className="absolute -bottom-5 left-5 bg-white px-5 py-3 rounded-xl shadow">
            <p className="text-sm text-gray-400">Based in</p>
            <h4 className="font-bold text-gray-900">Morocco</h4>
          </div>

        </div>

        {/* RIGHT (INFO) */}
        <div>

          <p className="text-gray-400 uppercase tracking-widest mb-3">
            About Me
          </p>

          <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            I'm a Passionate <br />
            Web Developer
          </h2>

          <p className="text-gray-500 mb-6 leading-relaxed">
            I am a motivated developer who loves building modern and responsive
            web applications. I focus on clean code, performance, and user
            experience.
          </p>

          <p className="text-gray-500 mb-8 leading-relaxed">
            I enjoy learning new technologies and turning ideas into real
            projects that solve problems.
          </p>

          {/* info list */}
          <div className="grid grid-cols-2 gap-4 mb-8 text-gray-600">
            <p><span className="font-semibold ">Name:</span> AYMEN CHAKIR</p>
            <p><span className="font-semibold">Age:</span> 20</p>
            <p><span className="font-semibold">Email:</span> aymanim88@email.com</p>
            <p><span className="font-semibold">Freelance:</span> Available</p>
          </div>

          {/* button */}
          <button className="px-6 py-3 bg-black text-white rounded-full hover:opacity-80 transition">
            Download CV
          </button>

        </div>

      </div>
    </section>
  );
}

export default About;


















































// import Spline from "@splinetool/react-spline";

// function About() {
//   return (
//     <section className="relative w-full h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 overflow-hidden flex items-center">

//       {/* RIGHT SIDE (robot + background) */}
//       <div className="absolute right-0 top-0 w-[50%] h-full">

//         {/* circle */}
//         <div className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white shadow-inner opacity-70"></div>

//         {/* dots */}
//         <div className="absolute right-[250px] top-[150px] grid grid-cols-6 gap-2 opacity-30">
//           {[...Array(30)].map((_, i) => (
//             <div key={i} className="w-1 h-1 bg-gray-400 rounded-full"></div>
//           ))}
//         </div>

//         {/* robot */}
//         <Spline scene="https://prod.spline.design/PiAemhs-6vgRgIWX/scene.splinecode" />
//       </div>

//       {/* LEFT SIDE (text) */}
//       <div className="w-[50%] px-20 z-10">

//         <p className="text-gray-400 uppercase tracking-widest mb-3">
//           About Me
//         </p>

//         <h2 className="text-6xl font-bold text-gray-900 leading-tight">
//           Creative <br />
//           Developer
//         </h2>

//         <h3 className="text-5xl font-bold text-gray-300 mb-6">
//           & Problem Solver
//         </h3>

//         <p className="text-gray-500 mb-8 max-w-lg">
//           I build modern, responsive, and high-performance web applications.
//           My focus is on creating smooth user experiences with clean and
//           minimal design.
//         </p>

//         {/* buttons */}
//         <div className="flex gap-4">
//           <button className="px-6 py-3 bg-black text-white rounded-full">
//             My Skills →
//           </button>

//           <button className="px-6 py-3 border border-gray-300 rounded-full">
//             Contact Me
//           </button>
//         </div>

//         {/* stats */}
//         <div className="flex gap-10 mt-12 text-gray-700">
//           <div>
//             <h4 className="text-2xl font-bold">3+</h4>
//             <p className="text-sm text-gray-400">Years Exp.</p>
//           </div>

//           <div>
//             <h4 className="text-2xl font-bold">20+</h4>
//             <p className="text-sm text-gray-400">Projects</p>
//           </div>

//           <div>
//             <h4 className="text-2xl font-bold">10+</h4>
//             <p className="text-sm text-gray-400">Clients</p>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default About;