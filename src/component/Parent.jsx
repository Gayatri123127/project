import Child from "./Child";

  export default function Parent ({username}){
  return<>
    <div className="text-slate-500 font-bold p-5 m-10 text-left  border-2 border-red-400" >
      <h1 className=" text-black text-2xl ">Gayatri </h1>
      <p className="text-slate-1200 text-xl ">User : {username}</p>
    <Child username={username}/>
    </div></>
  
};