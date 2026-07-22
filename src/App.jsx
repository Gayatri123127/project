import Herosection from "./component/Hero";
import LoginSection from "./component/Login";

// About Section
const AboutSection= ()=>{
  return(
    <section className="bg-slate-500 font-bold p-20 mt-10 text-center" >
      <h1 className=" text-white text-5xl mb-4">AboutSection</h1>
      <p className="text-slate-1200 text-xl ">AI Overview   
        In design and web development, the standard "info" (information) color is typically a shade of 
        bright sky blue.
         It is commonly used for user notifications, tips, and informational alerts</p>
    </section>
  );
};
// Experience Section
const ExperienceSection= ()=>{
  return(
    <section className="bg-orange-300 font-bold p-20 mt-10 text-center" >
      <h1 className=" text-black text-5xl mb-4">AboutSection</h1>
      <p className="text-slate-300 text-xl ">AI Overview   
        In design and web development, the standard "info" (information) color is typically a shade of 
        bright sky blue.
         It is commonly used for user notifications, tips, and informational alerts</p>
    </section>
  );
};


// 4. New Projects Section (Simple layout to show your work)
const ProjectsSection = () => {
  return (
    <section className="bg-white p-10 m-20 text-center border border-gray-200">
      <h2 className="text-3xl font-bold text-gray-900 mb-8"> IETK Collage</h2>

      {/* Container for project cards using Flexbox */}
      <div className="flex flex-wrap justify-center gap-8">
        {/* Project Card 1 */}
        <div className="border border-gray-200 p-6 rounded-lg shadow-sm max-w-sm">
          <h3 className="text-xl font-bold mb-2">Students information</h3>
          <p className="text-gray-600 mb-4">
            An e-commerce web platform for selling spiritual fragrances. Built
            with a custom backend server for seamless transactions.
          </p>
        </div>
        
        {/* Project Card 2 */}
        <div className="border border-gray-200 p-6 rounded-lg shadow-sm max-w-sm">
          <h3 className="text-xl font-bold mb-2">Staff Information</h3>
          <p className="text-gray-600 mb-4">
            An immersive, interactive 3D web portfolio themed around Demon
            Slayer. Built using React, Vite, Tailwind, and React Three Fiber.
          </p>
        </div>
      </div>
    </section>
  );
};
// 5. Skills Section
const SkillsSection = () => {
  return (
    <section className="bg-blue-900 p-10 m-10 py-16 text-center border-b border-gray-200">
      <h2 className="text-3xl font-bold text-white mb-8">My Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        <span className="bg-blue-100 text-blue-800 px-5 py-2 rounded font-bold">
          React
        </span>
        <span className="bg-blue-100 text-blue-800 px-5 py-2 rounded font-bold">
          Tailwind CSS
        </span>
        <span className="bg-blue-100 text-blue-800 px-5 py-2 rounded font-bold">
          Node.js
        </span>
        <span className="bg-blue-100 text-blue-800 px-5 py-2 rounded font-bold">
          MongoDB
        </span>
        <span className="bg-blue-100 text-blue-800 px-5 py-2 rounded font-bold">
          Three.js
        </span>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Herosection/>
      <AboutSection/>
      <ExperienceSection/>
      <LoginSection/>
      <ProjectsSection/>
      <SkillsSection/>
      </div>
    );
  };
      