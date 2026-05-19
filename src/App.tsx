import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Stethoscope, LayoutDashboard, FileSearch, Settings, LogOut, HeartPulse, ChevronRight, Activity, Users, Search, MapPin, Tablet, ShieldCheck, Phone, Mail, Github, Twitter, Linkedin, Facebook } from 'lucide-react';
import Landing3D from './components/Landing3D';
import Dashboard from './components/Dashboard';
import PatientForm from './components/PatientForm';
import ReportAnalyzer from './components/ReportAnalyzer';
import DevOpsSection from './components/DevOpsSection';
import HealthArticles from './components/HealthArticles';
import { Patient, AnalysisResult } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'analyze' | 'devops'>('home');
  const [currentPatient, setCurrentPatient] = useState<Patient | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePatientSave = (patient: Patient) => {
    setCurrentPatient(patient);
    setActiveTab('analyze');
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-blue-500/30">
      <Landing3D />
      
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 h-16 flex items-center",
        scrolled ? "bg-white/80 backdrop-blur-md border-b border-slate-200" : "bg-white border-b border-slate-200"
      )}>
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
              <Stethoscope size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">VITA-CORE AI</h1>
              <p className="text-[10px] text-blue-600 font-semibold tracking-wider uppercase">Advanced Medical Intelligence</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 h-full">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'analyze', label: 'AI Analyzer Suite', icon: FileSearch },
              { id: 'devops', label: 'Cloud Console', icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={cn(
                  "relative flex items-center gap-2 text-sm font-medium transition-all h-[64px] border-b-2",
                  activeTab === item.id 
                    ? "text-blue-600 border-blue-600" 
                    : "text-slate-500 border-transparent hover:text-slate-900"
                )}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 pl-6 border-l border-slate-200">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-900">Medical Professional</p>
              <p className="text-[10px] text-slate-400">Senior Pathologist</p>
            </div>
            <button className="bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors">
              <LogOut size={18} className="text-slate-600" />
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-16"
              >
                {/* Hero Search Section */}
                <div className="relative pt-8 pb-12 overflow-hidden rounded-[40px]">
                  <div className="absolute inset-0 bg-blue-50/50 -z-10" />
                  <div className="text-center max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6 font-sans">
                      Your Personal Health Assistant <br />
                      <span className="text-blue-600">Enhanced by AI.</span>
                    </h2>
                    
                    <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden mb-8 max-w-3xl mx-auto">
                      <div className="flex-[0.4] flex items-center gap-3 px-6 py-4 border-r border-slate-100 bg-slate-50/50">
                        <MapPin className="text-blue-500" size={18} />
                        <input 
                          type="text" 
                          placeholder="Location..." 
                          className="w-full outline-none text-sm font-medium text-slate-700 bg-transparent"
                          defaultValue="Cloud Diagnostic Lab"
                        />
                      </div>
                      <div className="flex-1 flex items-center gap-3 px-6 py-4">
                        <Search className="text-slate-400" size={18} />
                        <input 
                          type="text" 
                          placeholder="Search doctors, tests, clinics..." 
                          className="w-full outline-none text-sm font-medium text-slate-700"
                        />
                      </div>
                      <button 
                        onClick={() => setActiveTab('analyze')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 font-bold transition-all flex items-center gap-2 active:scale-95"
                      >
                        Find Now
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 font-medium">
                      <span>Trending:</span>
                      <button className="hover:text-blue-600 transition-colors">COVID-19 Analysis</button>
                      <button className="hover:text-blue-600 transition-colors">Blood Report AI</button>
                      <button className="hover:text-blue-600 transition-colors">X-Ray Scanning</button>
                    </div>
                  </div>
                </div>

                {/* Consult Specialties */}
                <div className="py-12">
                   <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">Consult top doctors online for any health concern</h3>
                      <p className="text-slate-500">Private online consultations with verified doctors in all specialties</p>
                    </div>
                    <button className="text-blue-600 font-bold text-sm border-2 border-blue-600 px-6 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all">
                      View All Specialties
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {[
                      { icon: '🧬', label: 'Pathology', color: 'bg-blue-50' },
                      { icon: '🦴', label: 'Orthopedic', color: 'bg-orange-50' },
                      { icon: '🫀', label: 'Cardiology', color: 'bg-red-50' },
                      { icon: '🧠', label: 'Neurology', color: 'bg-purple-50' },
                      { icon: '🦷', label: 'Dentistry', color: 'bg-green-50' },
                      { icon: '👀', label: 'Ophthalmology', color: 'bg-cyan-50' },
                    ].map((spec) => (
                      <motion.div 
                        key={spec.label}
                        whileHover={{ y: -5 }}
                        className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer text-center group"
                      >
                        <div className={cn("w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl group-hover:scale-110 transition-transform", spec.color)}>
                          {spec.icon}
                        </div>
                        <h4 className="font-bold text-slate-800 text-sm mb-1">{spec.label}</h4>
                        <span className="text-[10px] text-blue-600 font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Consult Now</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Service Cards (Practo Style) */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  <motion.div 
                    whileHover={{ y: -5 }}
                    onClick={() => setActiveTab('analyze')}
                    className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                  >
                    <div className="w-16 h-16 bg-[#eaf2ff] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <FileSearch className="text-[#2563eb]" size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">AI Lab Tests</h3>
                    <p className="text-sm text-slate-500 mb-4">Analyze X-rays & Blood Reports with 99% accuracy.</p>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1">
                      Start Test <ChevronRight size={14} />
                    </span>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -5 }}
                    onClick={() => setActiveTab('dashboard')}
                    className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                  >
                    <div className="w-16 h-16 bg-[#fff0f0] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Users className="text-[#ef4444]" size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Patient Records</h3>
                    <p className="text-sm text-slate-500 mb-4">Manage patient history and AI diagnoses safely.</p>
                    <span className="text-xs font-bold text-red-500 uppercase tracking-widest flex items-center gap-1">
                      View All <ChevronRight size={14} />
                    </span>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                  >
                    <div className="w-16 h-16 bg-[#f0fff4] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Activity className="text-[#10b981]" size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Consult Online</h3>
                    <p className="text-sm text-slate-500 mb-4">Seamless integration for video consultations.</p>
                    <span className="text-xs font-bold text-green-500 uppercase tracking-widest flex items-center gap-1">
                      Soon <ChevronRight size={14} />
                    </span>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -5 }}
                    onClick={() => setActiveTab('devops')}
                    className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group lg:col-span-1"
                  >
                    <div className="w-16 h-16 bg-[#faf5ff] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Settings className="text-[#8b5cf6]" size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Cloud Ops</h3>
                    <p className="text-sm text-slate-500 mb-4">Monitor server health & GCP infrastructure.</p>
                    <span className="text-xs font-bold text-purple-600 uppercase tracking-widest flex items-center gap-1">
                      Monitor <ChevronRight size={14} />
                    </span>
                  </motion.div>
                </div>

                <HealthArticles />

                {/* App Download Banner */}
                <div className="bg-[#28328c] rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                  <div className="flex-1 space-y-6 z-10 text-center md:text-left">
                    <h2 className="text-4xl font-bold">Download the Vita-Core App</h2>
                    <p className="text-white/70 text-lg leading-relaxed max-w-md">Access AI-powered health diagnostics, book lab tests, and manage reports on the go - 24/7 from your phone.</p>
                    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                      <div className="bg-black/40 backdrop-blur px-6 py-3 rounded-xl border border-white/10 flex items-center gap-3 cursor-pointer hover:bg-black/60 transition-all">
                        <Tablet size={24} />
                        <div>
                          <p className="text-[10px] opacity-60 leading-none">GET IT ON</p>
                          <p className="font-bold text-sm">Google Play</p>
                        </div>
                      </div>
                      <div className="bg-black/40 backdrop-blur px-6 py-3 rounded-xl border border-white/10 flex items-center gap-3 cursor-pointer hover:bg-black/60 transition-all">
                        <ShieldCheck size={24} />
                        <div>
                          <p className="text-[10px] opacity-60 leading-none">DOWNLOAD ON THE</p>
                          <p className="font-bold text-sm">App Store</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex justify-center z-10">
                    <div className="w-64 h-96 bg-white/10 rounded-t-[40px] border-x border-t border-white/20 p-4 pb-0 flex flex-col items-center">
                        <div className="w-full h-full bg-white rounded-t-3xl overflow-hidden shadow-2xl">
                          <div className="bg-blue-600 p-4 text-white text-center">
                             <div className="w-8 h-8 bg-white/20 rounded mx-auto mb-2" />
                             <p className="text-[10px] font-bold">Vita-Core AI</p>
                          </div>
                          <div className="p-4 space-y-4">
                            <div className="w-full h-3 bg-slate-100 rounded" />
                            <div className="w-3/4 h-3 bg-slate-100 rounded" />
                            <div className="aspect-square bg-blue-50 rounded-xl" />
                          </div>
                        </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Activity className="text-blue-600" />
                    <h3 className="text-xl font-bold text-slate-900">Live Clinical Fleet Health</h3>
                  </div>
                  <Dashboard />
                </div>
              </motion.div>
            )}

            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
              >
                <div className="mb-8">
                    <h2 className="text-4xl font-bold mb-2 text-slate-900">Hospital Intelligence Dashboard</h2>
                    <p className="text-slate-500">Real-time clinical metrics & infrastructure logs.</p>
                </div>
                <Dashboard />
                <div className="mt-12 p-12 bg-white rounded-3xl border border-slate-200 flex flex-col items-center justify-center text-center h-80 shadow-sm">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                        <LayoutDashboard size={32} className="text-slate-300" />
                    </div>
                    <p className="text-slate-500 font-medium max-w-md">No patient selected. Please use the AI Analyzer Suite to begin a new diagnostics session.</p>
                </div>
              </motion.div>
            )}

            {activeTab === 'analyze' && (
              <motion.div
                key="analyze"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-4xl mx-auto"
              >
                {!currentPatient ? (
                   <PatientForm onSave={handlePatientSave} />
                ) : (
                  <div className="space-y-8">
                    <div className="flex items-center justify-between p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                                {currentPatient.name.charAt(0)}
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Active Subject</p>
                                <h3 className="text-xl font-bold text-slate-900">{currentPatient.name}</h3>
                            </div>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="text-right">
                                <p className="text-xs text-slate-400 uppercase font-bold">Biometrics</p>
                                <p className="text-sm font-bold text-slate-900">{currentPatient.age}y • {currentPatient.gender}</p>
                            </div>
                            <button 
                                onClick={() => setCurrentPatient(null)}
                                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-bold transition-all"
                            >
                                Reset Context
                            </button>
                        </div>
                    </div>
                    <ReportAnalyzer patient={currentPatient} />
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'devops' && (
              <motion.div
                key="devops"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="mb-12 text-center max-w-2xl mx-auto">
                    <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Settings className="text-blue-600" size={32} />
                    </div>
                    <h2 className="text-4xl font-bold mb-4 text-slate-900 tracking-tight">System Infrastructure</h2>
                    <p className="text-slate-500 italic">Manage your GCP deployment, Prometheus scrapers, and AI model endpoints.</p>
                </div>
                <DevOpsSection />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-[#1c2466] py-20 px-6 text-white/70">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-1 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <Stethoscope size={24} className="text-blue-600" />
                </div>
                <span className="font-bold tracking-tighter text-xl text-white">VITA-CORE AI</span>
              </div>
              <p className="text-sm leading-relaxed">
                Empowering healthcare with state-of-the-art AI diagnostics and cloud-native clinical management tools.
              </p>
              <div className="flex gap-4">
                {[Facebook, Twitter, Linkedin, Github].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs">For Patients</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Search for Doctors</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AI Report Analysis</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Book Diagnostic Tests</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Health Wiki</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs">For Doctors</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Clinical Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GCP Infrastructure</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Doctor Profile</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vita-Core Pro</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Compliance</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">HIPAA Standards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Data Security</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Contact</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li className="flex items-center gap-3"><Phone size={14} className="text-blue-400" /> +1 (800) VITA-CORE</li>
                <li className="flex items-center gap-3"><Mail size={14} className="text-blue-400" /> support@vitacore.ai</li>
                <li className="pt-4">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <p className="text-[10px] font-bold text-white mb-2 tracking-widest uppercase">System Status</p>
                    <div className="flex items-center gap-2 text-[10px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      All Systems Operational
                    </div>
                  </div>
                </li>
              </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-widest">
            <p>© 2026 Vita-Core Medical Intelligence. All rights reserved.</p>
            <div className="flex gap-8">
              <span>Environment: Production v2.4.0</span>
              <span>Cloud Region: global-pathology-service</span>
            </div>
        </div>
      </footer>
    </div>
  );
}
