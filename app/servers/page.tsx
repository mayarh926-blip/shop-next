import { SiXiaomi, SiApple, SiSamsung } from "react-icons/si";
import { FaGamepad, FaDownload } from "react-icons/fa";
import Image from "next/image";

export default function ServersPage() {
  return (
    <main className="min-h-screen bg-black text-white py-8 px-4">
      {/* عنوان الصفحة */}
      <div className="text-center mb-8 sm:mb-12">
        <p className="text-xl sm:text-2xl text-gray-300 px-4">أحدث الأجهزة والخدمات الإلكترونية</p>
      </div>

      {/* Section 1 - شاومي */}
      <section className="mb-12 sm:mb-16">
        <div className="bg-gradient-to-r from-amber-500 to-amber-700 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-2xl">
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
            <SiXiaomi color="white" size={32} className="sm:hidden" />
            <SiXiaomi color="white" size={48} className="hidden sm:block" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">شاومي</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* موبايل شاومي 1 */}
          <div className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-xl p-4 sm:p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="bg-black rounded-lg p-3 sm:p-4 mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64 flex items-center justify-center overflow-hidden">
              <Image 
                src="/images/xiaome/15.jpg" 
                alt="Xiaomi 15 Ultra" 
                width={400} 
                height={250}
                className="object-contain w-full h-full"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-amber-400 mb-3 sm:mb-4 text-center">Xiaomi 15 Ultra</h3>
            <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-300">
              <li className="flex items-center gap-2">
                <span className="text-amber-500">•</span>
                <span>شاشة 6.73 بوصة AMOLED</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500">•</span>
                <span>كاميرا 50 ميجابكسل</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500">•</span>
                <span>معالج Snapdragon 8 Gen 3</span>
              </li>
            </ul>
          </div>

          {/* موبايل شاومي 2 */}
          <div className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-xl p-4 sm:p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="bg-gray-700 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64 flex items-center justify-center overflow-hidden">
              <Image 
                src="/images/xiaome/17.jpg" 
                alt="Xiaomi 17 Pro Max" 
                width={200} 
                height={250}
                className="object-contain w-full h-full"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-amber-400 mb-3 sm:mb-4 text-center">Xiaomi 17 Pro Max</h3>
            <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-300">
              <li className="flex items-center gap-2">
                <span className="text-amber-500">•</span>
                <span>شاشة 6.67 بوصة AMOLED</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500">•</span>
                <span>بطارية 5000 mAh</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500">•</span>
                <span>شحن سريع 67W</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2 - سامسونغ */}
      <section className="mb-12 sm:mb-16">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-2xl">
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
            <SiSamsung color="white" size={60} className="sm:hidden" />
            <SiSamsung color="white" size={100} className="hidden sm:block" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">سامسونغ</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* موبايل سامسونغ 1 */}
          <div className="bg-gradient-to-br from-blue-700 to-black border-2 border-blue-500 rounded-xl p-4 sm:p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="bg-gray-600 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64 flex items-center justify-center overflow-hidden">
              <Image 
                src="/images/sumsong/s25ultra.jpg" 
                alt="Galaxy S24 Ultra" 
                width={200} 
                height={250}
                className="object-contain w-full h-full"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-blue-400 mb-3 sm:mb-4 text-center">Galaxy S24 Ultra</h3>
            <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-300">
              <li className="flex items-center gap-2">
                <span className="text-blue-400">•</span>
                <span>شاشة Dynamic AMOLED 2X</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">•</span>
                <span>كاميرا 200 ميجابكسل</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">•</span>
                <span>قلم S Pen مدمج</span>
              </li>
            </ul>
          </div>

          {/* موبايل سامسونغ 2 */}
          <div className="bg-gradient-to-br from-blue-700 to-black border-2 border-blue-500 rounded-xl p-4 sm:p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="bg-black rounded-lg p-3 sm:p-4 mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64 flex items-center justify-center overflow-hidden">
              <Image 
                src="/images/sumsong/A56.jpg" 
                alt="Galaxy A56" 
                width={200} 
                height={250}
                className="object-contain w-full h-full"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-blue-400 mb-3 sm:mb-4 text-center">Galaxy A56</h3>
            <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-300">
              <li className="flex items-center gap-2">
                <span className="text-blue-400">•</span>
                <span>شاشة Super AMOLED 6.4</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">•</span>
                <span>معالج Exynos 1380</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">•</span>
                <span>مقاوم للماء IP67</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3 - ايفون */}
      <section className="mb-12 sm:mb-16">
        <div className="bg-gradient-to-r from-gray-800 to-black rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-2xl border-2 border-gray-600">
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
            <SiApple color="white" size={32} className="sm:hidden" />
            <SiApple color="white" size={48} className="hidden sm:block" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">آيفون</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* موبايل ايفون 1 */}
          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-gray-700 rounded-xl p-4 sm:p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="bg-black rounded-lg p-3 sm:p-4 mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64 flex items-center justify-center overflow-hidden">
              <Image 
                src="/images/iphone/17pro.jpg" 
                alt="iPhone 17 Pro Max" 
                width={200} 
                height={250}
                className="object-contain w-full h-full"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-300 mb-3 sm:mb-4 text-center">iPhone 17 Pro Max</h3>
            <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-400">
              <li className="flex items-center gap-2">
                <span className="text-gray-500">•</span>
                <span>شاشة Super Retina XDR 6.7</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gray-500">•</span>
                <span>معالج A17 Pro</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gray-500">•</span>
                <span>كاميرا ProRAW 48MP</span>
              </li>
            </ul>
          </div>

          {/* موبايل ايفون 2 */}
          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-gray-700 rounded-xl p-4 sm:p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="bg-black rounded-lg p-3 sm:p-4 mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64 flex items-center justify-center overflow-hidden">
              <Image 
                src="/images/iphone/17.jpg" 
                alt="iPhone 17" 
                width={200} 
                height={250}
                className="object-contain w-full h-full"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-300 mb-3 sm:mb-4 text-center">iPhone 17</h3>
            <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-400">
              <li className="flex items-center gap-2">
                <span className="text-gray-500">•</span>
                <span>شاشة OLED 6.1 بوصة</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gray-500">•</span>
                <span>معالج A15 Bionic</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gray-500">•</span>
                <span>بطارية طويلة الأمد</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section الخدمات - شحن البرامج والألعاب */}
      <section className="mb-12 sm:mb-16">
        <div className="bg-gradient-to-r from-amber-500 to-black rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-2xl border-2 border-amber-500">
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
            <FaDownload size={32} className="sm:hidden" color="white" />
            <FaDownload size={48} className="hidden sm:block" color="white" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">شحن البرامج والألعاب</h2>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* الألعاب */}
          <div className="mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-amber-500 mb-4 sm:mb-6 text-center">الألعاب</h3>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {/* ببجي */}
              <div className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-xl p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300 shadow-xl">
                <FaGamepad size={40} className="sm:hidden mx-auto mb-3" color="#FF9500" />
                <FaGamepad size={64} className="hidden sm:block mx-auto mb-4" color="#FF9500" />
                <h4 className="text-base sm:text-xl font-bold text-amber-400">PUBG</h4>
                <p className="text-gray-300 mt-2 text-xs sm:text-sm">ببجي موبايل</p>
              </div>

              {/* فري فاير */}
              <div className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-xl p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300 shadow-xl">
                <FaGamepad size={40} className="sm:hidden mx-auto mb-3" color="#FF9500" />
                <FaGamepad size={64} className="hidden sm:block mx-auto mb-4" color="#FF9500" />
                <h4 className="text-base sm:text-xl font-bold text-amber-400">Free Fire</h4>
                <p className="text-gray-300 mt-2 text-xs sm:text-sm">فري فاير</p>
              </div>

              {/* لعبة إضافية 1 */}
              <div className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-xl p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300 shadow-xl">
                <FaGamepad size={40} className="sm:hidden mx-auto mb-3" color="#FF9500" />
                <FaGamepad size={64} className="hidden sm:block mx-auto mb-4" color="#FF9500" />
                <h4 className="text-base sm:text-xl font-bold text-amber-400">Call of Duty</h4>
                <p className="text-gray-300 mt-2 text-xs sm:text-sm">كول أوف ديوتي</p>
              </div>

              {/* لعبة إضافية 2 */}
              <div className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-xl p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300 shadow-xl">
                <FaGamepad size={40} className="sm:hidden mx-auto mb-3" color="#FF9500" />
                <FaGamepad size={64} className="hidden sm:block mx-auto mb-4" color="#FF9500" />
                <h4 className="text-base sm:text-xl font-bold text-amber-400">Clash Royale</h4>
                <p className="text-gray-300 mt-2 text-xs sm:text-sm">كلاش رويال</p>
              </div>
            </div>
          </div>

          {/* البرامج */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-amber-500 mb-4 sm:mb-6 text-center">البرامج</h3>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {/* بيغو لايف */}
              <div className="bg-gradient-to-br from-black to-amber-900 border-2 border-amber-500 rounded-xl p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300 shadow-xl">
                <FaDownload size={40} className="sm:hidden mx-auto mb-3" color="#FF9500" />
                <FaDownload size={64} className="hidden sm:block mx-auto mb-4" color="#FF9500" />
                <h4 className="text-base sm:text-xl font-bold text-amber-400">Bigo Live</h4>
                <p className="text-gray-300 mt-2 text-xs sm:text-sm">بيغو لايف</p>
              </div>

              {/* برنامج إضافي 1 */}
              <div className="bg-gradient-to-br from-black to-amber-900 border-2 border-amber-500 rounded-xl p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300 shadow-xl">
                <FaDownload size={40} className="sm:hidden mx-auto mb-3" color="#FF9500" />
                <FaDownload size={64} className="hidden sm:block mx-auto mb-4" color="#FF9500" />
                <h4 className="text-base sm:text-xl font-bold text-amber-400">TikTok</h4>
                <p className="text-gray-300 mt-2 text-xs sm:text-sm">تيك توك</p>
              </div>

              {/* برنامج إضافي 2 */}
              <div className="bg-gradient-to-br from-black to-amber-900 border-2 border-amber-500 rounded-xl p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300 shadow-xl">
                <FaDownload size={40} className="sm:hidden mx-auto mb-3" color="#FF9500" />
                <FaDownload size={64} className="hidden sm:block mx-auto mb-4" color="#FF9500" />
                <h4 className="text-base sm:text-xl font-bold text-amber-400">Instagram</h4>
                <p className="text-gray-300 mt-2 text-xs sm:text-sm">إنستغرام</p>
              </div>

              {/* برنامج إضافي 3 */}
              <div className="bg-gradient-to-br from-black to-amber-900 border-2 border-amber-500 rounded-xl p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300 shadow-xl">
                <FaDownload size={40} className="sm:hidden mx-auto mb-3" color="#FF9500" />
                <FaDownload size={64} className="hidden sm:block mx-auto mb-4" color="#FF9500" />
                <h4 className="text-base sm:text-xl font-bold text-amber-400">WhatsApp</h4>
                <p className="text-gray-300 mt-2 text-xs sm:text-sm">واتساب</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

