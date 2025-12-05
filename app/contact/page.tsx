import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp } from "react-icons/fa";
import { SiFacebook, SiInstagram, SiTelegram } from "react-icons/si";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white py-8 sm:py-12 px-4">
      {/* عنوان الصفحة */}
      <div className="text-center mb-8 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
          تواصل معنا
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-400">نحن هنا لمساعدتك في أي وقت</p>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* بطاقات معلومات التواصل */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* الهاتف */}
          <div className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-2xl p-6 sm:p-8 shadow-2xl hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-amber-500 rounded-full mb-4 sm:mb-6 mx-auto">
              <FaPhone size={20} className="sm:hidden" color="black" />
              <FaPhone size={28} className="hidden sm:block" color="black" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-amber-400 mb-3 sm:mb-4 text-center">الهاتف</h3>
            <p className="text-gray-300 text-base sm:text-lg text-center mb-2">0994 614 613</p>
            <p className="text-gray-300 text-base sm:text-lg text-center">0946 516 372</p>
          </div>

          {/* الإيميل */}
          <div className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-2xl p-6 sm:p-8 shadow-2xl hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-amber-500 rounded-full mb-4 sm:mb-6 mx-auto">
              <FaEnvelope size={20} className="sm:hidden" color="black" />
              <FaEnvelope size={28} className="hidden sm:block" color="black" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-amber-400 mb-3 sm:mb-4 text-center">البريد الإلكتروني</h3>
            <p className="text-gray-300 text-sm sm:text-lg text-center break-all">hassanx6@gmail.com</p>
          </div>

          {/* العنوان */}
          <div className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-2xl p-6 sm:p-8 shadow-2xl hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-amber-500 rounded-full mb-4 sm:mb-6 mx-auto">
              <FaMapMarkerAlt size={20} className="sm:hidden" color="black" />
              <FaMapMarkerAlt size={28} className="hidden sm:block" color="black" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-amber-400 mb-3 sm:mb-4 text-center">العنوان</h3>
            <p className="text-gray-300 text-base sm:text-lg text-center">سوريا، دمشق</p>
            <p className="text-gray-400 text-sm sm:text-base text-center mt-2">المنطقة الصناعية، ساحة مجمع الرحمن</p>
          </div>
        </div>

        {/* ساعات العمل */}
        <div className="bg-gradient-to-r from-amber-500 to-black border-2 border-amber-500 rounded-2xl p-6 sm:p-8 mb-8 sm:mb-12 shadow-2xl">
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
            <FaClock size={32} className="sm:hidden" color="white" />
            <FaClock size={48} className="hidden sm:block" color="white" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">ساعات العمل</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 text-center">
            <div>
              <p className="text-amber-400 text-lg sm:text-xl font-semibold mb-2">من السبت إلى الخميس</p>
              <p className="text-gray-300 text-base sm:text-lg">9:00 صباحاً - 9:00 مساءً</p>
            </div>
            <div>
              <p className="text-amber-400 text-lg sm:text-xl font-semibold mb-2">الجمعة</p>
              <p className="text-gray-300 text-base sm:text-lg">10:00 صباحاً - 6:00 مساءً</p>
            </div>
          </div>
        </div>

        {/* نموذج التواصل */}
        <div className="bg-gradient-to-br from-black to-amber-900 border-2 border-amber-500 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-amber-400 mb-6 sm:mb-8 text-center">أرسل لنا رسالة</h2>
          <form className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-amber-400 font-semibold mb-2 text-base sm:text-lg">الاسم</label>
                <input
                  type="text"
                  className="w-full bg-gray-900 border-2 border-amber-500 rounded-lg px-4 py-2 sm:py-3 text-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="أدخل اسمك"
                />
              </div>
              <div>
                <label className="block text-amber-400 font-semibold mb-2 text-base sm:text-lg">البريد الإلكتروني</label>
                <input
                  type="email"
                  className="w-full bg-gray-900 border-2 border-amber-500 rounded-lg px-4 py-2 sm:py-3 text-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="example@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-amber-400 font-semibold mb-2 text-base sm:text-lg">الموضوع</label>
              <input
                type="text"
                className="w-full bg-gray-900 border-2 border-amber-500 rounded-lg px-4 py-2 sm:py-3 text-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="موضوع الرسالة"
              />
            </div>
            <div>
              <label className="block text-amber-400 font-semibold mb-2 text-base sm:text-lg">الرسالة</label>
              <textarea
                rows={5}
                className="w-full bg-gray-900 border-2 border-amber-500 rounded-lg px-4 py-2 sm:py-3 text-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                placeholder="اكتب رسالتك هنا..."
              ></textarea>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="bg-gradient-to-r from-amber-500 to-amber-700 text-black font-bold text-base sm:text-lg lg:text-xl px-8 sm:px-12 py-3 sm:py-4 rounded-lg hover:from-amber-600 hover:to-amber-800 transition-all duration-300 shadow-xl hover:scale-105 w-full sm:w-auto"
              >
                إرسال الرسالة
              </button>
            </div>
          </form>
        </div>

        {/* وسائل التواصل الاجتماعي */}
        <div className="bg-gradient-to-r from-black to-amber-900 border-2 border-amber-500 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-amber-400 mb-6 sm:mb-8 text-center">تابعنا على</h2>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8">
            <a
              href="#"
              className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-full p-4 sm:p-5 lg:p-6 hover:scale-110 transition-transform duration-300 shadow-xl"
              aria-label="Facebook"
            >
              <SiFacebook size={32} className="sm:hidden" color="#FF9500" />
              <SiFacebook size={40} className="hidden sm:block" color="#FF9500" />
            </a>
            <a
              href="#"
              className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-full p-4 sm:p-5 lg:p-6 hover:scale-110 transition-transform duration-300 shadow-xl"
              aria-label="Instagram"
            >
              <SiInstagram size={32} className="sm:hidden" color="#FF9500" />
              <SiInstagram size={40} className="hidden sm:block" color="#FF9500" />
            </a>
            <a
              href="#"
              className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-full p-4 sm:p-5 lg:p-6 hover:scale-110 transition-transform duration-300 shadow-xl"
              aria-label="Telegram"
            >
              <SiTelegram size={32} className="sm:hidden" color="#FF9500" />
              <SiTelegram size={40} className="hidden sm:block" color="#FF9500" />
            </a>
            <a
              href="#"
              className="bg-gradient-to-br from-amber-600 to-black border-2 border-amber-500 rounded-full p-4 sm:p-5 lg:p-6 hover:scale-110 transition-transform duration-300 shadow-xl"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={32} className="sm:hidden" color="#FF9500" />
              <FaWhatsapp size={40} className="hidden sm:block" color="#FF9500" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

