import React, { useState, useEffect } from 'react';
import heroImage from '../fikraimgs/Untitled desigززززززn (2).png';
import v2Product1 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM (1).png';
import v2Product2 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (32).png';
import v2Product3 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM (16).jpeg';
import v2Product4 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (18).jpeg';
import nunuProduct1 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM (8).jpeg';
import nunuProduct2 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM (9).jpeg';
import nunuProduct3 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM (10).png';
import quloobProduct1 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.30 AM (1).png';
import quloobProduct2 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.30 AM (2).jpeg';
import quloobProduct3 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.30 AM.jpeg';
import qamarProduct1 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (16).jpeg';
import qamarProduct2 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (17).jpeg';
import qamarProduct3 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM (6).jpeg';
import qamarProduct4 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM (3).jpeg';
import qamarProduct5 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM (17).png';
import qamarProduct6 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM (17).jpeg';
import qamarProduct7 from '../fikraimgs/WhatsApp Image 2026-06-22ىى at 1.59.34 AM (17).png';
import jawaherProduct1 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (6).png';
import jawaherProduct2 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (7).jpeg';
import labaleeboProduct1 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (11).jpeg';
import labaleeboProduct2 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (12).jpeg';
import nojoomProduct1 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (33).jpeg';
import nojoomProduct2 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.34 AM.png';
import bambooProduct from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (27).jpeg';
import tamaraProduct from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (26).jpeg';
import morjanProduct1 from '../fikraimgs/WhatsApp Image 2026-06-22 at 1.59.33 AM (29).jpeg';
import morjanProduct2 from '../fikraimgs/WhatsApp Image 2026-06-29 at 1.04.33 AM.png';
import morjanProduct3 from '../fikraimgs/WhatsApp Imaنge 2026-06-29 at 1.04.33 AM.jpeg';
import zadProduct1 from '../fikraimgs/imaممge.png';

function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-[#573720] font-sans text-brand-light flex flex-col items-center relative">
      


      {/* Hero Section */}
      <section className="w-full bg-[#573720] overflow-hidden">
        <img 
          src={heroImage} 
          alt="Hero Background" 
          className="w-full h-auto block"
        />
      </section>


      {/* Products Section */}
      <section className="w-full bg-[#573720] py-16 flex flex-col items-center">
        <h2 className="text-5xl md:text-6xl text-brand-light mb-16" style={{ fontFamily: 'var(--font-arabic-logo)' }}>منتجات فكرة</h2>
        
        {/* Brand V.2 */}
        <div className="w-full max-w-6xl px-6 mb-8">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2">V.2</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            
            {/* Card 1 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={v2Product2} alt="V.2 Product 1" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت سادة</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 6 علبة في الكرتونة</p>
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 12 باكو في العلبة</p>
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 12 قطعة في الباكو</p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">65 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={v2Product1} alt="V.2 Product 2" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت جوز هند</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 6 علبة في الكرتونة</p>
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 12 باكو في العلبة</p>
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 12 قطعة في الباكو</p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">65 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={v2Product3} alt="V.2 Product 3" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت الحبه الكامله</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 6 علبة في الكرتونة</p>
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 12 باكو في العلبة</p>
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 12 قطعة في الباكو</p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">65 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={v2Product4} alt="V.2 Product 4" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت بالتمر</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> من اجود أنواع التمور الفاخرة</p>
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 2 قطعة</p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">50 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Brand Nojoom */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>نجوم</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 max-w-3xl mx-auto">
            
            {/* Card 2 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2">
                <img src={nojoomProduct2} alt="Nojoom Product 2" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col justify-center border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت سندوتش محشو كريمة فانيليا</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 6 قطع في الباكو</p>
                </div>

                <div className="flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 1 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2">
                <img src={nojoomProduct1} alt="Nojoom Product 1" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col justify-center border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت سندوتش محشو كريمة شوكلاته</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-center gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> عدد 6 قطع في الباكو</p>
                </div>

                <div className="flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Brand Qamar */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>معمول قمر</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 max-w-3xl mx-auto">
            {/* Card 3 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={qamarProduct3} alt="Qamar Product 3" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>معمول ساده بالتمر</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">قطعة واحدة كفيلة تسد جوعك وتسندك في يومك</span></p>
                </div>

                <div className="mt-auto flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={qamarProduct4} alt="Qamar Product 4" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>ومعمول كاكاو بالتمر</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">قطعة واحدة كفيلة تسد جوعك وتسندك في يومك</span></p>
                </div>

                <div className="mt-auto flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Brand NuNu */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>نونو</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            
            {/* Card 3 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2">
                <img src={nunuProduct3} alt="NuNu Product 3" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col justify-center border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت سادة</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">بسكويت من دقيق الحبة الكاملة</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">مفيد لصحتك وصحة اولادك</span></p>
                </div>

                <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[14px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3] px-1">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">55 جرام تقريبا</span>
                  </div>
                  <div className="text-center w-1/2 px-1">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2">
                <img src={nunuProduct2} alt="NuNu Product 2" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col justify-center border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت بالكاكاو</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">بسكويت من دقيق الحبة الكاملة</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">مفيد لصحتك وصحة اولادك</span></p>
                </div>

                <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[14px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3] px-1">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">55 جرام تقريبا</span>
                  </div>
                  <div className="text-center w-1/2 px-1">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 1 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2">
                <img src={nunuProduct1} alt="NuNu Product 1" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col justify-center border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت باللوتس</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">بسكويت من دقيق الحبة الكاملة</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">مفيد لصحتك وصحة اولادك</span></p>
                </div>

                <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[14px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3] px-1">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">55 جرام تقريبا</span>
                  </div>
                  <div className="text-center w-1/2 px-1">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Brand Qamar */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لب قمر</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6">
            
            {/* Card 1 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={qamarProduct1} alt="Qamar Product 1" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لب سوبر</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*12 كيس</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*24 كيس + عرض 2 كشكول داخل الكرتونة وكراسة داخل كل كيس 24 قطعة</span></p>
                </div>

                <div className="mt-auto flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={qamarProduct2} alt="Qamar Product 2" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لب عباد</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*12 كيس</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*24 كيس + عرض 2 كشكول داخل الكرتونة وكراسة داخل كل كيس 24 قطعة</span></p>
                </div>

                <div className="mt-auto flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={qamarProduct5} alt="Qamar Product 5" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لب سوبر بالجبنه</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*12 كيس</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*24 كيس + عرض 2 كشكول داخل الكرتونة وكراسة داخل كل كيس 24 قطعة</span></p>
                </div>

                <div className="mt-auto flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 6 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={qamarProduct6} alt="Qamar Product 6" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لب سوبر بالكاتشب</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*12 كيس</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*24 كيس + عرض 2 كشكول داخل الكرتونة وكراسة داخل كل كيس 24 قطعة</span></p>
                </div>

                <div className="mt-auto flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
          <div className="grid grid-cols-1 gap-3 sm:gap-6 max-w-sm mx-auto">
            {/* Card 7 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={qamarProduct7} alt="Qamar Product 7" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لب سوبر شطه وليمون</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*12 كيس</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">متاح كرتونة 6*24 كيس + عرض 2 كشكول داخل الكرتونة وكراسة داخل كل كيس 24 قطعة</span></p>
                </div>

                <div className="mt-auto flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Brand Quloob */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>قلوب</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            
            {/* Card 2 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={quloobProduct2} alt="Quloob Product 2" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت سادة</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس قلوب واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={quloobProduct3} alt="Quloob Product 3" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت كاكاو</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس قلوب واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 1 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={quloobProduct1} alt="Quloob Product 1" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت لوتس</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس قلوب واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Brand Jawaher */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>جواهر</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 max-w-3xl mx-auto">
            
            {/* Card 2 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={jawaherProduct2} alt="Jawaher Product 2" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>شعريه مقليه بطعم الجبنه</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس جواهر واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 1 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={jawaherProduct1} alt="Jawaher Product 1" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>شعريه مقليه بطعم الفلفل الحار</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس جواهر واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Brand Labaleebo */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لباليبو</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 max-w-3xl mx-auto">
            
            {/* Card 1 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={labaleeboProduct1} alt="Labaleebo Product 1" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لب سوبر</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس لباليبو واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={labaleeboProduct2} alt="Labaleebo Product 2" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لب عباد</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس لباليبو واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Brand Tamara */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>تمارا</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 gap-6 max-w-sm mx-auto">
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={tamaraProduct} alt="Tamara Product" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>تمر هندي</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس تمارا واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Bamboo */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بامبو</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 gap-6 max-w-sm mx-auto">
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={bambooProduct} alt="Bamboo Product" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>لبان بامبو</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس بامبو واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Morjan */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>مرجان</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            
            {/* Card 1 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={morjanProduct1} alt="Morjan Product 1" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت سادة</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس مرجان واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={morjanProduct2} alt="Morjan Product 2" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت لوتس</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس مرجان واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={morjanProduct3} alt="Morjan Product 3" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>بسكويت كاكاو</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">افتح كيس مرجان واكسب نقدية كتير</span></p>
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">عرض كشكول في كل كرتونة وكراسة في كل كيس</span></p>
                </div>

                <div className="mt-auto flex justify-between items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-1/2 border-l border-[#e6dac3]">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الوزن</span></span>
                    <span className="text-brand-accent font-medium">60 جرام</span>
                  </div>
                  <div className="text-center w-1/2">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Brand Zad */}
        <div className="w-full max-w-6xl px-6 mb-8 mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-brand-light border-b-2 border-brand-accent pb-2" style={{ fontFamily: 'var(--font-arabic-logo)' }}>زاد</h3>
            <div className="h-[2px] bg-brand-light/20 flex-grow rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 gap-6 max-w-sm mx-auto">
            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-lg transform transition hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
              <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-2 flex-shrink-0">
                <img src={zadProduct1} alt="Zad Product" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div className="p-5 flex flex-col flex-grow border-t border-[#e6dac3] bg-brand-card" dir="rtl">
                <h3 className="font-bold text-2xl mb-4 text-brand-dark text-center" style={{ fontFamily: 'var(--font-arabic-logo)' }}>معمول بالتمر</h3>
                
                <div className="space-y-2 mb-6 text-brand-dark font-medium text-[15px]">
                  <p className="flex items-start gap-2"><span className="text-brand-accent text-xl leading-none font-bold">-</span> <span className="leading-tight">قطعة واحدة كفيلة تسد جوعك وتسندك في يومك</span></p>
                </div>

                <div className="mt-auto flex justify-center items-center bg-white p-4 rounded-xl border border-[#e6dac3] shadow-sm text-[15px]">
                  <div className="text-center w-full">
                    <span className="flex justify-center items-center gap-1 font-bold text-brand-dark mb-1 whitespace-nowrap"><span className="text-brand-accent text-lg font-black">-</span> <span>الفئة</span></span>
                    <span className="text-brand-accent font-medium">5 جنيه مستهلك</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>



      {/* Footer */}
      <footer className="w-full bg-[#3a2214] py-12 flex justify-center text-brand-light border-t border-brand-accent/20" dir="rtl">
        <div className="w-full max-w-6xl px-6 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-8 text-center md:text-right">
          
          <div>
            <h4 className="font-bold text-2xl mb-4 text-brand-accent" style={{ fontFamily: 'var(--font-arabic-logo)' }}>شركة فكرة</h4>
            <p className="text-base opacity-90 leading-relaxed font-medium">
              شركة فكرة للصناعات الغذائية
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-xl mb-4">العنوان</h4>
            <ul className="text-base opacity-90 space-y-2 font-medium">
              <li>بلبيس - المنطقة الصناعية بإنشاص</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-xl mb-4">تواصل معنا</h4>
            <ul className="text-base opacity-90 space-y-2 font-medium">
              <li>المبيعات وخدمة العملاء</li>
              <li className="text-xl font-bold mt-2" dir="ltr">01063395866</li>
            </ul>
          </div>

        </div>
      </footer>

      {/* Scroll to Top Button */}
      <div className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        <button
          onClick={scrollToTop}
          className="bg-brand-accent hover:bg-white hover:text-brand-accent text-white p-3 md:p-4 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 border-2 border-transparent hover:border-brand-accent flex items-center justify-center"
          aria-label="Scroll to top"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
          </svg>
        </button>
      </div>

    </div>
  );
}

export default Home;
