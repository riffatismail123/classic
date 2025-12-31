import React from 'react'

const Page = () => {
  return (
    
        <div  className="relative min-h-screen w-full bg-[url('/1.jfif')] bg-cover bg-center bg-no-repeat flex items-center justify-center" >
      <img src="/1.jfif" alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-40"/>

      <div className="relative bg-white p-6 rounded-xl text-center max-w-sm">
        
      <img src="/riffat-2.jpeg"alt=""
          className="w-24 h-24 rounded-full mx-auto mb-4"/>

        <p className="text-justify font-bold">
          Turning complexity into clarity, one solution at a time.

          We build the tools that build tomorrow.
        </p>

        <div className="mt-2 font-bold">
          <div className="text-sky-800">Riffat Ismail</div>
          <div className="text-slate-600">Staff Engineer, AI PAIB</div>
        </div>

      </div>
    </div>
  );
};

export default Page;

