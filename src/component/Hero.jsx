//1. Hero Section


export default function Herosection(props) {
  const[variable ,setvariable] = usestate(0);
  console.log("count is",count);
   console.log("count is",setcount);
  return(
    <section className="bg-slate-900 font-bold p-20 text-center" >
      <h1 className=" text-white text-5xl mb-4">HeroSection</h1>
      <p className="text-slate-300 text-xl ">AI Overview   
        In design and web development, the standard "info" (information) color is typically a shade of 
        bright sky blue.
         It is commonly used for user notifications, tips, and informational alerts
         name:{props.name}</p>
    </section>

   
  );
};
  