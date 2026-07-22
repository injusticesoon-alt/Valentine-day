// netlify/functions/rsvp.js
// Ini adalah Netlify Function (Serverless Function) yang bertindak sebagai backend.
// File ini akan dijalankan di server Netlify saat website kita mengirim data RSVP.

exports.handler = async (event, context) => {
  // Kita set header agar tidak terjadi error CORS saat pengujian
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };

  // Menangani Preflight request (OPTIONS) dari browser
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: ""
    };
  }

  // Kita hanya menerima request dengan metode POST (mengirim data)
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ 
        success: false, 
        message: "Hanya metode POST yang diizinkan!" 
      })
    };
  }

  try {
    // Membaca data JSON yang dikirim oleh website utama (frontend)
    const data = JSON.parse(event.body || "{}");
    const namaPasangan = data.name || "Sayangku";
    
    // Logika balasan manis dari server
    const responses = [
      `YEYEYYYYY ! MAKASIII ${KAEYLA HAPSARI}! kelaa telah memilih YA! 💖 Ini adalah momen terbaik dalam hidup kakaa!`,
      `Jawaban YA kelaa sudah tersimpan di bintang-bintang! Terima kasih sudah menjadi Valentine-ku, ${KAEYLA HAPSARI}! 🥰`,
      `Server Cinta berhasil mencatat: ${KAEYLA HAPSARI} setuju menjadi Valentine selamanya! WOPYUUUUU SAYANGGGGG! 🌹`
    ];
    
    // Pilih balasan acak agar lebih seru
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        message: randomResponse,
        receivedAt: new Date().toLocaleString("id-ID")
      })
    };
  } catch (error) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ 
        success: false, 
        message: "Gagal memproses RSVP. Pastikan format data benar." 
      })
    };
  }
};