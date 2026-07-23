// 5. Skills Section
export default function SkillsSection  () {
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
