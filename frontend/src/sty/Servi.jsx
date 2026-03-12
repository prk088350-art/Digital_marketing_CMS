import React from "react";

const services = [
  {
    title: "Digital Marketing",
    desc: "Accelerate your growth with data-driven strategies including SEO, PPC, and content marketing designed to boost visibility.",
  },
  {
    title: "Website Design",
    desc: "Create stunning, high-performance websites that capture your brand essence and convert visitors into loyal customers.",
  },
  {
    title: "E-Commerce Management",
    desc: "Optimize your online store operations on Amazon, Flipkart, and Shopify to increase conversions and scale revenue effectively.",
  },
  {
    title: "Branding & Design",
    desc: "Build a distinctive visual identity with professional logo design and brand guidelines that resonate with your target audience.",
  },
  {
    title: "E-Commerce Management",
    desc: "Optimize your online store operations on Amazon, Flipkart, and Shopify to increase conversions and scale revenue effectively.",
  },
  {
    title: "Branding & Design",
    desc: "Build a distinctive visual identity with professional logo design and brand guidelines that resonate with your target audience.",
  },
  {
    title: "E-Commerce Management",
    desc: "Optimize your online store operations on Amazon, Flipkart, and Shopify to increase conversions and scale revenue effectively.",
  },
  {
    title: "Branding & Design",
    desc: "Build a distinctive visual identity with professional logo design and brand guidelines that resonate with your target audience.",
  },
  
];

const Servi = () => {
  return (
    <section className="bg-[#061B2E] text-white py-20">
      <div className="max-w-full mx-auto px-10">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Comprehensive <span className="text-[#a3e635]">Digital Services</span>
          </h2>
          <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
            We offer a full spectrum of digital solutions designed to help your
            business grow, innovate, and dominate in the modern marketplace.
          </p>
        </div>

        {/* Cards */}
        <div className="overflow-x-auto hide-scrollbar">
        <div className="flex min-w-900 gap-8 ">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#0B2540] min-h-100 border border-[#1E3A5F] rounded-2xl p-8 flex flex-col h-full hover:border-[#a3e635] transition bg-[url(https://picsum.photos/id/1018/1600/900)] bg-cover bg-center bg-no-repeat"
            >
                <div className="h-10 w-10 border rounded mb-3">
                    <img src="../public/vite.svg" alt="" />
                </div>
              <h3 className="text-xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-300 mb-6">
                {service.desc}
              </p>

              {/* Button pushed to bottom */}
              <button className="mt-auto border border-[#a3e635]  text-white px-4 py-2 rounded-lg hover:bg-[#a3e635]  hover:text-white transition">
                Learn More →
              </button>
            </div>
          ))}
        </div>
        </div>

      </div>
    </section>
  );
};

export default Servi;