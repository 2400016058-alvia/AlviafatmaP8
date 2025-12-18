import heroImg from '../assets/img/img2.jpg'

export default function Home() {
  return (
    <section className="pt-32 min-h-screen flex items-center max-w-7xl mx-auto px-10 gap-20">
      <div className="flex-1">
        <h2 className="text-6xl font-extrabold mb-4">
          HAI! SAYA <span className="text-[#60a5fa]">ALVIA</span>
        </h2>
        <h3 className="text-4xl font-bold text-[#60a5fa] mb-6">
          MAHASISWA SISTEM INFORMASI UNIVERSITAS  AHMAD DAHLAN
        </h3>
      </div>

      <img
        src={heroImg}
        className="w-96 h-96 rounded-full object-cover border-4 border-[#60a5fa]"
      />
    </section>
  )
}
