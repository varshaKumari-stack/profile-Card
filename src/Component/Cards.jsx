import React from "react";

const Cards = (data) => {
  return (
    <div className="w-80  bg-gray-100 rounded ">
      <div className="flex justify-between items-center p-2 border-b-gray-200 border-b-2">
        {data.avail ? (
          <h1 className="bg-green-700 text-white p-1 rounded-xl hover:bg-green-900 hover:rounded transition-colors duration-300">
            Available
          </h1>
        ) : (
          <h1 className="bg-white "></h1>
        )}
        <h2 className="text-xl font-medium text-gray-400">{data.workHour}</h2>
      </div>
      <div className="flex justify-center p-2 overflow-hidden">
        <img
          src={data.profileImage}
          className="w-30 h-30 rounded-full object-cover object-center shadow-md ring-4 ring-gray-300"
        />
      </div>
      <div className="text-center">
        <h1 className="text-3xl font-bold font-[text] text-[#222]">
          {data.fullName}
        </h1>
        <h2 className="font-[name] text-md text-cyan-500 text-2xl whitespace-nowrap">
          {data.designation}
        </h2>
        <h3 className="text-neutral-500 text-md font-bold font-[occu]  ">
          {data.occupation}
        </h3>
      </div>
      <div className="flex text-nowrap p-4 gap-3 justify-center items-center">
        {data.skills.map((skills, i) => (
          <span
            key={i}
            className="bg-gray-200 text-gray-700 text-[0.76em] font-bold  font-[arr] px-2 py-3 rounded hover:bg-gray-300 hover:text-red-700 duration-300 transition-all "
          >
            {skills}
          </span>
        ))}
        <p className="bg-blue-500 p-2 text-center text-white rounded-full w-10 h-10 font-[text] font-bold tracking-[0.1em]  ">
          {Math.floor(1+(Math.random() * 5))}+
        </p>
      </div>
      <p className="text-center text-xl p-1 font-bold text-gray-500 font-[text]">
        {data.description}
      </p>
      <div className="group hover:bg-cyan-500 h-10  ">
        {/* ABOVE DIV */}
        <div className="border-b-2 border-b-gray-400 w-12 mx-auto  my-2 group-hover:bg-cyan-500 transition-colors duration-300"></div>

        {/* PROFILE DIV */}
        <div className="group-hover:bg-cyan-500 transition-colors duration-300 overflow-hidden h-full cursor-pointer rounded-lg">
          <p className="text-center font-[occu] text-gray-500  group-hover:text-white group-hover:bg-cyan-500">
            Profile
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cards;
