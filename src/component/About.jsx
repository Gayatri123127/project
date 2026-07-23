// About Section
export default function AboutSection (){
   const[variable ,setvariable] = usestate(false);
  return(
    <section className="bg-slate-500 font-bold p-20 mt-10 text-center" >
      <h1 className=" text-white text-5xl mb-4">AboutSection</h1>
      <p className="text-slate-1200 text-xl ">AI Overview   
        In design and web development, the standard "info" (information) color is typically a shade of 
        bright sky blue.
         It is commonly used for user notifications, tips, and informational alerts
          <button classname="font-bold text-4xl border-2 rounded-2xl hover:bg-green-400"
            onclick={() => setvisible(isvisible)}>
     show
    </button>
    </p>
    </section>
   

  );
};