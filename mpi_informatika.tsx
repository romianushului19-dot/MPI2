import React, { useState, useEffect } from 'react';

// --- DATA KONTEN ---
const CHALLENGES = {
  1: {
    title: "Level 1: Dunia Sekolah",
    desc: "Mari mulai dari lingkungan terdekat kita, yaitu sekolah!",
    tasks: {
      mudah: {
        id: "1_mudah",
        title: "Tantangan Mudah",
        question: "Bu guru ingin mencatat daftar nilai 30 siswa agar rapi dan mudah dibaca. Menurutmu, apa itu himpunan data terstruktur dan sebutkan minimal 3 nama kolom yang wajib ada dalam tabel Bu Guru!",
        keywords: ["nama", "nilai", "nis", "kolom", "tabel", "baris", "kelas"],
        expert: "Himpunan data terstruktur adalah data yang disusun dalam format standar (seperti baris dan kolom). Kolom yang wajib ada: NIS, Nama Siswa, dan Nilai."
      },
      sedang: {
        id: "1_sedang",
        title: "Tantangan Sedang",
        question: "Di perpustakaan, data buku yang dipinjam ditulis di buku tulis secara berurutan. Apa kelemahan cara ini saat kita ingin mencari siapa saja yang meminjam buku 'Laskar Pelangi'? Jelaskan solusinya menggunakan data terstruktur!",
        keywords: ["lama", "sulit", "tabel", "komputer", "filter", "pencarian"],
        expert: "Kelemahannya adalah kita harus membaca baris demi baris dari awal sampai akhir (sangat lama). Solusinya: Mengubahnya menjadi data terstruktur di komputer sehingga kita bisa menggunakan fitur 'Pencarian' (Search) atau 'Saring' (Filter) berdasarkan judul buku."
      },
      sulit: {
        id: "1_sulit",
        title: "Tantangan Sulit",
        question: "Sebuah sekolah membuat kartu pelajar digital. Analisislah mengapa data 'Tempat Tanggal Lahir' sebaiknya dipisahkan menjadi dua kolom yang berbeda yaitu 'Tempat Lahir' dan 'Tanggal Lahir'?",
        keywords: ["pisah", "filter", "urut", "umur", "spesifik", "analisis"],
        expert: "Agar data lebih spesifik dan mudah diolah. Jika digabung, komputer akan kesulitan jika kita hanya ingin mencari siswa yang lahir di bulan tertentu, atau siswa yang lahir di 'Jakarta'. Memisahkan atribut membuat data lebih terstruktur dan siap dianalisis."
      }
    }
  },
  2: {
    title: "Level 2: Supermarket",
    desc: "Sekarang, mari kita lihat bagaimana data bekerja di pusat perbelanjaan.",
    tasks: {
      mudah: {
        id: "2_mudah",
        title: "Tantangan Mudah",
        question: "Kasir minimarket bisa dengan cepat mengetahui harga barang hanya dengan melakukan scan barcode. Bagaimana konsep himpunan data terstruktur memecahkan masalah ini?",
        keywords: ["kode", "database", "tabel", "hubung", "otomatis", "harga"],
        expert: "Barcode berisi 'Kode Barang'. Sistem kasir memiliki tabel data terstruktur yang menghubungkan 'Kode Barang' dengan 'Nama Barang' dan 'Harga'. Saat di-scan, sistem mencocokkan kode dengan tabel secara instan."
      },
      sedang: {
        id: "2_sedang",
        title: "Tantangan Sedang",
        question: "Sebuah toko baju mencatat stoknya seperti ini: 'Baju Merah Laki-laki ukuran M ada 5 buah'. Apa kelemahan pencatatan yang digabung menjadi satu kalimat ini jika toko tersebut memiliki ribuan barang?",
        keywords: ["kategori", "bingung", "hitung", "kolom", "berantakan"],
        expert: "Sangat sulit untuk dihitung secara otomatis oleh komputer. Komputer tidak tahu mana yang warna, mana yang ukuran. Seharusnya dipecah menjadi kolom terstruktur: [Nama Barang], [Warna], [Gender], [Ukuran], [Jumlah Stok]."
      },
      sulit: {
        id: "2_sulit",
        title: "Tantangan Sulit",
        question: "Jika kamu adalah manajer supermarket, buatlah rancangan himpunan data (sebutkan nama-nama kolomnya) khusus untuk mencatat barang yang hampir kedaluwarsa agar tidak merugikan pelanggan dan mudah dilacak!",
        keywords: ["nama barang", "tanggal", "kedaluwarsa", "expired", "stok", "rak"],
        expert: "Rancangan kolom yang baik: [Kode Barang], [Nama Barang], [Kategori], [Lokasi Rak], [Tanggal Kedaluwarsa], [Sisa Stok], [Status Tindakan]. Dengan ini, manajer bisa mengurutkan barang berdasarkan tanggal kedaluwarsa terdekat."
      }
    }
  },
  3: {
    title: "Level 3: Kota Pintar (Smart City)",
    desc: "Tantangan puncak! Data terstruktur untuk mengelola sebuah kota.",
    tasks: {
      mudah: {
        id: "3_mudah",
        title: "Tantangan Mudah",
        question: "Aplikasi ojek online bisa mengetahui berapa jarak dan harga yang harus dibayar. Data terstruktur apa saja yang harus mereka miliki untuk menghitungnya?",
        keywords: ["koordinat", "lokasi", "jarak", "tarif", "harga"],
        expert: "Aplikasi membutuhkan himpunan data terstruktur seperti: [Lokasi Penjemputan (Koordinat)], [Lokasi Tujuan (Koordinat)], [Tarif per Kilometer], dan [Kondisi Lalu Lintas]."
      },
      sedang: {
        id: "3_sedang",
        title: "Tantangan Sedang",
        question: "Pemerintah kota ingin membuat aplikasi pelaporan fasilitas rusak. Agar laporan warga mudah dikelompokkan oleh pemerintah, data apa yang harus diisi warga secara terstruktur saat melapor?",
        keywords: ["foto", "kategori", "deskripsi", "lokasi", "alamat"],
        expert: "Warga tidak boleh hanya menulis cerita panjang. Harus ada form terstruktur: [Kategori Kerusakan (Jalan/Lampu/Taman)], [Tingkat Bahaya], [Lokasi Kejadian], [Foto Bukti], dan [Keterangan Tambahan]."
      },
      sulit: {
        id: "3_sulit",
        title: "Tantangan Sulit",
        question: "Pemerintah ingin membagikan bantuan sosial. Mereka memiliki tabel data penduduk. Jelaskan alur logika bagaimana filter pada data terstruktur KTP dapat membantu memisahkan warga yang berhak menerima bantuan dan yang tidak!",
        keywords: ["pendapatan", "pekerjaan", "umur", "filter", "saring", "kriteria"],
        expert: "Alurnya: 1. Buka tabel himpunan data penduduk. 2. Gunakan fitur Filter pada kolom [Pekerjaan] (kecualikan PNS/Polri/TNI). 3. Gunakan Filter pada kolom [Pendapatan per Bulan] (pilih yang di bawah standar tertentu). 4. Data yang tersisa adalah target penerima yang tepat sasaran."
      }
    }
  }
};

// --- ICONS (SVG) ---
const IconSchool = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>;
const IconTarget = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
const IconBook = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>;
const IconGamepad = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><path d="M6 12h4"/><path d="M8 10v4"/><path d="M15 13h.01"/><path d="M18 11h.01"/></svg>;
const IconAward = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>;
const IconMaximize = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>;
const IconMinimize = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>;
const IconHome = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const IconCheck = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconLock = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;

// --- MAIN COMPONENT ---
export default function App() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [screen, setScreen] = useState('welcome'); // welcome, dashboard, objective, material, adventure, assessment
  const [user, setUser] = useState({ name: '', school: '' });
  
  // Progress tracking: { "1_mudah": true, "1_sedang": false, ... }
  const [progress, setProgress] = useState({});
  const [activeLevel, setActiveLevel] = useState(null);
  const [currentChallenge, setCurrentChallenge] = useState(null); // { level: 1, diff: 'mudah' }
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);

  // Hitung persentase progress
  const totalChallenges = 9;
  const completedChallenges = Object.keys(progress).length;
  const progressPercent = Math.round((completedChallenges / totalChallenges) * 100);

  // Fullscreen Logic
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error("Error attempting to enable full-screen mode:", err.message);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleStartLogin = (e) => {
    e.preventDefault();
    if(user.name.trim() !== '' && user.school.trim() !== '') {
      setScreen('dashboard');
    }
  };

  const isLevelUnlocked = (level) => {
    if (level === 1) return true;
    if (level === 2) return progress["1_mudah"] && progress["1_sedang"] && progress["1_sulit"];
    if (level === 3) return progress["2_mudah"] && progress["2_sedang"] && progress["2_sulit"];
    return false;
  };

  const isChallengeUnlocked = (level, diff) => {
    if (diff === 'mudah') return isLevelUnlocked(level);
    if (diff === 'sedang') return progress[`${level}_mudah`];
    if (diff === 'sulit') return progress[`${level}_sedang`];
    return false;
  };

  const checkAnswer = () => {
    const task = CHALLENGES[currentChallenge.level].tasks[currentChallenge.diff];
    const answerLower = userAnswer.toLowerCase();
    
    // Simple keyword matching for educational encouragement
    const hitKeywords = task.keywords.filter(kw => answerLower.includes(kw));
    
    if(userAnswer.trim().length < 10) {
      setFeedback({ type: 'warning', msg: "Jawabanmu terlalu singkat. Yuk, coba jelaskan lebih detail lagi!" });
      return;
    }

    if (hitKeywords.length >= 1) {
      setFeedback({ 
        type: 'success', 
        msg: "Luar Biasa! Pemikiranmu sudah mengarah ke konsep yang tepat.", 
        expert: task.expert 
      });
    } else {
      setFeedback({ 
        type: 'info', 
        msg: "Jawabanmu menarik! Mari kita lihat bagaimana Pakar Informatika memecahkan masalah ini.", 
        expert: task.expert 
      });
    }
  };

  const completeChallenge = () => {
    setProgress(prev => ({...prev, [`${currentChallenge.level}_${currentChallenge.diff}`]: true}));
    setFeedback(null);
    setUserAnswer("");
    setCurrentChallenge(null);
  };

  // --- RENDERERS ---

  const renderTopBar = () => (
    <div className="flex justify-between items-center bg-white/80 backdrop-blur-md p-4 shadow-sm z-50">
      <div className="flex items-center gap-4">
        {screen !== 'welcome' && screen !== 'dashboard' && (
           <button 
             onClick={() => { setScreen('dashboard'); setActiveLevel(null); setCurrentChallenge(null); }}
             className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-xl transition font-bold"
           >
             <IconHome /> Beranda
           </button>
        )}
        {screen !== 'welcome' && (
          <h1 className="text-xl font-extrabold text-slate-800 hidden md:block">
            <span className="text-blue-600">MPI</span> Informatika Kelas 7
          </h1>
        )}
      </div>
      <div className="flex items-center gap-4">
        {screen !== 'welcome' && (
          <div className="bg-slate-100 px-4 py-2 rounded-xl text-slate-600 font-medium">
            Halo, {user.name} ({user.school})
          </div>
        )}
        <button onClick={toggleFullscreen} className="bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-700 transition" title="Fullscreen">
          {isFullscreen ? <IconMinimize /> : <IconMaximize />}
        </button>
      </div>
    </div>
  );

  const renderWelcome = () => (
    <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-blue-400 via-blue-200 to-white">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl w-full flex flex-col md:flex-row gap-8 items-center border-4 border-white/50">
        <div className="flex-1 text-center md:text-left">
          <div className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full inline-block font-bold mb-4 text-sm tracking-wider">
            MULTIMEDIA PEMBELAJARAN INTERAKTIF
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">
            Petualangan <span className="text-blue-600">Data Terstruktur</span>
          </h1>
          <div className="bg-slate-50 border-l-4 border-yellow-400 p-6 rounded-r-2xl mb-8">
            <p className="text-lg text-slate-700 italic">
              "Halo, Anak-anak hebat! Saya Pak Romy. Hari ini kita akan bertualang menjelajahi dunia data. Siapkan logikamu, pecahkan masalahnya, dan temukan betapa bergunanya Informatika di kehidupan sehari-hari. Semangat!"
            </p>
            <p className="text-right font-bold text-slate-800 mt-2">- Pak Romy</p>
          </div>
        </div>
        <div className="flex-1 w-full bg-blue-50 p-8 rounded-2xl border-2 border-blue-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Mulai Petualanganmu!</h2>
          <form onSubmit={handleStartLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-600 mb-2">Nama Lengkap</label>
              <input 
                type="text" 
                required
                className="w-full text-xl p-4 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition"
                placeholder="Masukkan namamu..."
                value={user.name}
                onChange={e => setUser({...user, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-600 mb-2">Asal Sekolah</label>
              <input 
                type="text" 
                required
                className="w-full text-xl p-4 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition"
                placeholder="Misal: SMPN 1 Maju Bangsa"
                value={user.school}
                onChange={e => setUser({...user, school: e.target.value})}
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              🚀 MULAI SEKARANG
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="flex-1 p-8 bg-slate-50 flex flex-col">
      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col justify-center gap-8">
        <div className="text-center mb-4">
          <h2 className="text-4xl font-black text-slate-800 mb-2">Pilih Menu Pembelajaran</h2>
          <p className="text-xl text-slate-500">Jelajahi materi dan selesaikan semua tantangan!</p>
        </div>

        {/* Progress Bar (Overall) */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 max-w-2xl mx-auto w-full">
          <div className="flex justify-between items-end mb-2">
            <span className="font-bold text-slate-600">Progres Petualangan</span>
            <span className="text-2xl font-black text-blue-600">{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-200 h-4 rounded-full overflow-hidden">
            <div className="bg-green-500 h-full rounded-full transition-all duration-1000 ease-out" style={{width: `${progressPercent}%`}}></div>
          </div>
          <p className="text-sm text-slate-500 text-center mt-3 font-medium">Selesaikan petualangan untuk membuka badge ahli data!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <button onClick={() => setScreen('objective')} className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all border-b-4 border-blue-500 flex flex-col items-center text-center gap-4 group">
            <div className="bg-blue-100 p-5 rounded-2xl text-blue-600 group-hover:scale-110 transition"><IconTarget /></div>
            <h3 className="text-2xl font-bold text-slate-800">Tujuan & Panduan</h3>
            <p className="text-slate-500 font-medium">Pahami target belajarmu hari ini.</p>
          </button>
          
          <button onClick={() => setScreen('material')} className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all border-b-4 border-yellow-500 flex flex-col items-center text-center gap-4 group">
            <div className="bg-yellow-100 p-5 rounded-2xl text-yellow-600 group-hover:scale-110 transition"><IconBook /></div>
            <h3 className="text-2xl font-bold text-slate-800">Rangkuman Materi</h3>
            <p className="text-slate-500 font-medium">Konsep dasar himpunan data terstruktur.</p>
          </button>

          <button onClick={() => setScreen('adventure')} className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all border-b-4 border-green-500 flex flex-col items-center text-center gap-4 group relative overflow-hidden">
            {progressPercent === 100 && <div className="absolute top-4 right-4 text-green-500"><IconCheck /></div>}
            <div className="bg-green-100 p-5 rounded-2xl text-green-600 group-hover:scale-110 transition"><IconGamepad /></div>
            <h3 className="text-2xl font-bold text-slate-800">Ayo Berpetualang</h3>
            <p className="text-slate-500 font-medium">Selesaikan 3 level tantangan HOTS!</p>
          </button>

          <button onClick={() => setScreen('assessment')} className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all border-b-4 border-purple-500 flex flex-col items-center text-center gap-4 group">
            <div className="bg-purple-100 p-5 rounded-2xl text-purple-600 group-hover:scale-110 transition"><IconAward /></div>
            <h3 className="text-2xl font-bold text-slate-800">Asesmen Sumatif</h3>
            <p className="text-slate-500 font-medium">Proyek akhir pendataan lingkungan.</p>
          </button>
        </div>
      </div>
    </div>
  );

  const renderObjective = () => (
    <div className="flex-1 p-8 overflow-y-auto bg-slate-50">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8 md:p-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-blue-100 p-4 rounded-2xl text-blue-600"><IconTarget /></div>
          <h2 className="text-3xl font-black text-slate-800">Tujuan & Panduan Penggunaan</h2>
        </div>
        
        <div className="space-y-8">
          <div className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-500">
            <h3 className="text-xl font-bold text-slate-800 mb-3">Tujuan Pembelajaran</h3>
            <p className="text-lg text-slate-700 leading-relaxed">
              Setelah mengikuti aktivitas pada MPI ini, murid diharapkan mampu <strong>memahami konsep himpunan data terstruktur dalam kehidupan sehari-hari dengan baik</strong>, serta mampu menganalisis kebutuhan data untuk memecahkan masalah sistematis.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <IconSchool /> Panduan Penggunaan Aplikasi (Layar Sentuh/IFP)
            </h3>
            <ul className="space-y-4 text-lg text-slate-700">
              <li className="flex gap-4 items-start">
                <span className="bg-slate-200 text-slate-700 font-bold w-8 h-8 flex items-center justify-center rounded-full shrink-0">1</span>
                <span>Gunakan jari atau stylus Anda untuk menekan tombol-tombol pada layar. Aplikasi ini dirancang ramah sentuhan.</span>
              </li>
              <li className="flex gap-4 items-start">
                <span className="bg-slate-200 text-slate-700 font-bold w-8 h-8 flex items-center justify-center rounded-full shrink-0">2</span>
                <span>Baca <strong>Rangkuman Materi</strong> terlebih dahulu sebelum masuk ke menu <strong>Ayo Berpetualang</strong>.</span>
              </li>
              <li className="flex gap-4 items-start">
                <span className="bg-slate-200 text-slate-700 font-bold w-8 h-8 flex items-center justify-center rounded-full shrink-0">3</span>
                <span>Pada bagian petualangan, level harus diselesaikan secara berurutan (Mulai dari Level 1 Mudah hingga Level 3 Sulit). Gunakan <em>on-screen keyboard</em> IFP untuk mengetik jawaban uraian Anda.</span>
              </li>
              <li className="flex gap-4 items-start">
                <span className="bg-slate-200 text-slate-700 font-bold w-8 h-8 flex items-center justify-center rounded-full shrink-0">4</span>
                <span>Jika layar terasa kurang penuh, tekan tombol <strong>Fullscreen</strong> di pojok kanan atas.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMaterial = () => (
    <div className="flex-1 p-8 overflow-y-auto bg-slate-50">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8 md:p-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-600"><IconBook /></div>
          <h2 className="text-3xl font-black text-slate-800">Rangkuman Materi: Data Terstruktur</h2>
        </div>

        <div className="space-y-8 text-lg text-slate-700 leading-relaxed">
          <section>
            <h3 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-100 pb-2">Apa itu Data?</h3>
            <p>
              <strong>Data</strong> adalah sekumpulan fakta, angka, kata, atau gambar yang mewakili keadaan sebenarnya. Di era digital ini, data ada di mana-mana! Mulai dari daftar kontak di HP kamu, riwayat tontonan YouTube, hingga nilai rapor.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-100 pb-2">Himpunan Data Terstruktur</h3>
            <p className="mb-4">
              <strong>Himpunan Data Terstruktur</strong> adalah data yang disusun dalam format yang standar, rapi, dan sistematis. Biasanya bentuk paling umum dari data terstruktur adalah <strong>Tabel</strong>.
            </p>
            <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-200">
              <h4 className="font-bold text-slate-800 mb-2">Mengapa harus terstruktur?</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>Sangat mudah dicari (di-<strong>Search</strong>) oleh komputer.</li>
                <li>Mudah disaring (di-<strong>Filter</strong>) sesuai kebutuhan spesifik.</li>
                <li>Mudah diurutkan (di-<strong>Sort</strong>) seperti dari A ke Z, atau termurah ke termahal.</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-100 pb-2">Anatomi Tabel Data Terstruktur</h3>
            <p className="mb-4">Dalam struktur tabel, ada dua istilah penting yang harus kamu tahu:</p>
            
            <div className="overflow-x-auto bg-white border-2 border-slate-200 rounded-xl mb-4">
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-slate-800">
                  <tr>
                    <th className="p-4 border-b-2 border-slate-200">NIS (Atribut/Kolom)</th>
                    <th className="p-4 border-b-2 border-slate-200">Nama (Atribut/Kolom)</th>
                    <th className="p-4 border-b-2 border-slate-200">Hobi (Atribut/Kolom)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-slate-50">
                    <td className="p-4 border-b border-slate-200">1001</td>
                    <td className="p-4 border-b border-slate-200">Budi Santoso</td>
                    <td className="p-4 border-b border-slate-200">Membaca</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-4 border-b border-slate-200">1002</td>
                    <td className="p-4 border-b border-slate-200">Siti Aminah</td>
                    <td className="p-4 border-b border-slate-200">Berenang</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <ul className="space-y-3">
              <li>👉 <strong>Kolom (Field/Atribut):</strong> Bagian vertikal (ke bawah) yang mendefinisikan jenis data. Contoh: Kolom 'Nama', 'NIS'.</li>
              <li>👉 <strong>Baris (Record):</strong> Bagian horizontal (menyamping) yang merupakan satu kesatuan informasi milik satu entitas. Contoh: Baris berisi data lengkap milik Budi.</li>
            </ul>
          </section>

        </div>
      </div>
    </div>
  );

  const renderAdventureMenu = () => (
    <div className="flex-1 p-8 bg-slate-50 flex flex-col">
      <div className="max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-green-100 p-4 rounded-2xl text-green-600"><IconGamepad /></div>
          <div>
            <h2 className="text-3xl font-black text-slate-800">Peta Petualangan Data</h2>
            <p className="text-slate-500 font-medium">Pilih level untuk memulai. Selesaikan tantangan berurutan!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line for visual */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-2 bg-slate-200 -z-10 -translate-y-1/2 rounded-full"></div>
          
          {[1, 2, 3].map(level => {
            const isUnlocked = isLevelUnlocked(level);
            const data = CHALLENGES[level];
            const tasks = ['mudah', 'sedang', 'sulit'];
            const tasksCompleted = tasks.filter(t => progress[`${level}_${t}`]).length;
            const levelFinished = tasksCompleted === 3;

            return (
              <div key={level} className={`bg-white rounded-3xl p-8 border-4 transition-all ${isUnlocked ? (levelFinished ? 'border-green-400 shadow-lg' : 'border-blue-400 shadow-xl hover:-translate-y-2') : 'border-slate-200 opacity-70'}`}>
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-5xl font-black ${isUnlocked ? 'text-blue-200' : 'text-slate-200'}`}>0{level}</span>
                  {!isUnlocked ? (
                    <div className="bg-slate-100 p-3 rounded-xl text-slate-400"><IconLock /></div>
                  ) : levelFinished ? (
                    <div className="bg-green-100 p-3 rounded-xl text-green-600"><IconCheck /></div>
                  ) : null}
                </div>
                
                <h3 className={`text-2xl font-bold mb-2 ${isUnlocked ? 'text-slate-800' : 'text-slate-400'}`}>{data.title}</h3>
                <p className={`mb-6 text-sm ${isUnlocked ? 'text-slate-600' : 'text-slate-400'}`}>{data.desc}</p>
                
                <div className="flex justify-between text-sm font-bold mb-4">
                  <span className="text-slate-500">Progres Level:</span>
                  <span className={levelFinished ? 'text-green-500' : 'text-blue-500'}>{tasksCompleted}/3</span>
                </div>

                <button 
                  disabled={!isUnlocked}
                  onClick={() => setActiveLevel(level)}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    isUnlocked 
                      ? (levelFinished ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md')
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {levelFinished ? 'ULANGI LEVEL' : isUnlocked ? 'MASUK LEVEL' : 'TERKUNCI'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderLevelTasks = () => {
    const levelData = CHALLENGES[activeLevel];
    const difficulties = [
      { id: 'mudah', label: 'Tingkat Mudah', color: 'bg-green-500', bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
      { id: 'sedang', label: 'Tingkat Sedang', color: 'bg-yellow-500', bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
      { id: 'sulit', label: 'Tingkat Sulit (HOTS)', color: 'bg-red-500', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' }
    ];

    return (
      <div className="flex-1 p-8 bg-slate-50 flex flex-col">
        <div className="max-w-4xl mx-auto w-full">
          <button 
            onClick={() => setActiveLevel(null)}
            className="mb-6 font-bold text-blue-600 hover:text-blue-800 flex items-center gap-2"
          >
            ← Kembali ke Peta Petualangan
          </button>
          
          <h2 className="text-4xl font-black text-slate-800 mb-2">{levelData.title}</h2>
          <p className="text-xl text-slate-600 mb-8">Pilih tantangan untuk diselesaikan.</p>

          <div className="flex flex-col gap-4">
            {difficulties.map((diff) => {
              const task = levelData.tasks[diff.id];
              const isUnlocked = isChallengeUnlocked(activeLevel, diff.id);
              const isDone = progress[task.id];

              return (
                <div key={diff.id} className={`p-6 rounded-2xl border-2 flex items-center justify-between transition-all ${
                  isUnlocked ? (isDone ? `${diff.bg} ${diff.border}` : 'bg-white border-blue-200 shadow-md hover:border-blue-400') : 'bg-slate-100 border-slate-200 opacity-60'
                }`}>
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl ${isUnlocked ? diff.color : 'bg-slate-300'}`}>
                      {isDone ? <IconCheck /> : (isUnlocked ? '!' : <IconLock />)}
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold ${isUnlocked ? 'text-slate-800' : 'text-slate-500'}`}>{diff.label}</h3>
                      <p className={`text-lg font-medium mt-1 ${isDone ? diff.text : 'text-slate-500'}`}>
                        {isDone ? 'Telah Diselesaikan!' : isUnlocked ? 'Tantangan Terbuka' : 'Selesaikan tingkat sebelumnya'}
                      </p>
                    </div>
                  </div>
                  
                  <button 
                    disabled={!isUnlocked}
                    onClick={() => {
                      setCurrentChallenge({ level: activeLevel, diff: diff.id });
                      setUserAnswer("");
                      setFeedback(null);
                    }}
                    className={`px-8 py-4 rounded-xl font-bold text-xl transition-all ${
                      isUnlocked 
                        ? (isDone ? 'bg-white/50 text-slate-700 hover:bg-white' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md')
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {isDone ? 'LIHAT LAGI' : isUnlocked ? 'KERJAKAN' : 'TERKUNCI'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderActiveChallenge = () => {
    const task = CHALLENGES[currentChallenge.level].tasks[currentChallenge.diff];
    const isDone = progress[task.id];

    return (
      <div className="flex-1 p-8 bg-slate-100 flex flex-col relative">
        <div className="max-w-4xl mx-auto w-full bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col h-full">
          <div className="bg-slate-800 p-6 flex justify-between items-center text-white">
            <h2 className="text-2xl font-bold">{CHALLENGES[currentChallenge.level].title} - {task.title}</h2>
            <button onClick={() => setCurrentChallenge(null)} className="text-slate-300 hover:text-white text-xl font-bold">X TUTUP</button>
          </div>
          
          <div className="p-8 flex-1 overflow-y-auto flex flex-col gap-6">
            <div className="bg-blue-50 border-2 border-blue-100 p-6 rounded-2xl">
              <h3 className="text-slate-500 font-bold mb-2 text-sm uppercase tracking-wider">Studi Kasus / Pertanyaan:</h3>
              <p className="text-2xl text-slate-800 font-medium leading-relaxed">{task.question}</p>
            </div>

            <div className="flex-1 flex flex-col">
              <h3 className="text-slate-800 font-bold mb-3 text-lg">Jawaban Analisismu (Uraian):</h3>
              <textarea 
                className="w-full flex-1 min-h-[200px] p-6 border-4 border-slate-200 rounded-2xl text-xl text-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition resize-none"
                placeholder="Ketik jawabanmu di sini menggunakan keyboard virtual panel interaktif..."
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={isDone && !feedback}
              ></textarea>
            </div>

            {feedback && (
              <div className={`p-6 rounded-2xl border-2 ${feedback.type === 'success' ? 'bg-green-50 border-green-200' : feedback.type === 'warning' ? 'bg-yellow-50 border-yellow-200' : 'bg-blue-50 border-blue-200'}`}>
                <p className={`text-xl font-bold mb-4 ${feedback.type === 'success' ? 'text-green-700' : feedback.type === 'warning' ? 'text-yellow-700' : 'text-blue-700'}`}>
                  {feedback.msg}
                </p>
                {feedback.expert && (
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mt-4">
                    <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                      💡 Pembahasan Pakar Data:
                    </h4>
                    <p className="text-lg text-slate-700 leading-relaxed">{feedback.expert}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-slate-50 p-6 border-t border-slate-200 flex justify-end gap-4">
            {!feedback || feedback.type === 'warning' ? (
              <button 
                onClick={checkAnswer}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl py-4 px-10 rounded-xl shadow-lg transition-all"
              >
                Cek Jawaban
              </button>
            ) : (
              <button 
                onClick={completeChallenge}
                className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl py-4 px-10 rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <IconCheck /> Selesai & Lanjutkan
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderAssessment = () => (
    <div className="flex-1 p-8 overflow-y-auto bg-slate-50">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8 md:p-12 border-t-8 border-purple-500">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-purple-100 p-4 rounded-2xl text-purple-600"><IconAward /></div>
          <div>
            <h2 className="text-3xl font-black text-slate-800">Asesmen Sumatif (Proyek Praktik)</h2>
            <p className="text-slate-500 font-medium">Terapkan logikamu di dunia nyata!</p>
          </div>
        </div>

        <div className="bg-purple-50 p-8 rounded-2xl mb-8">
          <h3 className="text-2xl font-bold text-purple-900 mb-4">Misi: "Detektif Data Lingkungan"</h3>
          <p className="text-lg text-purple-800 mb-6 leading-relaxed">
            Sekarang saatnya kamu menjadi analis data! Tugasmu adalah membuat sebuah tabel himpunan data terstruktur untuk mendata benda-benda yang ada di lingkungan kelas atau rumahmu.
          </p>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h4 className="font-bold text-slate-800 mb-3 text-lg">Langkah Kerja:</h4>
            <ol className="list-decimal pl-6 space-y-3 text-lg text-slate-700">
              <li>Siapkan buku tulis atau aplikasi pengolah angka (seperti Microsoft Excel / Google Sheets).</li>
              <li>Tentukan <strong>minimal 20 objek/barang</strong> yang akan kamu observasi (misal: Meja, Papan Tulis, Spidol, dll).</li>
              <li>Rancang tabel datamu dengan menetapkan <strong>minimal 4 kolom/atribut</strong> yang relevan untuk mendeskripsikan objek tersebut.
                <br/><span className="text-sm text-slate-500 italic mt-1 block">(Contoh atribut: Nama Barang, Kategori, Kondisi(Baik/Rusak), Warna, atau Estimasi Harga).</span>
              </li>
              <li>Kumpulkan data dengan berkeliling kelas/rumah dan isi tabel secara lengkap.</li>
              <li>Setelah selesai, <strong>presentasikan (atau kumpulkan)</strong> hasil kerjamu kepada guru. Jelaskan mengapa kamu memilih kolom/atribut tersebut!</li>
            </ol>
          </div>
        </div>

        {progressPercent === 100 ? (
           <div className="bg-green-100 p-6 rounded-2xl text-center border-2 border-green-400">
              <h3 className="text-2xl font-black text-green-700 mb-2">Luar Biasa, {user.name}! 🎉</h3>
              <p className="text-lg text-green-800">Kamu telah menyelesaikan seluruh petualangan data dan siap mengerjakan misi akhir ini. Semangat mengerjakan proyek!</p>
           </div>
        ) : (
           <div className="bg-yellow-50 p-6 rounded-2xl text-center border-2 border-yellow-200">
              <h3 className="text-xl font-bold text-yellow-700 mb-2">Selesaikan Petualangan Dulu!</h3>
              <p className="text-yellow-800">Progres petualanganmu baru <strong>{progressPercent}%</strong>. Disarankan untuk menyelesaikan semua level di menu 'Ayo Berpetualang' agar kamu lebih mahir saat mengerjakan proyek ini.</p>
           </div>
        )}
      </div>
    </div>
  );

  // --- MAIN RENDER LOGIC ---
  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-200">
      {renderTopBar()}
      
      {screen === 'welcome' && renderWelcome()}
      {screen === 'dashboard' && renderDashboard()}
      {screen === 'objective' && renderObjective()}
      {screen === 'material' && renderMaterial()}
      
      {screen === 'adventure' && (
        currentChallenge ? renderActiveChallenge() : 
        activeLevel ? renderLevelTasks() : 
        renderAdventureMenu()
      )}
      
      {screen === 'assessment' && renderAssessment()}
    </div>
  );
}