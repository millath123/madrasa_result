import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Trophy,
    XCircle,
    ChevronLeft,
    RefreshCcw,
    Download,
    Printer,
    GraduationCap,
    Calendar,
    User,
    CheckCircle2
} from 'lucide-react';

const Result = () => {
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);

    useEffect(() => {
        const data = localStorage.getItem('currentStudent');
        if (data) {
            setStudent(JSON.parse(data));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    if (!student) return null;

    const isPass = student.result === 'pass';

    return (
        <div className="min-h-screen bg-[#f8fafc] p-6">
            <div className="max-w-4xl mx-auto py-8">
                {/* Header Actions */}
                <div className="flex justify-between items-center mb-8">
                    <button
                        onClick={() => navigate('/login')}
                        className="flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors font-medium"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Check Another
                    </button>
                    <div className="flex gap-3">
                        <button className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-slate-600 shadow-sm">
                            <Printer className="w-5 h-5" />
                        </button>
                        <button className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-slate-600 shadow-sm">
                            <Download className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Result Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 overflow-hidden border border-slate-100"
                >
                    {/* Header Banner */}
                    <div className={`py-12 px-8 text-center text-white relative overflow-hidden ${isPass ? 'bg-emerald-600' : 'bg-rose-600'
                        }`}>
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <GraduationCap className="w-32 h-32 rotate-12" />
                        </div>

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', damping: 10, delay: 0.2 }}
                            className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-md rounded-full mb-6"
                        >
                            {isPass ? (
                                <Trophy className="w-12 h-12 text-white" />
                            ) : (
                                <XCircle className="w-12 h-12 text-white" />
                            )}
                        </motion.div>

                        <h2 className="text-4xl font-extrabold font-heading mb-3">
                            {isPass ? 'Success!' : 'Keep Trying'}
                        </h2>
                        <p className="text-white/80 text-lg font-medium">
                            {isPass
                                ? '🎉 Congratulations! You have successfully passed.'
                                : 'Better luck next time. Keep working hard!'}
                        </p>
                    </div>

                    {/* Student Profile Info */}
                    <div className="p-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                            <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-3xl">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary-600">
                                    <User className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Student Name</p>
                                    <p className="text-lg font-bold text-slate-800">{student.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-3xl">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary-600">
                                    <GraduationCap className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Class</p>
                                    <p className="text-lg font-bold text-slate-800">{student.class}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-3xl">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary-600">
                                    <Calendar className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Date of Birth</p>
                                    <p className="text-lg font-bold text-slate-800">{student.dob}</p>
                                </div>
                            </div>
                        </div>

                        {/* Score Details */}
                        <h3 className="text-xl font-bold font-heading text-slate-800 mb-6 flex items-center gap-3">
                            <CheckCircle2 className="w-6 h-6 text-primary-600" />
                            Subject Breakdown
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {Object.entries(student.scores || {}).map(([subject, score], index) => (
                                <motion.div
                                    key={subject}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + (index * 0.1) }}
                                    className="flex items-center justify-between p-5 border border-slate-100 rounded-2xl hover:border-primary-100 hover:bg-primary-50/30 transition-all group"
                                >
                                    <span className="font-semibold text-slate-600 uppercase tracking-wide text-sm group-hover:text-primary-700 transition-colors">
                                        {subject}
                                    </span>
                                    <div className="flex items-center gap-4">
                                        <div className="h-2 w-24 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${score >= 40 ? 'bg-primary-500' : 'bg-rose-500'}`}
                                                style={{ width: `${score}%` }}
                                            />
                                        </div>
                                        <span className={`font-bold text-lg ${score >= 40 ? 'text-slate-800' : 'text-rose-600'}`}>
                                            {score}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Action Footer */}
                        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
                            <p className="text-slate-400 text-sm flex items-center gap-2 leading-none">
                                <ShieldCheck className="w-4 h-4" />
                                Verified Digital Transcript
                            </p>
                            <button
                                onClick={() => navigate('/')}
                                className="flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 transition-colors px-6 py-3 bg-primary-50 rounded-2xl hover:bg-primary-100 shadow-sm active:scale-95 duration-200"
                            >
                                <RefreshCcw className="w-4 h-4" />
                                Back to Home
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Mini Helper components for the icons to work */}
        </div>
    );
};

// Helper component for shield check icon if missing in lucide import
const ShieldCheck = ({ className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
    </svg>
);

export default Result;
