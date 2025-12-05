import Link from "next/link";
import { SiXiaomi, SiApple, SiSamsung } from "react-icons/si";

export default function Home() {
  return (
  <main className="min-h-screen">
    <hr className="text-white w-full max-w-[270px] m-auto hidden sm:block"/>
    <section className="flex flex-col lg:flex-row justify-evenly items-center mt-5 shadow-2xl backdrop-blur border-amber-500 border-2 w-full md:bg-gradient-to-r from-black-60% to-amber-500 sm:w-11/12  from-black-60% to-amber-500 lg:w-3/4 m-auto h-auto rounded-2xl p-4 sm:p-6 bg-gradient-to-b from-black-60% to-amber-500 gap-6 lg:gap-0">

      <div className="bg-amber-800  shadow-xl p-4 sm:p-5 h-auto rounded-2xl w-full lg:w-auto">
        <h2 className="font-bold text-xl sm:text-2xl flex justify-center items-center">
          نقدم في متجرنا  
        </h2>
        <ul className="space-y-2 text-base sm:text-lg leading-relaxed mt-4">
          <li className="flex justify-center items-center text-sm sm:text-base">بيع الاجهزة الالكترونية الحديثة <span className="text-black text-2xl sm:text-3xl m-auto mt-1">•</span></li>
          <hr />
          <li className="flex justify-center items-center text-sm sm:text-base">شحن كافة البرامج والالعاب <span className="text-black text-2xl sm:text-3xl m-auto mt-1">•</span></li>
          <hr />
          <li className="flex justify-center items-center text-sm sm:text-base">صيانة الاجهزة وتبديل الشاشات <span className="text-black text-2xl sm:text-3xl m-auto mt-1">•</span></li>
          <hr />
          <li className="flex justify-center items-center text-sm sm:text-base">توفر كافة الاكسسوارات الحديثة <span className="text-black text-2xl sm:text-3xl m-auto mt-1">•</span></li>
          <hr />
        </ul>
      </div>
      <div className="w-full lg:w-auto">
        <h1 className="font-bold text-2xl sm:text-3xl flex justify-center items-center text-center">متجر الحسن اﻻلكتروني</h1>
        <h2 className="font-semibold text-lg sm:text-xl lg:text-2xl mt-4 text-center">
          تأسس المحل سنة 2011 في دمشق واصبح <br className="hidden sm:block" /> الواجهة الاولى للذي يبحث عن احدث الاجهزة <br className="hidden sm:block" /> نقدم في هذا المتجر جميع الخدمات الالكترونية 
        </h2>
     
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full m-auto mt-6 sm:mt-8">
        <Link href="/servers">
        <div>
            <button className="px-4 sm:px-6 py-2 bg-black text-white rounded-2xl transition duration-300 ease-in-out hover:bg-gradient-to-r from-black to-amber-500 text-sm sm:text-base w-full sm:w-auto">عرض الخدمات</button>
          </div>
        </Link>
         <Link href="/contact">
         <div>
            <button className="px-4 sm:px-6 py-2 bg-black text-white rounded-2xl transition duration-300 ease-in-out hover:bg-gradient-to-r  from-amber-500 to-black  text-sm sm:text-base w-full sm:w-auto">تواصل معنا</button>
          </div>
         </Link>
         
        </div>
      </div>
    </section>

    <br /> 
    <section className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 w-full py-6 sm:py-8 px-4">
      <div className="bg-gradient-to-br from-amber-400 to-amber-600 shadow-2xl border-2 border-amber-500 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center w-full sm:min-w-[280px] sm:max-w-[320px] h-auto min-h-[200px] sm:h-64 hover:scale-105 transition-transform duration-300">
        <SiXiaomi color="white" size={48} className="mb-3 sm:mb-4 drop-shadow-lg"/>
        <h3 className="text-white text-lg sm:text-xl font-bold text-center">
          الوكيل الرسمي ل <span className="text-amber-900">شاومي</span> في سوريا
        </h3>
      </div>

      {/* الصندوق الثاني - أبل */}
      <div className="bg-gradient-to-br from-gray-800 to-black shadow-2xl border-2 border-gray-600 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center w-full sm:min-w-[280px] sm:max-w-[320px] h-auto min-h-[200px] sm:h-64 hover:scale-105 transition-transform duration-300">
        <SiApple color="white" size={48} className="mb-3 sm:mb-4 drop-shadow-lg"/>
        <h3 className="text-white text-base sm:text-lg font-semibold text-center mb-2">
          <span className="text-blue-400 font-bold">iCloud</span> تفعيل حساب 
        </h3>
        <p className="text-gray-300 text-sm sm:text-lg text-center">
          تنزيل البرامج والتطبيقات
        </p>
      </div>

      {/* الصندوق الثالث - سامسونغ */}
      <div className="bg-gradient-to-br from-gray-400 to-blue-800 shadow-2xl border-2 border-blue-400 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center w-full sm:min-w-[280px] sm:max-w-[320px] h-auto min-h-[200px] sm:h-64 hover:scale-105 transition-transform duration-300">
        <SiSamsung color="black" size={60} className="mb-3 sm:mb-4 drop-shadow-xl"/>
        <h3 className="text-white text-base sm:text-lg font-semibold text-center mb-2">
          <span className="text-yellow-300 font-bold">شاشات</span>
        </h3>
        <p className="text-gray-100 text-sm sm:text-lg text-center">
          Super AMOLED عالية الجودة
        </p>
      </div>
    </section>


  </main>
  );
}
