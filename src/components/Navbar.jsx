import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
function Navbar() {
    return (
        <div className=" absolute top-10 left-40 z-20  bg-[#98979727] flex items-center justify-between px-4  w-300 h-15   border border-white/20 rounded-full  ">
            <div className=" w-[15%] text-gray-500"><span className="text-xl text-black">.</span> a<span className="text-xl text-[#ffffff98]">ymen</span></div>
            <div className="flex justify-center gap-5 items-center w-[50%] font-light text-xl">
                <h1 className=""> Home</h1>
                <h1>About </h1>
                <h1>Project</h1>
                <h1>Services</h1>
                <h1>contact</h1>
            </div>
            <div className="flex justify-center gap-5 items-center w-[15%] text-white ">
                <FaGithub className=" w-6 h-6 hover:text-black" />
                <FaInstagram className=" w-6 h-6 hover:text-[#e9497c]"/>
                <FaLinkedin className=" w-6 h-6 hover:text-[#0b0ba9e9]" />

            </div>
        </div>
    )
}
export default Navbar
// import Navbar from "../components/Navbar"

// function Home() {
//     return(
//        <div className=" relative flex flex-col justify-center items-center  ">
//          <Navbar/>
//          <div className=" h-screen w-screen bg-gradient-to-b from-black via-[#0b0f19]/80 via-[#0b0f19] to-[#a9aaab] flex flex-col justify-center items-center ">
//             <div className="w-[80vw]  flex justify-center items-center">
//              <h1 className="text-9xl  w-[100%] text-[180px] text-[#7C7C7C]">Hi!  <span>I'M AYMEN</span></h1>
//             </div>
//             <div className="mt-6 flex justify-start gap-4  w-[78vw]">
//             <button className="px-5 py-2 border border-white/30 rounded-lg hover:bg-white/10">
//               Contact
//             </button>

//             <button className="px-5 py-2 border border-white/30 rounded-lg hover:bg-white/10">
//               Works
//             </button>
//           </div>
//          </div>
//    </div>
//     )
// }
// export default Home

