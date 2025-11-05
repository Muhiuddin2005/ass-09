import React from 'react';
import useTree from '../hooks/useTree';
import { NavLink } from 'react-router';

const Plants = () => {
    const {trees,loading}=useTree();
    if (loading) return <div className="text-center min-h-screen w-full flex items-center justify-center">
    Loading plant...</div>;
    return (
        <div className="mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {trees.map((plant) => (
          <div
            key={plant.plantId}
            className="bg-white rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={`${plant.image}`}
              alt={plant.plantName}
              className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h2 className="text-xl font-semibold text-green-800">
                {plant.plantName}
              </h2>
              <p className="text-gray-600 mt-1">${plant.price}</p>
              <div className="flex items-center mt-2">
                <span className="text-gray-600">{plant.rating}</span>
              </div>
              <NavLink to={`/details/${plant.plantId}`} className="btn mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors duration-300">
                View Details
              </NavLink>
            </div>
          </div>
        ))}
      </div>
    </div>
    );
};

export default Plants;