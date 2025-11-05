import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import {Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import useTree from '../hooks/useTree';
import expert1 from '../assets/expert1.jpg';
import expert2 from '../assets/expert2.jpg';
import expert3 from '../assets/expert3.jpg';
import expert4 from '../assets/expert4.jpg';
import { NavLink } from 'react-router';



const Home = () => {
    const {trees,loading}=useTree();
    if (loading) return <div className="text-center min-h-screen w-full flex items-center justify-center">
    Loading plant...</div>;
    const featuredPlant = trees[0];
    const tips = [
    {
      title: '💧 Watering',
      description: 'Water your plants regularly but avoid overwatering. Check soil moisture before watering.',
    },
    {
      title: '☀️ Sunlight',
      description: 'Most indoor plants prefer indirect sunlight. Place them near windows with filtered light.',
    },
    {
      title: '🌱 Fertilizing',
      description: 'Feed your plants with appropriate fertilizers during growing seasons. Reduce feeding in winter.',
    },
  ];
  const experts = [
    {
      name: 'Alice Green',
      specialization: 'Indoor Plants Specialist',
      image: expert1,
    },
    {
      name: 'John Leaf',
      specialization: 'Succulents & Cacti Expert',
      image: expert2,
    },
    {
      name: 'Emma Flora',
      specialization: 'Air Purifying Plants',
      image: expert3,
    },
    {
      name: 'Michael Roots',
      specialization: 'Tropical Plants Specialist',
      image: expert4,
    },
  ];

    return (
        <div>
          <div className="w-full h-screen flex items-center justify-center p-3">
      <Swiper
        modules={[Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        className="w-full max-w-3xl rounded-2xl shadow-xl"
      >
        <SwiperSlide className="flex flex-col items-center justify-center bg-green-50 p-10 text-center">
          <img
            src="https://images.unsplash.com/photo-1604762524889-3e2fcc145683?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=871"
            className="rounded-2xl mb-6 w-full h-64 object-cover shadow-md"
          />
          <h2 className="text-3xl font-bold text-green-800">
            🌱 Grow Green, Live Clean
          </h2>
          <p className="text-green-700 mt-2">
            Nurture nature — it gives life back to you.
          </p>
        </SwiperSlide>
        <SwiperSlide className="flex flex-col items-center justify-center bg-green-50 p-10 text-center">
          <img
            src="https://plus.unsplash.com/premium_photo-1674237294456-5951f18d3f7b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=394"
            className="rounded-2xl mb-6 w-full h-64 object-cover shadow-md"
          />
          <h2 className="text-3xl font-bold text-green-800">
            💧 Water Me Daily
          </h2>
          <p className="text-green-700 mt-2">
            Every drop counts — care makes things grow.
          </p>
        </SwiperSlide>
        <SwiperSlide className="flex flex-col items-center justify-center bg-green-50 p-10 text-center">
          <img
            src="https://plus.unsplash.com/premium_photo-1663945778964-a5946ff7a56e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387"
            className="rounded-2xl mb-6 w-full h-64 object-cover shadow-md"
          />
          <h2 className="text-3xl font-bold text-green-800">
            ☀️ Let the Sunshine In
          </h2>
          <p className="text-green-700 mt-2">
            Light brings life — embrace natural energy.
          </p>
        </SwiperSlide>
      </Swiper>
          </div>
           <div className="mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {trees.slice(0, 3).map((plant) => (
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
    <section className="bg-green-50 py-12 px-6">
      <h2 className="text-3xl font-bold text-green-800 text-center mb-8">Plant Care Tips</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
        {tips.map((tip, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-xl font-semibold text-green-700 mb-2">{tip.title}</h3>
            <p className="text-gray-600">{tip.description}</p>
          </div>
        ))}
      </div>
      <h2 className="text-3xl font-bold text-green-800 text-center mb-8">
        Meet Our Green Experts
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {experts.map((expert, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
          >
            <img
              src={expert.image}
              alt={expert.name}
              className="w-32 h-32 object-cover rounded-full mb-4 shadow-md"
            />
            <h3 className="text-xl font-semibold text-green-700">{expert.name}</h3>
            <p className="text-gray-600 mt-1">{expert.specialization}</p>
          </div>
        ))}
      </div>
          <div className="text-3xl flex justify-center items-center mt-30 font-bold text-green-800 mb-8">Plant of the Week</div>
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-6 flex flex-col md:flex-row items-center gap-6">
            <img
              src={featuredPlant.image}
              alt={featuredPlant.plantName}
              className="w-full md:w-1/2 h-64 object-cover rounded-2xl"
            />
            <div className="text-left">
              <h3 className="text-2xl font-semibold text-green-700">
                {featuredPlant.plantName}
              </h3>
              <p className="text-gray-600 mt-2">{featuredPlant.description}</p>
              <p className="mt-4 text-green-800 font-bold text-xl">${featuredPlant.price}</p>
              <NavLink
                to={`/details/${featuredPlant.plantId}`}
                className="inline-block mt-4 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition"
              >
                View Details
              </NavLink>
            </div>
          </div>
        </section>

        </div>
    );
};

export default Home;