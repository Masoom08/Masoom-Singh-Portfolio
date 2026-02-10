import React from "react";

import {educationData} from "../data/educationsData";


const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="relative z-20 py-32 px-6"
    >
     
      {/* ===== Heading (same as Skills) ===== */}
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent">
          Education
        </h2>

        <div className="mt-4 flex justify-center">
          <div className="h-[3px] w-24 rounded-full bg-gradient-to-r from-purple-400 to-white" />
        </div>
      </div>

      {/* ===== Timeline ===== */}
      <div className="relative w-[70%] mx-auto">
        <div className="absolute left-[14px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-400 to-transparent" />

        {educationData.map((item, index) => (
          <div key={index} className="flex mb-10">
            <div className="w-7 flex justify-center">
              <div className="w-2.5 h-2.5 mt-6 rounded-full bg-purple-400" />
            </div>

            <div className="flex-1 rounded-xl bg-white/5 backdrop-blur-md p-6">
              <div className="grid grid-cols-12 gap-4 items-start">
                <h3 className="col-span-6 text-lg font-semibold text-white">
                  {item.degree}
                </h3>

                <div className="col-span-4 text-right text-sm text-gray-300">
                  {item.institute}
                </div>

                <div className="col-span-2 text-right text-sm text-gray-400">
                  {item.year}
                </div>
              </div>

              <p className="mt-3 text-sm text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
