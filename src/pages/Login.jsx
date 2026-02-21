import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen, Search, AlertCircle, ChevronLeft } from 'lucide-react';
import { students } from '../data/students';

const Login = () => {
    const navigate = useNavigate();
    const [dob, setDob] = useState('');
    const [studentClass, setStudentClass] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!dob || !studentClass) {
            setError('Please fill in all fields');
            return;
        }

        const foundStudent = students.find(
            (s) => s.dob === dob && s.class === studentClass
        );

        if (foundStudent) {
            // Store student info in session/state (for demo purposes using local storage)
            localStorage.setItem('currentStudent', JSON.stringify(foundStudent));
            navigate('/result');
        } else {
            setError('No matching record found. Please check your details.');
        }
    };

    const classes = [
        'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
        'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'
    ];

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col justify-center items-center p-6 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 left-0 -translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary-100 rounded-full blur-3xl opacity-30 pointer-events-none" />
            <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 w-[400px] h-[400px] bg-accent-100 rounded-full blur-3xl opacity-30 pointer-events-none" />

            <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => navigate('/')}
                className="absolute top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors font-medium"
            >
                <ChevronLeft className="w-5 h-5" />
                Back to Home
            </motion.button>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center shadow-xl shadow-primary-600/30 mx-auto mb-6">
                        <GraduationCap className="text-white w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold font-heading text-slate-900 mb-2">Check Result</h2>
                    <p className="text-slate-500">Enter your credentials to access your report</p>
                </div>

                <div className="glass-card p-8 rounded-[2rem] shadow-xl shadow-slate-200/50">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 border border-red-100"
                            >
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                {error}
                            </motion.div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 ml-1 flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-primary-500" />
                                Date of Birth
                            </label>
                            <input
                                type="date"
                                value={dob}
                                onChange={(e) => setDob(e.target.value)}
                                className="input-field"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 ml-1 flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-primary-500" />
                                Select Class
                            </label>
                            <div className="relative">
                                <select
                                    value={studentClass}
                                    onChange={(e) => setStudentClass(e.target.value)}
                                    className="input-field appearance-none"
                                    required
                                >
                                    <option value="">Choose your class</option>
                                    {classes.map((c, i) => (
                                        <option key={i} value={i + 1}>
                                            {c}
                                        </option>
                                    ))}
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    <BookOpen className="w-4 h-4" />
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary w-full group py-4">
                            <span className="flex items-center gap-2">
                                Find My Result
                                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </span>
                        </button>
                    </form>
                </div>

                <p className="text-center mt-8 text-slate-400 text-sm">
                    Having trouble? Contact the administration desk.
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
