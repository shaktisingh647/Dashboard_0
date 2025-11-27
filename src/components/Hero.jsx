import csx from "../assets/4-OIP-Highlights-CSX-Train.jpg"

const Hero = () =>{
 return(
    <div className="relative w-full h-[320px] overflow-hidden">
     <img src={csx} alt="CSX Train" className="absolute w-full h-full"/>

     <div className="absolute flex flex-col justify-center items-center w-full h-full">
       <h1 className="text-3xl text-white font-bold">How can we help?</h1>
       <input type="text" name="" id="" placeholder="Search" className="bg-white md:w-[800px] sm:w-[300px] rounded-3xl p-2 text-2xl text-white"/>
     </div>
    </div>
 )
}

export default Hero;