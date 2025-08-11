import React from "react";

const Editorbtn = ({active}) => {
    const HandleButtonClick=()=>{
        //task to perform
    }
  return (
    <>
      <button onClick={HandleButtonClick} className={`bg-gray-800 min-w-[100px] ${active?"border-t-pink-400 border-t-2":"border-t-0"} border-r-2 border-r-gray-600 outline-0 text-shadow-md text-white py-2 px-4 flex items-center text-center `}>
        <p>hello.js</p>
      </button>
    </>
  );
};

export default Editorbtn;
