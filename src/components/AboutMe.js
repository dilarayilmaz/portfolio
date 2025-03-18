import React from 'react';
import { Link } from 'react-router-dom';

const AboutMe = ({ detailed = false }) => {
  return (
    <section className="py-20 px-6 bg-white text-center">
      <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'DynaPuff, cursive' }}>Hakkımda</h2>

      <p className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-700">
        Merhaba! Ben Dilara, yaratıcı bir UI/UX tasarımcısıyım. Kullanıcı deneyimini ön planda tutarak, estetik ve fonksiyonel tasarımlar oluşturmayı seviyorum.
      </p>

      {detailed && (
        <>
          <div className="max-w-3xl mx-auto mt-8 text-left space-y-4 text-gray-700">
            <p>
              5+ yıldır tasarım sektöründeyim. Mobil uygulamalar, web siteleri ve dashboard tasarımları konusunda deneyim sahibiyim. 
              Figma, Adobe XD, Sketch gibi araçlarda çalışıyorum.
            </p>
            <p>
              Takım çalışmasına yatkınım ve kullanıcı odaklı tasarım süreçlerinde aktif rol alıyorum. Jotform'daki staj deneyimimle birlikte 
              teknik ekiple uyumlu bir şekilde çalışarak UI/UX süreçlerine katkıda bulundum.
            </p>
            <p>
              Eğitim: Bilgisayar Mühendisliği, X Üniversitesi
            </p>
            <p>
              İlgi Alanları: Minimalist tasarım, UX araştırmaları, micro-interaction animasyonlar
            </p>
          </div>

          <button className="mt-10 px-6 py-3 bg-[#B2F142] rounded-full text-black font-bold hover:bg-[#A0E034]" style={{ fontFamily: 'Poppins' }}>
            Özgeçmişimi İndir
          </button>
        </>
      )}

      {!detailed && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <button className="px-6 py-3 bg-[#B2F142] rounded-full text-black font-bold hover:bg-[#A0E034]" style={{ fontFamily: 'Poppins' }}>
            Özgeçmişimi İndir
          </button>

          <Link to="/about-me">
            <button className="px-6 py-3 border-2 border-[#B2F142] rounded-full text-black font-bold hover:bg-[#F7FFEB]" style={{ fontFamily: 'Poppins' }}>
              Daha Fazla Gör
            </button>
          </Link>
        </div>
      )}
    </section>
  );
};

export default AboutMe;
