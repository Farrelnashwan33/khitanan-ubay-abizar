export const config = {
  // Identitas Acara
  judul: "Undangan Khitanan",
  namaAnak: "Ubay Abizar",
  ayah: "Andria Wahyudi",
  ibu: "Dian Cahyani Wulandari",
  
  // Waktu & Tempat
  hari: "Ahad",
  tanggal: "15 Agustus 2026",
  jam: "09:00 WIB - Selesai",
  lokasi: {
    alamat: "Plandi Utara RT 03, Depan Puskesmas Plandi, Jombang",
    mapLink: "https://maps.app.goo.gl/placeholder", // Ganti dengan link Google Maps asli
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.5188891547375!2d112.2335198!3d-7.5552392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e783f982d558a35%3A0xc45731995a9bfec0!2sPuskesmas%20Plandi!5e0!3m2!1sid!2sid!4v1715000000000!5m2!1sid!2sid" // Ganti dengan embed link asli
  },

  // Amplop Digital
  rekening: [
    {
      bank: "BCA",
      nomor: "1234567890",
      atasNama: "Andria Wahyudi"
    },
    {
      bank: "Mandiri",
      nomor: "0987654321",
      atasNama: "Dian Cahyani Wulandari"
    }
  ],
  qrisImage: "/images/qris-placeholder.png", // Letakkan gambar di public/images/

  // Media
  audio: "/audio/background-music.mp3", // Letakkan file mp3 di public/audio/
  
  // Galeri Foto (Letakkan foto di public/images/gallery/)
  gallery: [
    "/images/gallery/1.jpg",
    "/images/gallery/2.jpg",
    "/images/gallery/3.jpg",
    "/images/gallery/4.jpg",
    "/images/gallery/5.jpg",
    "/images/gallery/6.jpg",
  ],

  // Video (Opsional)
  video: "/video/cinematic.mp4", // Letakkan video di public/video/

  // SEO & Meta
  meta: {
    title: "Undangan Khitanan Ubay Abizar",
    description: "Undangan Khitanan Ubay Abizar. Ahad, 15 Agustus 2026.",
    image: "/images/cover.jpg",
    url: "https://khitanan-ubay.com"
  }
};
