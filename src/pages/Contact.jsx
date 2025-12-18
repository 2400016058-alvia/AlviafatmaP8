export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-[#0a0a0a] text-center">
      <h2 className="text-4xl font-bold text-[#60a5fa] mb-16">Hubungi Saya</h2>

      <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
        <div className="bg-[#111] p-8 rounded-xl">
          <h3 className="text-xl font-bold">Email</h3>
          <p className="text-[#60a5fa]">fatmaswalvia@gmail.com</p>
        </div>
        <div className="bg-[#111] p-8 rounded-xl">
          <h3 className="text-xl font-bold">WhatsApp</h3>
          <p className="text-[#60a5fa]">+62 822 2701 5028</p>
        </div>
        <div className="bg-[#111] p-8 rounded-xl">
          <h3 className="text-xl font-bold">Lokasi</h3>
          <p className="text-gray-400">Yogyakarta, Indonesia</p>
        </div>
      </div>
    </section>
  )
}
