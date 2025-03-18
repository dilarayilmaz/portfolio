import React from 'react';

const ContactMe = () => {
  return (
    <section className="py-20 px-6 bg-[#FAFAF5] text-center">
      <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'DynaPuff, cursive' }}>İletişim</h2>
      <p className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-700 mb-12">
        Benimle iletişime geçmek için aşağıdaki formu doldurabilirsiniz.
      </p>
      <form className="max-w-xl mx-auto">
        <input
          type="text"
          placeholder="Adınız"
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg"
        />
        <input
          type="email"
          placeholder="E-posta Adresiniz"
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg"
        />
        <textarea
          placeholder="Mesajınız"
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg"
          rows="4"
        ></textarea>
        <button
          type="submit"
          className="px-6 py-3 bg-[#B2F142] rounded-full text-black font-bold hover:bg-[#A0E034]"
          style={{ fontFamily: 'Poppins' }}
        >
          Gönder
        </button>
      </form>
    </section>
  );
};

export default ContactMe;
