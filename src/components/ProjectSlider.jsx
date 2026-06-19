import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { MapPin, User, Zap } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import gunturImg from '../assets/pdf_images/home_page_2.png';
import hyderabadImg from '../assets/pdf_images/home_page_3.png';
import salemImg from '../assets/pdf_images/home_page_4.png';

export default function ProjectSlider() {
  const projects = [
    {
      capacity: '50 kWp',
      location: 'Guntur',
      state: 'Andhra Pradesh',
      partner: 'Green Secure',
      image: gunturImg,
    },
    {
      capacity: '120 kWp',
      location: 'Hyderabad',
      state: 'Telangana',
      partner: 'Green Secure',
      image: hyderabadImg,
    },
    {
      capacity: '2.7 kW',
      location: 'Salem',
      state: 'Tamil Nadu',
      partner: 'Balaji Renewable Solution Pvt. Ltd.',
      image: salemImg,
    },
  ];

  return (
    <section id="products" className="py-16 bg-slate-50 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-emerald-600">
            🏡 Residential Solar Projects
          </p>
          <h2 className="text-3xl font-extrabold text-brand-blue-900 sm:text-4xl">
            Bringing Solar to Homes Across India
          </h2>
          <p className="text-slate-500">
            Our residential solar installations are helping families embrace clean energy and achieve long-term savings.
          </p>
        </div>

        {/* Swiper Slider */}
        <div className="project-swiper-container pb-10">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={true}
            pagination={{ clickable: true, dynamicBullets: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="px-2 py-4"
          >
            {projects.map((proj, idx) => (
              <SwiperSlide key={idx}>
                <div className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl h-full">
                  
                  {/* Image container */}
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <img
                      src={proj.image}
                      alt={`ReNew Solar Project in ${proj.location}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                      loading="lazy"
                    />
                    {/* Capacity Badge */}
                    <div className="absolute top-4 left-4 rounded-xl bg-brand-emerald-600 px-3.5 py-1.5 text-xs font-black text-white shadow-md flex items-center gap-1">
                      <Zap className="h-3.5 w-3.5 fill-white text-white" />
                      {proj.capacity}
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-6 text-left flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1">
                      <h4 className="text-lg font-black text-brand-blue-900">
                        {proj.location}
                      </h4>
                      <div className="flex items-center gap-1 text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span>{proj.state}</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4 mt-auto">
                      <span className="text-[9px] font-bold text-slate-450 uppercase tracking-widest block">
                        EPC Partner
                      </span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <User className="h-4 w-4 text-brand-emerald-600 shrink-0" />
                        <span className="text-xs font-extrabold text-brand-blue-900 leading-tight">
                          {proj.partner}
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}
