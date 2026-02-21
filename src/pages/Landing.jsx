import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#f8fafc] overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] bg-primary-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[500px] h-[500px] bg-accent-100 rounded-full blur-3xl opacity-40 pointer-events-none" />

            {/* Navigation */}
            <nav className="relative z-10 container mx-auto px-6 py-8 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-600/20">
                        <GraduationCap className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold font-heading text-slate-800 tracking-tight">Madrasa Result</span>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 container mx-auto px-6 pt-12 pb-24 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl"
                >
                    <div className="inline-flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-full shadow-sm mb-8">
                        <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse"></span>
                        <span className="text-sm font-medium text-slate-600">Annual Exam Result 2026 is LIVE</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold font-heading mb-6 tracking-tight text-slate-900 leading-[1.1]">
                        Unlock Your <span className="gradient-text">Academic Journey</span> Today
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                        Welcome to the Madrasa Annual Exam Result Portal. Check your performance, celebrate your success, and plan your next steps with our secure digital platform.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button
                            onClick={() => navigate('/login')}
                            className="btn-primary w-full sm:w-auto text-lg"
                        >
                            Check Your Result
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </motion.div>

                {/* Feature grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="glass-card p-8 rounded-3xl"
                    >
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold font-heading mb-3 text-slate-800">Secure Access</h3>
                        <p className="text-slate-600">Your data is protected and accessible only with valid credentials.</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="glass-card p-8 rounded-3xl"
                    >
                        <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                            <Clock className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold font-heading mb-3 text-slate-800">Instant Results</h3>
                        <p className="text-slate-600">Get your exam reports immediately without waiting in long queues.</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="glass-card p-8 rounded-3xl"
                    >
                        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                            <Award className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold font-heading mb-3 text-slate-800">Verified Grades</h3>
                        <p className="text-slate-600">Accurate grading system verified by Madrasa officials.</p>
                    </motion.div>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 py-12 text-center text-slate-400 text-sm">
                <p>© 2026 Madrasa Education Board. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Landing;
