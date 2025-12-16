import React, { useState } from 'react';
import { VideoContent, User, AppView } from './types';
import { VideoCard } from './components/VideoCard';
import { UploadModal } from './components/UploadModal';
import { PaymentModal } from './components/PaymentModal';
import { LoginModal } from './components/LoginModal';
import { Button } from './components/Button';
import { Video, Plus, Search, LayoutGrid, UserCircle, ChevronLeft, BarChart3, DollarSign, Eye, ShoppingBag, ArrowRight, Check, PlayCircle, Star, Crown, LogOut, ShieldCheck } from 'lucide-react';

const GUEST_USER: User = {
  id: 'user_guest',
  name: 'Guest User',
  role: 'GUEST',
  balance: 0,
  unlockedTiers: []
};

const ADMIN_USER: User = {
  id: 'user_admin',
  name: 'Administrator',
  role: 'ADMIN',
  balance: 1000000,
  unlockedTiers: ['ORDINARY', 'VIP'] // Admins can see everything
};

const INITIAL_VIDEOS: VideoContent[] = [
  {
    id: '2',
    title: 'Exclusive Weekend Vibe',
    description: 'Check out the best spots to hang out this weekend. Only for the real ones.',
    thumbnailUrl: 'https://picsum.photos/id/15/640/360',
    isLocked: true,
    tier: 'ORDINARY',
    price: 5500,
    author: 'Admin',
    tags: ['Vlog', 'Party', 'Ordinary'],
    views: 8900,
    sales: 856,
    uploadDate: '2023-11-02'
  },
  {
    id: '1',
    title: 'Night Life in Kampala - VIP Access',
    description: 'Exclusive footage from the top clubs. Uncensored and extended cuts available only for VIP members.',
    thumbnailUrl: 'https://picsum.photos/id/1/640/360',
    isLocked: true,
    tier: 'VIP',
    price: 11000,
    author: 'Admin',
    tags: ['Nightlife', 'VIP', 'Party'],
    views: 12050,
    sales: 142,
    uploadDate: '2023-10-15'
  },
  {
    id: '3',
    title: 'Private Beach Party',
    description: 'What happens at the beach stays at the beach. Full coverage.',
    thumbnailUrl: 'https://picsum.photos/id/24/640/360',
    isLocked: true,
    tier: 'VIP',
    price: 11000,
    author: 'Admin',
    tags: ['Beach', 'VIP', 'Summer'],
    views: 4500,
    sales: 89,
    uploadDate: '2023-09-20'
  }
];

export default function App() {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [videos, setVideos] = useState<VideoContent[]>(INITIAL_VIDEOS);
  const [user, setUser] = useState<User>(GUEST_USER);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [selectedVideoForPayment, setSelectedVideoForPayment] = useState<VideoContent | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoContent | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'VIP' | 'ORDINARY'>('ALL');

  // Creator Dashboard Calculations (Showing stats for Admin content)
  const myVideos = videos.filter(v => v.author === 'Admin');
  const totalRevenue = myVideos.reduce((sum, v) => sum + (v.price * v.sales), 0);
  const totalViews = myVideos.reduce((sum, v) => sum + v.views, 0);
  const totalSales = myVideos.reduce((sum, v) => sum + v.sales, 0);

  const filteredVideos = videos.filter(v => {
    if (filter === 'ALL') return true;
    return v.tier === filter;
  });

  const handleUnlock = (video: VideoContent) => {
    if (user.unlockedTiers.includes(video.tier)) {
      handlePlay(video);
    } else {
      setSelectedVideoForPayment(video);
    }
  };

  const handlePaymentConfirm = () => {
    if (selectedVideoForPayment) {
      const tierToUnlock = selectedVideoForPayment.tier;
      
      if (!user.unlockedTiers.includes(tierToUnlock)) {
        setUser(prev => ({
          ...prev,
          unlockedTiers: [...prev.unlockedTiers, tierToUnlock]
        }));
      }

      setVideos(prev => prev.map(v => 
        v.id === selectedVideoForPayment.id 
          ? { ...v, sales: (v.sales || 0) + 1 }
          : v
      ));

      setSelectedVideoForPayment(null);
    }
  };

  const handlePlay = (video: VideoContent) => {
    setActiveVideo(video);
    setView(AppView.PLAYER);
  };

  const handleUpload = (newVideo: VideoContent) => {
    setVideos([newVideo, ...videos]);
    setIsUploadModalOpen(false);
  };

  const isUnlocked = (video: VideoContent) => {
    // Admin always has access
    if (user.role === 'ADMIN') return true;
    return !video.isLocked || user.unlockedTiers.includes(video.tier) || video.author === user.name;
  };

  // Helper to switch to feed with a specific filter
  const navigateToFeed = (targetFilter: 'ALL' | 'VIP' | 'ORDINARY' = 'ALL') => {
    setFilter(targetFilter);
    setView(AppView.FEED);
    window.scrollTo(0, 0);
  };

  const handleLoginRequest = () => {
    setIsLoginModalOpen(true);
  };

  const handleLogin = (password: string) => {
    if (password === 'admin123') {
      setUser(ADMIN_USER);
      setView(AppView.STUDIO); // Auto redirect to studio on login
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUser(GUEST_USER);
    setView(AppView.LANDING);
  };

  const handleStudioClick = () => {
    if (user.role === 'ADMIN') {
      setView(AppView.STUDIO);
    } else {
      handleLoginRequest();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView(AppView.LANDING)}>
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Video className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-400">
                UG TWEYAGALE
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => setView(AppView.LANDING)}
                className={`text-sm font-medium transition-colors ${view === AppView.LANDING ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Home
              </button>
              <button 
                onClick={() => navigateToFeed('ALL')}
                className={`text-sm font-medium transition-colors ${view === AppView.FEED ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Browse Content
              </button>
              <button 
                onClick={() => navigateToFeed('VIP')}
                className="text-sm font-medium text-amber-500 hover:text-amber-400 transition-colors flex items-center gap-1"
              >
                <Crown className="w-4 h-4" /> VIP Access
              </button>
            </div>

            <div className="flex items-center gap-4">
              {view === AppView.FEED && (
                <div className="hidden md:block relative w-64 mr-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search videos..." 
                    className="w-full bg-slate-800 border-none rounded-full py-1.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              )}

              {/* Authentication / Studio Buttons */}
              {user.role === 'ADMIN' ? (
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setView(AppView.STUDIO)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors border border-indigo-500/30 ${view === AppView.STUDIO ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-indigo-300 hover:bg-slate-700'}`}
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span className="text-sm font-medium hidden sm:inline">Studio</span>
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                  <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-bold text-white text-xs border-2 border-slate-800">
                    AD
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <button 
                    onClick={handleStudioClick}
                    className="text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-800"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Admin Login
                  </button>
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
                    <UserCircle className="w-full h-full text-slate-400" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        
        {/* LANDING PAGE VIEW */}
        {view === AppView.LANDING && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <div className="relative h-[600px] w-full flex items-center justify-center overflow-hidden">
              {/* Background with overlay */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566737236500-c8ac43014a67?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center">
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm gradient-mask-b-0"></div>
              </div>
              
              <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-6 animate-fade-in-up">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                  </span>
                  #1 Premium Content Platform in Uganda
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                  Unlock Exclusive <br/>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">Nightlife Content</span>
                </h1>
                <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Join UG TWEYAGALE to access uncut, exclusive footage from the hottest parties and private events. Choose your level of access today.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button 
                    onClick={() => navigateToFeed('ALL')} 
                    className="px-8 py-4 text-lg !rounded-full !bg-indigo-600 hover:!bg-indigo-500 shadow-indigo-500/25 shadow-xl transition-transform hover:scale-105"
                  >
                    Start Watching <PlayCircle className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-4 text-lg !rounded-full border border-slate-600 hover:bg-slate-800"
                  >
                    View Plans
                  </Button>
                </div>
              </div>
            </div>

            {/* Features/Pricing Section */}
            <div id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-white mb-4">Choose Your Access Level</h2>
                  <p className="text-slate-400">Simple one-time payment for lifetime group access.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  {/* Ordinary Plan */}
                  <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 hover:border-indigo-500/30 transition-all hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                      <Star className="w-32 h-32" />
                    </div>
                    <div className="mb-6">
                      <h3 className="text-xl font-medium text-slate-400 mb-2">Ordinary Group</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white">5,500</span>
                        <span className="text-slate-500">UGX</span>
                      </div>
                    </div>
                    <ul className="space-y-4 mb-8 flex-1">
                      <li className="flex items-start gap-3 text-slate-300">
                        <Check className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                        <span>Access to standard nightlife vlogs</span>
                      </li>
                      <li className="flex items-start gap-3 text-slate-300">
                        <Check className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                        <span>Weekly updates</span>
                      </li>
                      <li className="flex items-start gap-3 text-slate-300">
                        <Check className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                        <span>Community comments</span>
                      </li>
                    </ul>
                    <Button onClick={() => navigateToFeed('ORDINARY')} className="w-full justify-center py-3">
                      Browse Ordinary <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* VIP Plan */}
                  <div className="bg-gradient-to-b from-slate-900 to-slate-800 rounded-3xl p-8 border border-amber-500/30 hover:border-amber-500/60 transition-all hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                      <Crown className="w-32 h-32 text-amber-500" />
                    </div>
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600"></div>
                    <div className="mb-6">
                      <div className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold mb-3 border border-amber-500/20">
                        MOST POPULAR
                      </div>
                      <h3 className="text-xl font-medium text-amber-500 mb-2">VIP Group</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white">11,000</span>
                        <span className="text-slate-500">UGX</span>
                      </div>
                    </div>
                    <ul className="space-y-4 mb-8 flex-1">
                      <li className="flex items-start gap-3 text-white font-medium">
                        <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <span>Everything in Ordinary</span>
                      </li>
                      <li className="flex items-start gap-3 text-white font-medium">
                        <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <span>Uncensored exclusive footage</span>
                      </li>
                      <li className="flex items-start gap-3 text-white font-medium">
                        <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <span>Backstage & private party access</span>
                      </li>
                      <li className="flex items-start gap-3 text-white font-medium">
                        <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <span>4K Ultra HD downloads</span>
                      </li>
                    </ul>
                    <Button 
                      onClick={() => navigateToFeed('VIP')} 
                      className="w-full justify-center py-3 !bg-amber-600 hover:!bg-amber-500"
                    >
                      Access VIP Content <Crown className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
                    <Video className="w-4 h-4 text-indigo-400" />
                  </div>
                  <span className="text-lg font-bold text-white">UG TWEYAGALE</span>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-slate-500">
                   <button onClick={handleStudioClick} className="hover:text-white transition-colors">Admin Login</button>
                   <span className="hidden md:inline">•</span>
                   <span>&copy; 2024 UG TWEYAGALE. All rights reserved.</span>
                </div>
              </div>
            </footer>
          </div>
        )}

        {/* FEED VIEW */}
        {view === AppView.FEED && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                  <LayoutGrid className="w-6 h-6 text-indigo-400" />
                  {filter === 'ALL' ? 'Latest Uploads' : `${filter} Content`}
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  Browse our collection of {filter === 'ALL' ? 'premium' : filter.toLowerCase()} videos
                </p>
              </div>
              
              <div className="flex bg-slate-800 p-1 rounded-lg self-start">
                <button 
                  onClick={() => setFilter('ALL')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === 'ALL' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                >
                  All
                </button>
                <button 
                  onClick={() => setFilter('ORDINARY')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === 'ORDINARY' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                >
                  Ordinary
                </button>
                <button 
                  onClick={() => setFilter('VIP')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === 'VIP' ? 'bg-amber-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                >
                  VIP
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
              {filteredVideos.map(video => (
                <VideoCard 
                  key={video.id} 
                  video={video} 
                  isUnlocked={isUnlocked(video)}
                  onUnlock={handleUnlock}
                  onPlay={handlePlay}
                />
              ))}
            </div>
          </div>
        )}

        {/* PLAYER VIEW */}
        {view === AppView.PLAYER && activeVideo && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <div className="max-w-5xl mx-auto">
              <Button 
                variant="ghost" 
                onClick={() => setView(AppView.FEED)} 
                className="mb-6 pl-0 hover:bg-transparent hover:text-white"
              >
                <ChevronLeft className="w-5 h-5" />
                Back to Feed
              </Button>

              <div className="bg-black rounded-2xl overflow-hidden aspect-video shadow-2xl mb-8 relative group border border-slate-800">
                {activeVideo.videoUrl ? (
                   <video 
                     src={activeVideo.videoUrl} 
                     controls 
                     className="w-full h-full"
                     poster={activeVideo.thumbnailUrl}
                     autoPlay
                   />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
                     <div className="text-center">
                       <Video className="w-20 h-20 text-slate-700 mx-auto mb-4" />
                       <p className="text-slate-500">Video Playback Simulation</p>
                     </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-white mb-2">{activeVideo.title}</h1>
                  <p className="text-slate-400 text-lg leading-relaxed mb-6">
                    {activeVideo.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeVideo.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-slate-800 text-indigo-300 text-sm border border-slate-700">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 min-w-[280px]">
                  <p className="text-sm text-slate-400 mb-1">Uploaded by</p>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                      {activeVideo.author.charAt(0)}
                    </div>
                    <p className="font-bold text-white text-lg">{activeVideo.author}</p>
                  </div>
                  <Button variant="secondary" className="w-full">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STUDIO VIEW (Protected) */}
        {view === AppView.STUDIO && user.role === 'ADMIN' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <div className="max-w-6xl mx-auto">
               <div className="flex items-center justify-between mb-8">
                 <div className="flex items-center gap-4">
                    <Button 
                      variant="ghost" 
                      onClick={() => setView(AppView.FEED)} 
                      className="pl-0 hover:bg-transparent hover:text-white"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Back
                    </Button>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                      <BarChart3 className="w-8 h-8 text-indigo-400" />
                      Admin Studio
                    </h1>
                 </div>
                 
                 <Button onClick={() => setIsUploadModalOpen(true)}>
                  <Plus className="w-4 h-4" />
                  Upload New Content
                 </Button>
               </div>

              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-slate-400 text-sm font-medium">Total Revenue</p>
                    <div className="p-2 bg-green-500/10 rounded-lg">
                      <DollarSign className="w-5 h-5 text-green-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-white">{totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })} UGX</p>
                  <p className="text-green-400 text-sm mt-2 flex items-center gap-1">
                    +12.5% <span className="text-slate-500">vs last month</span>
                  </p>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-slate-400 text-sm font-medium">Total Views</p>
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                      <Eye className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-white">{totalViews.toLocaleString()}</p>
                  <p className="text-blue-400 text-sm mt-2 flex items-center gap-1">
                    +8.2% <span className="text-slate-500">vs last month</span>
                  </p>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-slate-400 text-sm font-medium">Total Sales</p>
                    <div className="p-2 bg-indigo-500/10 rounded-lg">
                      <ShoppingBag className="w-5 h-5 text-indigo-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-white">{totalSales.toLocaleString()}</p>
                  <p className="text-indigo-400 text-sm mt-2 flex items-center gap-1">
                    +24.3% <span className="text-slate-500">vs last month</span>
                  </p>
                </div>
              </div>

              {/* Content List */}
              <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-slate-700">
                  <h2 className="text-xl font-bold text-white">Your Content</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-900/50 text-slate-400 text-xs uppercase font-semibold">
                      <tr>
                        <th className="px-6 py-4">Video</th>
                        <th className="px-6 py-4">Group</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4 text-right">Price</th>
                        <th className="px-6 py-4 text-right">Views</th>
                        <th className="px-6 py-4 text-right">Sales</th>
                        <th className="px-6 py-4 text-right">Revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {myVideos.length > 0 ? myVideos.map(video => (
                        <tr key={video.id} className="hover:bg-slate-700/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img src={video.thumbnailUrl} alt="" className="w-16 h-9 object-cover rounded bg-slate-700" />
                              <span className="font-medium text-white max-w-[200px] truncate">{video.title}</span>
                            </div>
                          </td>
                           <td className="px-6 py-4">
                            <span className={`text-xs font-bold px-2 py-1 rounded ${video.tier === 'VIP' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-700 text-slate-300'}`}>
                              {video.tier}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-400 text-sm">
                            {new Date(video.uploadDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-right font-medium text-white">
                            {video.price.toLocaleString()} UGX
                          </td>
                          <td className="px-6 py-4 text-right text-slate-300">
                            {video.views.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-right text-slate-300">
                            {video.sales.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-right font-medium text-green-400">
                            {(video.price * video.sales).toLocaleString()} UGX
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                            <div className="flex flex-col items-center gap-2">
                              <Video className="w-8 h-8 opacity-50" />
                              <p>You haven't uploaded any content yet.</p>
                              <Button variant="ghost" onClick={() => setIsUploadModalOpen(true)} className="mt-2 text-indigo-400">
                                Upload your first video
                              </Button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      {isUploadModalOpen && (
        <UploadModal 
          onClose={() => setIsUploadModalOpen(false)} 
          onUpload={handleUpload}
          currentUser={user.name}
        />
      )}

      {selectedVideoForPayment && (
        <PaymentModal 
          video={selectedVideoForPayment}
          onConfirm={handlePaymentConfirm}
          onCancel={() => setSelectedVideoForPayment(null)}
        />
      )}

      {isLoginModalOpen && (
        <LoginModal
          onClose={() => setIsLoginModalOpen(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
}