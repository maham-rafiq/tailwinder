import React from 'react';
import { ChevronRight, Play, Globe, Laptop, Layout, BarChart3 } from 'lucide-react';

const App = () => {
  return (
    <div className="font-sans text-[#1D2128] bg-white antialiased">
      
      {/* --- NAVBAR (Screen 3) --- */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-100 max-w-7xl mx-auto">
        <div className="flex space-x-6 text-[13px] font-medium text-gray-500">
          <a href="#" className="hover:text-[#00BAE5]">Features</a>
          <a href="#" className="hover:text-[#00BAE5]">Pricing</a>
          <a href="#" className="hover:text-[#00BAE5]">Testimonials</a>
          <a href="#" className="hover:text-[#00BAE5]">Resources</a>
        </div>
        
        <div className="flex items-center space-x-2 cursor-pointer">
          <img src={`https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/circle-B7iuc36C.png`} className="w-20 h-20 flex items-center justify-center"/>
           
        </div>

        <div className="flex items-center space-x-6">
          <a href="#" className="text-[13px] font-medium text-gray-500">Company</a>
          <a href="#" className="text-[13px] font-medium text-gray-500">Contact</a>
          <button className="text-[13px] font-semibold text-[#00BAE5] border border-[#00BAE5] px-5 py-2 rounded hover:bg-cyan-50 transition">
            Login
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION (Screen 3) --- */}
      <section className="text-center py-24 px-4 bg-gradient-to-b from-white to-[#F8FDFF]">
        <h1 className="text-5xl md:text-6xl font-bold max-w-4xl mx-auto leading-[1.15] tracking-tight">
          A powerful online engagement tool that’s intuitive and simple to use.
        </h1>
        <p className="mt-8 text-[#67717E] max-w-xl mx-auto text-lg">
          With stellar one-click reports and unmatched support, see how Circle will make a difference in your business.
        </p>
        <button className="mt-10 bg-[#00BAE5] text-white px-8 py-4 rounded font-bold text-sm flex items-center mx-auto hover:bg-[#00a3cc] transition">
          Get started free <ChevronRight size={18} className="ml-1" />
        </button>
        
{/* --- UPDATED HERO IMAGES (Alag alag images ke saath) --- */}
<div className="image relative flex justify-center mt-6 lg:mt-0">
    <img src={`https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/Mask%20group-B2ZX_qog.png`} alt="" className='w-full max-w-[700px] object-contain' />
  </div>
  
     </section>

      {/* --- AWARDS GRID (Screen 2) --- */}
<section className="py-20 max-w-5xl mx-auto px-6 text-center">
  <p className="text-[#00BAE5] text-[11px] font-bold uppercase tracking-widest mb-3">Awards</p>
  <h2 className="text-2xl font-bold mb-12">An <span className="text-[#00BAE5]">award winning</span> platform, loved by customers.</h2>
  
  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
    {[
      { 
        color: 'bg-red-50', 
        label: 'Market leader across 18 categories', 
        imgSrc: 'https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/card1-ouJubhW7.png' 
      },
      { 
        color: 'bg-purple-50', 
        label: 'Most loved SaaS tool in 2021', 
        imgSrc: 'https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/card2-DmqUkbXL.png' 
      },
      { 
        color: 'bg-blue-50', 
        label: 'Category leader in 2022', 
        imgSrc: 'https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/card3-DOqfxOXU.png' 
      },
      { 
        color: 'bg-indigo-50', 
        label: 'Most recommended tool in 2021', 
        imgSrc: 'https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/card4-DWvYJkQC.png' 
      },
      { 
        color: 'bg-yellow-50', 
        label: 'Champion in survey tool 2022', 
        imgSrc: 'https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/card5-DOVaizN2.png' 
      },
      { 
        color: 'bg-orange-50', 
        label: 'Top performer spring 2021', 
        imgSrc: 'https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/card6-ywoPid6f.png' 
      }
    ].map((item, idx) => (
      <div key={idx} className={`${item.color} p-8 rounded-sm flex flex-col items-center justify-center border border-transparent hover:border-gray-200 transition`}>
        {/* Yahan 'LOGO' ki jagah <img> tag use kiya hai */}
        <div className="w-16 h-16 mb-4 flex items-center justify-center">
          <img 
            src={item.imgSrc} 
            alt={item.label} 
            className="w-full h-full object-contain" 
            onError={(e) => { e.target.src = 'https://via.placeholder.com/60'; }} // Agar link break ho toh placeholder dikhe
          />
        </div>
        <p className="text-[13px] font-bold text-[#1D2128] leading-snug">{item.label}</p>
      </div>
    ))}
  </div>
</section>

      {/* --- FEATURES TAB SECTION (Screen 2 middle) --- */}
      <section className="py-20 bg-[#F0FBFF]">
        <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-10">
                <p className="text-[#00BAE5] text-[11px] font-bold uppercase mb-2">Built for people</p>
                <h2 className="text-3xl font-bold">Easy <span className="font-normal text-gray-400 text-2xl">for beginners.</span> Powerful <span className="font-normal text-gray-400 text-2xl">for experts.</span></h2>
            </div>
            <div className="flex justify-center space-x-12 border-b border-gray-200 mb-12">
                {['Create', 'Distribute', 'Collect', 'Analyze'].map((tab, i) => (
                    <button key={tab} className={`pb-4 text-sm font-bold ${i === 0 ? 'text-[#00BAE5] border-b-2 border-[#00BAE5]' : 'text-gray-400'}`}>
                        {tab}
                    </button>
                ))}
            </div>
            <div className="flex flex-col md:flex-row items-center gap-16">
                <div className="md:w-1/2 space-y-6">
                    <h3 className="text-3xl font-bold">Create</h3>
                    <p className="font-bold text-gray-700">Advanced research software</p>
                    <p className="text-[#67717E] leading-relaxed">Ask the right questions and get the answers you need with the most secure and collaborative survey platform on the market.</p>
                    <button className="bg-[#00BAE5] text-white px-6 py-2 rounded text-sm font-bold">Get started for free</button>
                </div>
                <div className="md:w-1/2 rounded-lg overflow-hidden shadow-2xl">
                    <img src="https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/create-BBeWqDup.png" alt="App Preview" />
                </div>
            </div>
        </div>
      </section>

      {/* --- TESTIMONIALS SECTION (Screen 2 Bottom) --- */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <p className="text-[#00BAE5] text-xs font-bold uppercase tracking-widest mb-4">Testimonials</p>
            <h2 className="text-4xl font-bold text-[#1D2128] mb-8 leading-tight">
              See how customers drive impact
            </h2>
            <button className="bg-[#00BAE5] text-white px-6 py-3 rounded font-bold text-sm shadow-md hover:bg-[#00a3cc] transition">
              See case studies
            </button>
          </div>
          <div className="md:w-1/2 relative">
            <img 
              src="https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/girl-CCPJ7qPm.png" 
              className="rounded-lg shadow-2xl w-full" 
              alt="Testimonial" 
            />
            {/* PayPal Overlay Card */}
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-lg shadow-xl max-w-xs border border-gray-100 hidden md:block">
              <div className="flex items-center mb-4">
                <span className="text-blue-700 font-bold text-xl italic">Pay<span className="text-blue-500">Pal</span></span>
              </div>
              <p className="text-gray-600 text-sm italic mb-4">
                "I used to have a bunch of different tools I had to pay for, with Circle you get everything in one bundle."
              </p>
              <h4 className="font-bold text-[#1D2128] text-sm">Michel Dedrick</h4>
              <p className="text-gray-400 text-xs">Senior Conversion Optimizer</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SOLUTION SECTION (Looking for a solution?) --- */}
      <section className="py-24 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold text-[#1D2128] leading-tight mb-6">
            Looking for a <span className="text-[#00BAE5]">solution</span> for your business?
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Check out Sogolytics enterprise feedback and experience management platform.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#00BAE5] text-white px-8 py-3 rounded font-bold text-sm uppercase tracking-wider">
              Learn More
            </button>
            <button className="border-2 border-[#00BAE5] text-[#00BAE5] px-8 py-3 rounded font-bold text-sm uppercase tracking-wider hover:bg-cyan-50">
              Schedule a consultation
            </button>
          </div>
        </div>
        <div className="md:w-1/2">
          <img 
            src="https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/computer-DT0jT0mJ.png" 
            className="w-full h-auto rounded-xl shadow-lg" 
            alt="Business Solution" 
          />
        </div>
      </section>

      {/* --- RESOURCES / STAY IN THE KNOW (Grid Section) --- */}
      {/* --- STAY IN THE KNOW (Single Line Fix) --- */}
<section className="bg-[#F9FDFF] py-20 px-4">
  <div className="max-w-[1200px] mx-auto text-center">
    <p className="text-[#00BAE5] text-[10px] font-bold uppercase tracking-[0.2em] mb-3">Resources</p>
    <h2 className="text-4xl font-bold text-[#1D2128] mb-12">
      Stay in the <span className="italic font-light text-gray-400">know</span>
    </h2>
    
    {/* Sabse zaroori: Ye ek hi parent div hona chahiye saare cards ke liye */}
    <div className="flex flex-row flex-nowrap justify-center gap-4 lg:gap-8 overflow-x-auto pb-4">
      
      {/* Card 1 */}
      <div className="bg-white rounded-md overflow-hidden border border-gray-100 flex flex-col shadow-sm min-w-[300px] md:w-1/3 text-left">
        <img src="https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/women-fl2tHcDK.png" className="h-48 w-full object-cover" alt="R1" />
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="font-bold text-[16px] text-[#1D2128] mb-3">Excepteur sint occaecat cupidatat non proident</h3>
          <p className="text-[12px] text-gray-500 mb-6 flex-grow">Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.</p>
          <button className="bg-[#00BAE5] text-white py-2 px-6 text-[10px] font-bold uppercase rounded-sm w-fit">Read more</button>
        </div>
      </div>

      {/* Card 2 */}
      <div className="bg-white rounded-md overflow-hidden border border-gray-100 flex flex-col shadow-sm min-w-[300px] md:w-1/3 text-left">
        <img src="https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/footbal-CZ4ad8Sb.png" className="h-48 w-full object-cover" alt="R2" />
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="font-bold text-[16px] text-[#1D2128] mb-3">Quis nostrum exercitationem ullam corporis suscipit</h3>
          <p className="text-[12px] text-gray-500 mb-6 flex-grow">Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit.</p>
          <button className="bg-[#00BAE5] text-white py-2 px-6 text-[10px] font-bold uppercase rounded-sm w-fit">Read more</button>
        </div>
      </div>

      {/* Card 3 */}
      <div className="bg-white rounded-md overflow-hidden border border-gray-100 flex flex-col shadow-sm min-w-[300px] md:w-1/3 text-left">
        <img src="https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/lady-DO6sp2g6.png" className="h-48 w-full object-cover" alt="R3" />
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="font-bold text-[16px] text-[#1D2128] mb-3">Lorem ipsum dolor sit amet, consectetur adipiscing elit</h3>
          <p className="text-[12px] text-gray-500 mb-6 flex-grow">Coluptatem accusantium doloremque laudantium, totam rem aperiam.</p>
          <button className="bg-[#00BAE5] text-white py-2 px-6 text-[10px] font-bold uppercase rounded-sm w-fit">Read more</button>
        </div>
      </div>

    </div>
  </div>
</section>
      {/* --- DARK FOOTER (Screen 1 Bottom) --- */}
     {/* --- DARK FOOTER (Responsive & Full-Width) --- */}
      <footer className="bg-[#1D2128] text-white pt-24 pb-12 w-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          
          {/* Main Grid: Mobile par 2 columns, Desktop par 5 */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-y-12 gap-x-8 mb-20">
            
            {/* Logo and Info Section (Takes 2 cols on desktop) */}
            <div className="col-span-2 md:col-span-2">
              <div className="text-3xl font-bold flex items-center mb-8">circle</div>
              <div className="flex items-center space-x-4">
                {/* USA Flag Placeholder */}
                <div className="w-10 h-6 bg-blue-900 relative overflow-hidden rounded-sm flex-shrink-0">
                  <div className="bg-red-600 h-full w-full flex flex-col justify-between">
                    {[...Array(5)].map((_, i) => <div key={i} className="h-px bg-white w-full"></div>)}
                  </div>
                  <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-blue-900 p-0.5 grid grid-cols-3 gap-0.5">
                    {[...Array(6)].map((_, i) => <div key={i} className="w-0.5 h-0.5 bg-white rounded-full"></div>)}
                  </div>
                </div>
                <img src="https://tailwind-landing-pageeeeeeeeeeeeeee.vercel.app/assets/map-D5rIjVLY.png" alt="" />
                <p className="text-[12px] text-gray-400 italic leading-snug">
                  Made with lots of ❤️ in San Francisco
                </p>
              </div>
            </div>
            
            {/* Products Column */}
            <div className="col-span-1">
              <h4 className="font-bold text-[13px] mb-6 text-gray-200 uppercase tracking-widest">Products</h4>
              <ul className="text-[13px] text-gray-500 space-y-4 font-medium">
                <li className="hover:text-white cursor-pointer transition">Delta</li>
                <li className="hover:text-white cursor-pointer transition">Sigma</li>
                <li className="hover:text-white cursor-pointer transition">Zeta</li>
                <li className="hover:text-white cursor-pointer transition">Alpha</li>
                <li className="hover:text-white cursor-pointer transition">Acumen</li>
              </ul>
            </div>

            {/* Resources Column */}
            <div className="col-span-1">
              <h4 className="font-bold text-[13px] mb-6 text-gray-200 uppercase tracking-widest">Resources</h4>
              <ul className="text-[13px] text-gray-500 space-y-4 font-medium">
                <li className="hover:text-white cursor-pointer transition">Help</li>
                <li className="hover:text-white cursor-pointer transition">Training Videos</li>
                <li className="hover:text-white cursor-pointer transition">Webinars</li>
                <li className="hover:text-white cursor-pointer transition">Request a Demo</li>
                <li className="hover:text-white cursor-pointer transition">Create Surveys</li>
                <li className="hover:text-white cursor-pointer transition">Quiz Maker</li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-bold text-[13px] mb-6 text-gray-200 uppercase tracking-widest">Company</h4>
              <ul className="text-[13px] text-gray-500 space-y-4 font-medium">
                <li className="hover:text-white cursor-pointer transition">About Us</li>
                <li className="hover:text-white cursor-pointer transition">Careers</li>
                <li className="hover:text-white cursor-pointer transition">Team</li>
                <li className="hover:text-white cursor-pointer transition">Contact Us</li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Copyright Bar: Responsive flex (Column on mobile, Row on desktop) */}
          <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-500 font-medium gap-6">
            <p className="text-center md:text-left">Copyright © 2022 Circle. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              <a href="#" className="hover:text-white transition whitespace-nowrap">Privacy Policy</a>
              <a href="#" className="hover:text-white transition whitespace-nowrap">Data & Security</a>
              <a href="#" className="hover:text-white transition whitespace-nowrap">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;