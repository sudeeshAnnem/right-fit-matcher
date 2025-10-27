import React from "react";

export default function CollegeCard({ uni, rank }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition p-4 relative">
      <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
        {rank}
      </div>
      <img
        src={`https://source.unsplash.com/400x200/?university,${encodeURIComponent(uni.name)}`}
        alt={uni.name}
        className="rounded-lg mb-3 w-full h-40 object-cover"
      />
      <h3 className="text-lg font-semibold">{uni.name}</h3>
      <p className="text-sm text-gray-500">{uni.country}</p>
      <div className="flex justify-between items-center mt-3">
        <span className="text-blue-600 font-bold text-lg">
          {uni.admission_probability}%
        </span>
        <button className="text-sm bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition">
          Add to list
        </button>
      </div>
    </div>
  );
}
