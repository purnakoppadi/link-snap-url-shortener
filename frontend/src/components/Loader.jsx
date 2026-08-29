import React from "react";
import { Hourglass } from "react-loader-spinner";

const Loader = () => {
  return (
                 <div className="min-h-[calc(450px-140px)] flex justify-center items-center w-full h-[450px">
     
                   <div className="flex flex-col items-center gap-1">
     
                     <Hourglass
                       visible={true}
                       height="65"
                       width="65"
                       ariaLabel="hourglass-loading"
                       wrapperStyle={{}}
                       wrapperClass=""
                       colors={["#306cce", "#72a1ed"]}
                     />
     
                     <p className="text-slate-700">
                       Please Wait...
                     </p>
     
                   </div>
     
                 </div>
   
  );
};

export default Loader;
