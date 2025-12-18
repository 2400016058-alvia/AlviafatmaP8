import aboutImg from '../assets/img/img1.jpg'

export default function About() {
  return (
    <section className="py-28 bg-[#0a0a0a] text-center min-h-screen">
      <img
        src={aboutImg}
        className="mx-auto w-[420px] h-[420px] object-cover rounded-2xl mb-8"
      />

      <h2 className="text-4xl font-bold text-[#60a5fa] mb-6">ME</h2>

      <p className="text-gray-300 max-w-3xl mx-auto">
         Saya mahasiswa semester tiga Program Studi Sistem Informasi Universitas Ahmad Dahlan
  yang memiliki ketertarikan pada bidang Data Analysis dan pengembangan sistem digital.
  Saya terbiasa mempelajari bagaimana data dapat diolah menjadi informasi yang bernilai
  untuk mendukung pengambilan keputusan, serta bagaimana sistem informasi dirancang
  agar efektif, efisien, dan sesuai dengan kebutuhan pengguna.
  <br /><br />
  Selama perkuliahan, saya mempelajari dasar-dasar analisis proses bisnis, perancangan
  sistem, basis data, serta pengembangan aplikasi berbasis web. Saya juga tertarik untuk
  terus mengembangkan keterampilan di bidang teknologi informasi, khususnya dalam
  pemanfaatan data dan sistem digital untuk menyelesaikan permasalahan di dunia nyata.
      </p>
    </section>
  )
}
