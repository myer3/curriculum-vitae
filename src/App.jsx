import React, { useState, useEffect } from 'react';

// --- KUMPULAN IKON KUSTOM (Menggantikan library eksternal yang error) ---
const Code2Icon = ({ size = 20, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>);
const ChevronDownIcon = ({ size = 20, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="6 9 12 15 18 9"></polyline></svg>);
const BriefcaseIcon = ({ size = 20, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>);
const GithubIcon = ({ size = 20, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>);
const ExternalLinkIcon = ({ size = 20, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>);
const SendIcon = ({ size = 20, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>);
const MailIcon = ({ size = 20, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>);
const LinkedinIcon = ({ size = 20, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>);


// --- DATA DUMMY (SILAKAN UBAH SESUAI DATA PRIBADI ANDA) ---

const PERSONAL_DATA = {
  name: "Eko Budiyanto", // Silakan isi dengan nama Anda
  role: "Instruktur TIK",
  tagline: "Membimbing talenta digital melalui pelatihan vokasi yang aplikatif, serta terus berkarya mengeksplorasi teknologi terkini.",
  about: "Saya adalah seorang Instruktur TIK di BPVP Surakarta yang berdedikasi tinggi dalam dunia pendidikan vokasi. Saya memiliki semangat besar dalam melatih dan mempersiapkan tenaga kerja yang kompeten. Kompetensi utama saya mencakup Aplikasi Office, perakitan dan pemeliharaan Teknisi Komputer, hingga area kreatif seperti Desain Grafis, 3D Modeling Aset, pembuatan Konten Visual, dan eksplorasi implementasi Aplikasi AI untuk produktivitas.",
  email: "exobdy@gmail.com",
  location: "Surakarta, Jawa Tengah",
  photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=500" // GANTI LINK INI DENGAN LINK FOTO ANDA
};

const SKILLS = [
  "Aplikasi Office", "Teknisi Komputer (Hardware & Software)", "Desain Grafis", 
  "3D Modeling (Blender)", "Konten Visual & Multimedia", "Aplikasi AI & Prompt Engineering", 
];

const EXPERIENCES = [
  {
    id: 1,
    role: "Instruktur TIK",
    company: "BPVP Surakarta",
    period: "Tahun 2009 - Sekarang",
    description: "Merancang silabus, modul, dan memberikan Pelatihan Berbasis Kompetensi (PBK) untuk kejuruan TIK. Membimbing peserta pelatihan dari teori dasar hingga praktik industri dalam penggunaan software perkantoran, desain, perangkat keras, dan adopsi AI."
  },
];

const PROJECTS = [
  {
    id: 1,
    title: "Proglat PBL Smart AI",
    description: "Pengembangan kurikulum dan modul praktis pemanfaatan Generative AI (seperti ChatGPT dan tools AI visual) untuk mempercepat alur kerja perkantoran dan desain.",
    tech: ["Prompt Engineering", "AI Tools", "Pedagogi"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600",
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "Aset 3D Lingkungan Virtual",
    description: "Pembuatan berbagai aset 3D (bangunan, properti, dan tekstur) yang dioptimasi untuk kebutuhan simulasi, rendering, dan visualisasi produk.",
    tech: ["Blender", "3D Modeling", "Texturing"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
    link: "#",
    github: "#"
  },
  
  {
    id: 3,
    title: "Aplikasi Absensi Peserta Pelatihan",
    description: "Perancangan Aplikasi Absensi peserta pelatihan untuk ruang lingkup kejuruan TIK.",
    tech: ["Photoshop", "Illustrator", "Canva"],
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600",
    link: "#",
    github: "#"
  },
  {
    id: 4,
    title: "Aplikasi LMS Kejuruan TIK",
    description: "Perancangan Aplikasi LMS untuk ruang lingkup kejuruan TIK.",
    tech: ["Photoshop", "Illustrator", "Canva"],
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600",
    link: "#",
    github: "#"
  },
  {
    id: 5,
    title: "Visual Branding Kampanye",
    description: "Perancangan identitas visual dan aset konten media sosial yang kohesif untuk mendukung program pelatihan dan peningkatan kesadaran digital.",
    tech: ["Photoshop", "Illustrator", "Canva"],
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600",
    link: "#",
    github: "#"
  },
];

// --- KOMPONEN UTAMA ---

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll untuk navbar transparent -> solid/glass
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Deteksi section yang sedang aktif
      const sections = ['home', 'about', 'experience', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-teal-500/30">
      
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-5xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home'); }} className="text-xl font-bold tracking-tighter text-white">
            BS<span className="text-teal-400">.</span>
          </a>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            {['Tentang', 'Pengalaman', 'Proyek', 'Kontak'].map((item, index) => {
              const sectionId = ['about', 'experience', 'projects', 'contact'][index];
              return (
                <button 
                  key={item}
                  onClick={() => scrollTo(sectionId)}
                  className={`hover:text-teal-400 transition-colors ${activeSection === sectionId ? 'text-teal-400' : ''}`}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <button 
            onClick={() => scrollTo('contact')}
            className="md:hidden text-sm font-medium px-4 py-2 bg-teal-500/10 text-teal-400 rounded-full border border-teal-500/20"
          >
            Sapa Saya
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 md:px-12">
        
        {/* HERO SECTION */}
        <section id="home" className="min-h-screen flex flex-col justify-center pt-20">
          <div className="space-y-6 animate-fade-in-up">
            <p className="text-teal-400 font-medium tracking-wide flex items-center gap-2">
              <Code2Icon size={20} />
              Halo, nama saya
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              {PERSONAL_DATA.name}.
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold text-slate-400 tracking-tight">
              Melatih & berkarya dengan teknologi.
            </h2>
            <p className="max-w-xl text-lg text-slate-400 leading-relaxed pt-4">
              {PERSONAL_DATA.tagline} Saat ini fokus pada pengembangan talenta dan adaptasi kecerdasan buatan.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-8">
              <button 
                onClick={() => scrollTo('projects')}
                className="px-8 py-4 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold rounded-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                Lihat Proyek Saya
              </button>
              <button 
                onClick={() => scrollTo('contact')}
                className="px-8 py-4 bg-transparent border border-slate-700 hover:border-teal-400 hover:text-teal-400 text-slate-300 font-semibold rounded-lg transition-all duration-300"
              >
                Hubungi Saya
              </button>
            </div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50 hidden md:block">
            <button onClick={() => scrollTo('about')} aria-label="Scroll Down">
              <ChevronDownIcon size={32} className="text-slate-400" />
            </button>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 border-t border-slate-800/50">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold text-white"><span className="text-teal-400 mr-2">01.</span> Tentang Saya</h2>
            <div className="h-px bg-slate-800 flex-grow"></div>
          </div>
          
          <div className="grid md:grid-cols-5 gap-12 items-start">
            <div className="md:col-span-3 space-y-6 text-slate-400 leading-relaxed text-lg">
              <p>{PERSONAL_DATA.about}</p>
              <p>Beberapa teknologi yang sering saya gunakan akhir-akhir ini:</p>
              <ul className="grid grid-cols-2 gap-2 mt-4">
                {SKILLS.map((skill, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="text-teal-400 text-xs">▹</span> {skill}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="md:col-span-2 relative group">
              {/* Gambar Profil Placeholder / Dekorasi */}
              <div className="relative z-10 w-full aspect-square rounded-xl overflow-hidden bg-slate-800 border-2 border-slate-700 transition-all duration-300 group-hover:border-teal-400">
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-transparent mix-blend-overlay z-20"></div>
                
                <img 
                  src={PERSONAL_DATA.photoUrl} 
                  alt={`Foto Profil ${PERSONAL_DATA.name}`}
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="absolute top-4 left-4 w-full h-full border-2 border-teal-400 rounded-xl z-0 transition-all duration-300 group-hover:top-6 group-hover:left-6"></div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="py-24 border-t border-slate-800/50">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold text-white"><span className="text-teal-400 mr-2">02.</span> Pengalaman Kerja</h2>
            <div className="h-px bg-slate-800 flex-grow"></div>
          </div>

          <div className="relative border-l border-slate-800 ml-4 md:ml-0">
            {EXPERIENCES.map((exp, index) => (
              <div key={exp.id} className="mb-12 ml-8 relative">
                <div className="absolute -left-[41px] top-1 p-1 bg-slate-950 border border-slate-800 rounded-full text-teal-400">
                  <BriefcaseIcon size={16} />
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                  <h3 className="text-xl font-bold text-slate-200">
                    {exp.role} <span className="text-teal-400">@ {exp.company}</span>
                  </h3>
                  <span className="text-sm text-slate-500 font-mono whitespace-nowrap">{exp.period}</span>
                </div>
                <p className="text-slate-400 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 border-t border-slate-800/50">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold text-white"><span className="text-teal-400 mr-2">03.</span> Karya Pilihan</h2>
            <div className="h-px bg-slate-800 flex-grow"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project) => (
              <div key={project.id} className="group relative bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-500/10 flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-all duration-300 z-10"></div>
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-sm mb-6">{project.description}</p>
                  </div>
                  
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map(t => (
                        <span key={t} className="text-xs font-mono text-teal-400 bg-teal-400/10 px-2 py-1 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-4 text-slate-400">
                      <a href={project.github} className="hover:text-teal-400 transition-colors" aria-label="GitHub Link"><GithubIcon size={20} /></a>
                      <a href={project.link} className="hover:text-teal-400 transition-colors" aria-label="External Link"><ExternalLinkIcon size={20} /></a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-32 border-t border-slate-800/50 flex flex-col items-center text-center">
          <p className="text-teal-400 font-mono mb-4">04. Apa Selanjutnya?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Mari Berkolaborasi</h2>
          <p className="max-w-lg text-slate-400 mb-10 text-lg">
            Saat ini saya terbuka untuk peluang baru. Jika Anda memiliki pertanyaan, proyek, atau sekadar ingin menyapa, saya akan berusaha sebaik mungkin untuk membalas Anda!
          </p>
          
          <a href={`mailto:${PERSONAL_DATA.email}`} className="px-8 py-4 bg-transparent border border-teal-400 text-teal-400 font-semibold rounded-lg hover:bg-teal-400/10 transition-all duration-300 flex items-center gap-2">
            <SendIcon size={18} />
            Kirim Pesan
          </a>
        </section>
        
      </main>

      {/* FOOTER */}
      <footer className="py-8 text-center text-slate-500 text-sm flex flex-col items-center gap-4 border-t border-slate-900 bg-slate-950">
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-teal-400 transition-colors"><GithubIcon size={20} /></a>
          <a href="#" className="hover:text-teal-400 transition-colors"><LinkedinIcon size={20} /></a>
          <a href="#" className="hover:text-teal-400 transition-colors"><MailIcon size={20} /></a>
        </div>
        <p>
          Dibuat dengan React & Tailwind CSS. <br className="md:hidden"/>
          © {new Date().getFullYear()} {PERSONAL_DATA.name}.
        </p>
      </footer>

      {/* Global styles for animations */}
      <style dangerouslySetInnerHTML={{__html: `
        html { scroll-behavior: smooth; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}} />
    </div>
  );
}