import Navbar from "../components/Navbar"
import Robot from "../components/robot"
import Button from "../components/button"
import About from "../components/aboute"
import Left from "../components/leftside"
import Caroussel from "../components/carroussel"

function Home() {
  return (
    <>
    <div className="relative w-full h-screen overflow-hidden bg-cover bg-center bg-[url('../images/bg-robot.png')]">

      <Navbar/>

      <Robot/>
      <Left/>
    </div>
    <div className="flex flex-col bg-[#F3F3F5] justify-center items-center ">
      <Caroussel/>
        <About/>

</div>
</>
  )
}

export default Home