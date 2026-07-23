 import AboutSection from "./component/About";
 import ExperienceSection from "./component/Experience";
 import Herosection from "./component/Hero";
 import LoginSection from "./component/Login";
 import ProjectsSection from "./component/Projects";
 import SkillsSection from "./component/skills";

import Parent from "./component/Parent";


 export default function App() {
   return (
     <div className="min-h-screen bg-gray-100 font-sans">
       <Herosection name="Gayatri" role="Devloper" />
       <AboutSection/>
       <ExperienceSection/>
       <LoginSection/>
       <ProjectsSection/>
       <SkillsSection/>
       </div>
     );
   };
//   export default function Grand(){
//     const username="Gayatri pawar";
//   return<>
//     <div className="text-slate-500 font-bold p-5 m-10 text-left  border-2 border-red-400" >
//       <h1 className=" text-black text-2xl ">Gayatri </h1>
//       <p className="text-slate-900 text-xl ">User:{username}</p>
//       <Parent username={username}/>
//     </div></>
  
// };