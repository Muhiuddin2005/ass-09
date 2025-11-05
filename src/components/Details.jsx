import React from 'react';
import { useParams } from 'react-router';
import useTree from '../hooks/useTree';
import { toast } from 'react-toastify';

const Details = () => {
     const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    if (!name || !email) {
      toast.error("Please enter both name and email!");
      return;
    }
    toast.success("Consultation booked successfully!");
    e.target.reset();
  };
    const { loading,  trees } = useTree();
  const { id } = useParams();
  if (loading) return <div className="text-center min-h-screen w-full flex items-center justify-center">
    Loading plant details...</div>;
  const plant = trees.find(tree => tree.plantId === parseInt(id));

    return (
          <div className="bg-green-50 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg">
        <img
          src={plant.image}
          alt={plant.plantName}
          className="w-full h-96"
        />
        <div className="p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold text-green-800 mb-4">{plant.plantName}</h2>
            <p className="mb-4">{plant.description}</p>
            <p className="mb-1">
              <span className="font-semibold">Category:</span> {plant.category}
            </p>
            <p className="mb-1">
              <span className="font-semibold">Care Level:</span> {plant.careLevel}
            </p>
            <p className="mb-1">
              <span className="font-semibold">Stock Available:</span> {plant.availableStock}
            </p>
          </div>

          <div className="mt-6">
            <p className="text-2xl font-bold mb-2">${plant.price}</p>
            <p className="font-semibold">
              {plant.rating} / 5
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-center my-20">
        <h2 className="text-3xl font-bold text-green-800 mb-6">
          Book Consultation
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            className="bg-green-600 text-white py-3 rounded-lg cursor-pointer hover:bg-green-700"
          >
            Book Now
          </button>
        </form>
      </div>
        </div>
    );
};

export default Details;