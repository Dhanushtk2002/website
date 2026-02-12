'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Play,
    Lock,
    Unlock,
    CheckCircle,
    Clock,
    Star,
    Users,
    Calendar,
    Share2,
    Heart,
    ChevronDown,
    ChevronUp,
    FileText,
    Award,
    ShieldCheck,
    Globe
} from 'lucide-react';

const CoursePage = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [expandedModules, setExpandedModules] = useState({ 0: true }); // Open first module by default

    const toggleModule = (index) => {
        setExpandedModules(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const [allCourses, setAllCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/courses');
                if (!response.ok) {
                    throw new Error('Failed to fetch courses');
                }
                const data = await response.json();
                setAllCourses(data);
                // Removed auto-selection to show catalog first
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    const handleCourseSelect = (course) => {
        setSelectedCourse(course);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleBackToCatalog = () => {
        setSelectedCourse(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#02040a] flex items-center justify-center text-white">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#A3D861]"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#02040a] flex items-center justify-center text-white">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-500 mb-2">Error</h2>
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-[#A3D861] text-black rounded hover:bg-[#A3D861]/90">Retry</button>
                </div>
            </div>
        );
    }

    // --- CATALOG VIEW ---
    if (!selectedCourse) {
        return (
            <div className="min-h-screen bg-[#02040a] text-white font-sans selection:bg-[#A3D861] selection:text-black pb-20">
                {/* Hero Section for Catalog */}
                <div className="relative bg-[#050a14] border-b border-white/5 overflow-hidden py-16 lg:py-24">
                    {/* Header/Nav Overlay */}
                    <div className="absolute top-0 left-0 w-full p-6 flex justify-end z-50">
                        <Link href="/login">
                            <button className="px-6 py-2 rounded-lg border border-white/10 text-white font-medium hover:bg-white/5 transition-colors text-sm">
                                Login
                            </button>
                        </Link>
                    </div>

                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                        <div className="absolute -top-20 -right-20 w-64 h-64 lg:w-96 lg:h-96 bg-[#0395B2] opacity-10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] bg-[#A3D861] opacity-5 rounded-full blur-3xl"></div>
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    </div>

                    <div className="relative max-w-7xl mx-auto px-4 lg:px-6 text-center z-10">
                        <h1 className="text-4xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 lg:mb-6">
                            Unlock Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A3D861] to-[#0395B2]">Potential</span>
                        </h1>
                        <p className="text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto">
                            Explore our premium courses designed to take your skills to the next level.
                        </p>
                    </div>
                </div>

                {/* Course Grid */}
                <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {allCourses.map((course) => (
                            <div
                                key={course._id}
                                onClick={() => handleCourseSelect(course)}
                                className="bg-[#0a0f1a] border border-white/10 rounded-2xl overflow-hidden hover:border-[#A3D861]/50 transition-all cursor-pointer group flex flex-col h-full hover:-translate-y-2 shadow-lg hover:shadow-[#A3D861]/10"
                            >
                                <div className="relative aspect-video overflow-hidden bg-gray-800">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#0395B2]/20 to-[#A3D861]/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                        <Play size={40} className="text-white/20" />
                                    </div>
                                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white border border-white/10">
                                        {course.level}
                                    </div>
                                </div>
                                <div className="p-5 lg:p-6 flex flex-col flex-1">
                                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-[#A3D861] transition-colors">{course.title}</h3>
                                    <p className="text-gray-400 text-xs mb-4">{course.instructor}</p>

                                    <div className="flex items-center gap-1.5 mb-4">
                                        <span className="font-bold text-[#e59819] text-sm">{course.rating}</span>
                                        <div className="flex text-[#e59819]">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={14} fill="currentColor" className={i >= Math.floor(course.rating) ? "opacity-40" : ""} />
                                            ))}
                                        </div>
                                        <span className="text-gray-500 text-xs">({course.reviews})</span>
                                    </div>

                                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex items-baseline gap-2">
                                            <span className="font-bold text-white text-lg">{course.price}</span>
                                            <span className="text-gray-500 text-xs line-through">{course.originalPrice}</span>
                                        </div>
                                        <button className="text-[#A3D861] text-sm font-bold group-hover:underline">View Details</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // --- DETAILS VIEW ---
    const courseData = selectedCourse;

    return (
        <div className="min-h-screen bg-[#02040a] text-white font-sans selection:bg-[#A3D861] selection:text-black pb-20">

            {/* --- HERO SECTION --- */}
            <div className="relative bg-[#050a14] border-b border-white/5 overflow-hidden">
                {/* Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute -top-20 -right-20 w-64 h-64 lg:w-96 lg:h-96 bg-[#0395B2] opacity-10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] bg-[#A3D861] opacity-5 rounded-full blur-3xl"></div>
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-20 flex flex-col lg:flex-row gap-8 lg:gap-12">

                    {/* Left Content */}
                    <div className="flex-1 space-y-4 lg:space-y-6 z-10 text-center lg:text-left">
                        {/* Breadcrumbs */}
                        <div className="text-sm text-gray-400 flex items-center justify-center lg:justify-start gap-2 mb-2 lg:mb-4 overflow-x-auto whitespace-nowrap">
                            <span className="hover:text-white cursor-pointer transition-colors" onClick={handleBackToCatalog}>Home</span>
                            <span className="text-gray-600">/</span>
                            <span className="hover:text-white cursor-pointer transition-colors" onClick={handleBackToCatalog}>Courses</span>
                            <span className="text-gray-600">/</span>
                            <span className="text-[#A3D861] truncate max-w-[150px] lg:max-w-[200px]">{courseData.title}</span>
                        </div>

                        <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                            {courseData.title}
                        </h1>

                        <p className="text-lg lg:text-xl text-gray-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                            {courseData.subtitle}
                        </p>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 lg:gap-4 text-sm font-medium">
                            <div className="flex items-center gap-1 bg-[#A3D861]/10 px-3 py-1 rounded-full text-[#A3D861] border border-[#A3D861]/20">
                                <span className="bg-[#A3D861] text-black text-xs px-1.5 rounded font-bold mr-1">BESTSELLER</span>
                                <span>{courseData.rating} Rating</span>
                            </div>
                            <div className="flex items-center gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" className={i >= Math.floor(courseData.rating) ? "opacity-50" : ""} />
                                ))}
                                <span className="text-gray-400 ml-1">({courseData.reviews} ratings)</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-300">
                                <Users size={16} />
                                <span>{courseData.students?.toLocaleString()} students</span>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:gap-6 text-sm text-gray-400 pt-2">
                            <div className="flex items-center gap-2">
                                <span className="text-gray-500">Created by</span>
                                <a href="#" className="text-[#0395B2] hover:underline font-semibold">{courseData.instructor}</a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar size={16} />
                                <span>Last updated {courseData.lastUpdated}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Globe size={16} />
                                <span>{courseData.language}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Placeholder (Desktop only - creates space for the floating card) */}
                    <div className="hidden lg:block w-[380px] shrink-0"></div>
                </div>
            </div>


            {/* --- CONTENT WRAPPER --- */}
            <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 relative">

                <div className="flex flex-col-reverse lg:grid lg:grid-cols-3 gap-10">

                    {/* === LEFT COLUMN (MAIN CONTENT) === */}
                    <div className="lg:col-span-2 space-y-8 lg:space-y-10">

                        {/* What you'll learn (Box) */}
                        <div className="border border-white/10 rounded-2xl p-5 lg:p-6 bg-white/5">
                            <h2 className="text-xl lg:text-2xl font-bold text-white mb-4 lg:mb-6">What you'll learn</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
                                {courseData.whatYouWillLearn?.map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <CheckCircle size={20} className="text-[#A3D861] shrink-0 mt-0.5" />
                                        <span className="text-gray-300 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Course Content (Accordion) */}
                        <div>
                            <h2 className="text-xl lg:text-2xl font-bold text-white mb-4">Course Content</h2>
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-400 mb-4 gap-2">
                                <span>{courseData.curriculum.length} sections • {courseData.lecturesCount} lectures • {courseData.duration} total length</span>
                                <button className="text-[#0395B2] font-semibold hover:text-[#A3D861] transition-colors text-left sm:text-right">Expand all sections</button>
                            </div>

                            <div className="border border-white/10 rounded-xl overflow-hidden divide-y divide-white/10">
                                {courseData.curriculum.length > 0 ? (
                                    courseData.curriculum.map((module, index) => (
                                        <div key={index} className="bg-[#0a0f1a]">
                                            {/* Accordion Header */}
                                            <button
                                                onClick={() => toggleModule(index)}
                                                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors text-left"
                                            >
                                                <div className="flex items-center gap-4">
                                                    {expandedModules[index] ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
                                                    <span className="font-semibold text-white/90 text-sm lg:text-base">{module.title}</span>
                                                </div>
                                                <div className="text-sm text-gray-500 hidden sm:block">
                                                    {module.lectures.length} lectures • {module.duration}
                                                </div>
                                            </button>

                                            {/* Accordion Body */}
                                            {expandedModules[index] && (
                                                <div className="bg-black/20 divide-y divide-white/5">
                                                    {module.lectures.map((lecture, lIdx) => (
                                                        <div key={lIdx} className="flex items-center justify-between p-3 lg:p-4 pl-10 lg:pl-12 hover:bg-white/5 transition-colors group cursor-pointer">
                                                            <div className="flex items-center gap-3">
                                                                <div className="bg-white/10 p-1.5 rounded-full text-gray-400 group-hover:text-[#A3D861] transition-colors">
                                                                    <Play size={14} fill="currentColor" />
                                                                </div>
                                                                <div>
                                                                    <span className="text-gray-300 text-sm group-hover:text-white transition-colors block">{lecture.title}</span>
                                                                    {lecture.free && <span className="text-[#0395B2] text-xs font-semibold mt-0.5 inline-block">Preview</span>}
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                                                {lecture.free ?
                                                                    <span className="text-gray-400">Preview</span> :
                                                                    (lIdx % 3 === 0 ? <Lock size={14} /> : <span className="text-gray-600">Locked</span>)
                                                                }
                                                                <span className="hidden sm:inline">{lecture.time}</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    <div className="p-4 text-center text-gray-500">No content available yet.</div>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h2 className="text-xl lg:text-2xl font-bold text-white mb-4">Description</h2>
                            <div
                                className="prose prose-invert prose-p:text-gray-300 prose-headings:text-white prose-li:text-gray-300 max-w-none text-sm lg:text-base"
                                dangerouslySetInnerHTML={{ __html: courseData.description }}
                            />
                        </div>

                        {/* Instructor */}
                        <div>
                            <h2 className="text-xl lg:text-2xl font-bold text-white mb-6">Instructor</h2>
                            <div className="flex flex-col sm:flex-row gap-6 items-start">
                                <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-br from-[#0395B2] to-[#A3D861] p-[2px] shrink-0">
                                    <img src="https://i.pravatar.cc/150?u=sarah" alt="Instructor" className="rounded-full w-full h-full object-cover border-2 border-[#02040a]" />
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div>
                                        <h3 className="text-lg lg:text-xl font-bold text-[#A3D861] underline underline-offset-4 decoration-[#A3D861]/30">{courseData.instructor}</h3>
                                        <p className="text-gray-400 text-sm mt-1">Senior Software Engineer & Architecture Consultant</p>
                                    </div>

                                    <div className="flex items-center gap-4 lg:gap-6 text-sm text-white font-medium flex-wrap">
                                        <div className="flex items-center gap-2"><Star size={16} /> <span>{courseData.rating} Rating</span></div>
                                        <div className="flex items-center gap-2"><Award size={16} /> <span>250k+ Reviews</span></div>
                                        <div className="flex items-center gap-2"><Users size={16} /> <span>1.2m Students</span></div>
                                    </div>

                                    <p className="text-gray-300 text-sm leading-relaxed">
                                        Dr. Sarah Mitchell is a Lead Software Engineer with over 15 years of experience building scalable applications for Tech Giants. She loves teaching complex topics in a simple, approachable way.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* === RIGHT COLUMN (STICKY SIDEBAR) === */}
                    <div className="relative lg:col-span-1">
                        {/*
                            On Desktop: Sticky and overlaps hero (-mt-96)
                            On Mobile: Normal positioning, no overlap (mt-0)
                        */}
                        <div className="lg:sticky lg:top-8 mt-0 lg:-mt-96 pt-0 lg:pt-0 z-20">

                            {/* Floating Course Card */}
                            <div className="bg-[#0a0f1a] border border-white/10 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden backdrop-blur-md">

                                {/* Video Preview Image */}
                                <div className="relative aspect-video group cursor-pointer overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                                        alt="Course Preview"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center pl-1 shadow-[0_0_30px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform">
                                            <Play size={32} fill="black" className="text-black" />
                                        </div>
                                    </div>
                                    <div className="absolute bottom-4 left-0 w-full text-center">
                                        <span className="text-white font-bold text-sm drop-shadow-md">Preview this course</span>
                                    </div>
                                </div>

                                <div className="p-5 lg:p-6 space-y-5 lg:space-y-6">
                                    <div className="flex items-baseline gap-3">
                                        <span className="text-3xl font-black text-white">{courseData.price}</span>
                                        <span className="text-lg text-gray-500 line-through">{courseData.originalPrice}</span>
                                        <span className="text-sm font-bold text-[#A3D861]">50% OFF</span>
                                    </div>

                                    <div className="space-y-3">
                                        <Link href="/register" className="block w-full">
                                            <button className="w-full bg-[#A3D861] hover:bg-[#A3D861]/90 text-black font-black text-lg py-3 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(163,216,97,0.39)] hover:shadow-[0_6px_20px_rgba(163,216,97,0.23)] active:scale-[0.98] cursor-pointer">
                                                Enroll Now
                                            </button>
                                        </Link>
                                        <div className="grid grid-cols-2 gap-3">
                                            <button className="flex items-center justify-center gap-2 border border-white/10 py-2.5 rounded-lg hover:bg-white/5 transition-colors text-sm font-medium">
                                                <Heart size={18} /> Wishlist
                                            </button>
                                            <button className="flex items-center justify-center gap-2 border border-white/10 py-2.5 rounded-lg hover:bg-white/5 transition-colors text-sm font-medium">
                                                <Share2 size={18} /> Share
                                            </button>
                                        </div>
                                    </div>

                                    <p className="text-center text-xs text-gray-500">30-Day Money-Back Guarantee</p>

                                    <div className="space-y-3 text-sm text-gray-300">
                                        <h4 className="font-bold text-white">This course includes:</h4>
                                        <div className="flex items-center gap-3"><Clock size={16} className="text-[#0395B2]" /> {courseData.duration} on-demand video</div>
                                        <div className="flex items-center gap-3"><FileText size={16} className="text-[#0395B2]" /> 12 Articles & 5 Resources</div>
                                        <div className="flex items-center gap-3"><ShieldCheck size={16} className="text-[#0395B2]" /> Full lifetime access</div>
                                        <div className="flex items-center gap-3"><Clock size={16} className="text-[#0395B2]" /> Access on mobile and TV</div>
                                        <div className="flex items-center gap-3"><Award size={16} className="text-[#0395B2]" /> Certificate of completion</div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* --- OTHER COURSES SECTION (Link back to catalog for UX) --- */}
            <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-16 border-t border-white/10 text-center">
                <button onClick={handleBackToCatalog} className="text-[#A3D861] hover:text-white font-bold text-lg transition-colors border-b border-[#A3D861] pb-1 hover:border-white">
                    View All Courses
                </button>
            </div>

        </div>
    );
};

export default CoursePage;
