import { LuBrain } from "react-icons/lu";
import { FaRegEdit } from "react-icons/fa";
import { IoCodeSlashSharp } from "react-icons/io5";


function Caroussel(params) {
    return(
        <div className=" absolute top-350 flex w-[80vw] h-30 bg-white shadow-black shadow-2xl rounded-2xl z-10">
            <div className="flex justify-center items-center w-[20%]">
                <h1 className="text-gray-500">HOW I WORK</h1>
            </div>
            <div className="flex gap-5 w-[80%] ">
                <div className="flex gap-5 justify-center items-center  ">
                <div className="text-4xl rounded-2xl bg-[#E7E8EC] w-20 h-15 flex justify-center items-center"><LuBrain  /></div>
                <div>
                    <p className="text-gray-500">01</p>
                    <h1 className="text-2xl">Think</h1>
                    <p className="text-gray-400">Understand the problem and research solution</p>
                </div>
            </div>
             <div className="flex gap-5 justify-center items-center">
                <div className="text-4xl rounded-2xl bg-[#E7E8EC] w-20 h-15 flex justify-center items-center"><FaRegEdit /></div>
                <div>
                    <p className="text-gray-500">02</p>
                    <h1 className="text-2xl">Design</h1>
                    <p className="text-gray-400">plan,structureand design the best user experience.</p>
                </div>
            </div>
             <div className="flex gap-5 justify-center items-center">
                <div className="text-4xl rounded-2xl bg-[#E7E8EC] w-20 h-15 flex justify-center items-center"><IoCodeSlashSharp /></div>
                <div>
                    <p className="text-gray-500">03</p>
                    <h1 className="text-2xl">Build</h1>
                    <p className="text-gray-400">Write clean code and build scalable application</p>
                </div>
            </div>
            </div>
            
        </div>
    )
}
export default Caroussel