/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Shield, Coins, Radio, Video, User, Wallet, ArrowLeftRight, Zap,
  Building2, BarChart3, Bell, Lock, Smartphone, Tablet, Moon, Sun,
  Mic, MicOff, Volume2, VolumeX, Plus, Check, X, Gift, Send,
  Settings, Users, Activity, TrendingUp, Globe, HelpCircle, LogOut, ChevronRight, Copy, Award, Crown, Heart, DollarSign, Search, Wrench, MessageCircle, Share2, Sparkles, Smile, Fingerprint, Mail, Facebook, Download, Compass, Home as HomeIcon, CheckCircle2, Phone
} from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface LiveRoom {
  id: string;
  title: string;
  hostName: string;
  hostAvatar: string;
  viewers: number;
  category: string;
  type: 'stage' | 'video' | 'party' | 'audio';
  country?: string;
}

interface CoinSeller {
  id: string;
  name: string;
  avatar: string;
  price: string;
  paymentMethods: string[];
  status: string;
}

const COUNTRIES = [
  { name: 'Nigeria', code: '+234', flag: '🇳🇬' },
  { name: 'Ghana', code: '+233', flag: '🇬🇭' },
  { name: 'United States', code: '+1', flag: '🇺🇸' },
  { name: 'United Kingdom', code: '+44', flag: '🇬🇧' },
  { name: 'Philippines', code: '+63', flag: '🇵🇭' },
  { name: 'India', code: '+91', flag: '🇮🇳' },
  { name: 'Spain', code: '+34', flag: '🇪🇸' },
  { name: 'Nepal', code: '+977', flag: '🇳🇵' },
  { name: 'Kenya', code: '+254', flag: '🇰🇪' },
  { name: 'South Africa', code: '+27', flag: '🇿🇦' },
  { name: 'Canada', code: '+1', flag: '🇨🇦' },
  { name: 'United Arab Emirates', code: '+971', flag: '🇦🇪' }
];

const COIN_SELLERS: CoinSeller[] = [
  { id: '3545855', name: 'SweetheartCoinseller', avatar: '👩🏻', price: '$0.12 / 100c', paymentMethods: ['Bank', 'Binance', 'PalmPay'], status: 'Online' },
  { id: '70287414', name: 'ACE COINS', avatar: '👨🏽', price: '$0.11 / 100c', paymentMethods: ['OPay', 'PayPal', 'Revolut'], status: 'Online' },
  { id: '70637810', name: 'AADEPA AGC COINS', avatar: '👩🏾', price: '$0.12 / 100c', paymentMethods: ['Apple Pay', 'Bank', 'G Pay'], status: 'Online' }
];

export default function App() {
  // Bright, colorful light theme by default as requested
  const [darkMode, setDarkMode] = useState(false);
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'tablet'>('mobile');

  // Auth & Profile state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<'welcome' | 'signup' | 'email'>('welcome');
  const [userName, setUserName] = useState('SOFT BOSS');
  const [userPhone, setUserPhone] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [countrySearch, setCountrySearch] = useState('');
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [userId] = useState('42709202');
  const [userRole, setUserRole] = useState<'normal' | 'agency' | 'admin'>('normal');

  // Daily Check-in Modal state
  const [showCheckinModal, setShowCheckinModal] = useState(false);
  const [checkedDays, setCheckedDays] = useState<number[]>([1, 2]); // Day 1 & 2 checked

  // Wallet state (Starts at 0 coins as requested)
  const [balance, setBalance] = useState(0); // NGN
  const [goldCoins, setGoldCoins] = useState(0);
  const [diamonds, setDiamonds] = useState(0);
  const [points, setPoints] = useState(0);

  // Home Page Tabs & Filters
  const [homeTab, setHomeTab] = useState<'follow' | 'live'>('live');
  const [liveFilter, setLiveFilter] = useState<'Stage' | 'Video' | 'Party' | 'New' | 'Audio'>('Stage');
  const [exploreTab, setExploreTab] = useState<'Following' | 'Explore' | 'For You' | 'New'>('Explore');
  const [exploreFilter, setExploreFilter] = useState<'Popular' | 'Philippines' | 'Nepal' | 'India'>('Popular');

  // Live rooms list (Starts EMPTY as requested!)
  const [liveRooms, setLiveRooms] = useState<LiveRoom[]>([]);

  // Navigation page state
  const [activePage, setActivePage] = useState<
    | 'home'
    | 'exchange'
    | 'topup'
    | 'recharge'
    | 'c2c'
    | 'seller-detail'
    | 'agent-account'
    | 'opay'
    | 'success'
    | 'profile'
    | 'audio'
    | 'audio-room'
    | 'video'
    | 'agency-hosts'
    | 'admin-tools'
    | 'analytics'
    | 'earnings'
  >('home');

  const [selectedSeller, setSelectedSeller] = useState<CoinSeller | null>(null);

  // Bottom Navigation
  const [bottomNav, setBottomNav] = useState<'home' | 'explore' | 'golive' | 'messages' | 'profile'>('home');

  // Push notifications & modals
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: '1', title: 'Welcome to Soft Life ✨', message: 'Daily check-in reward available to claim!', time: 'Just now', read: false }
  ]);
  const [showNotifModal, setShowNotifModal] = useState(false);
  const [showHostToolsModal, setShowHostToolsModal] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Audio room state
  const [currentAudioRoom, setCurrentAudioRoom] = useState('Late Night Lounge');
  const [micEnabled, setMicEnabled] = useState(true);
  const [speakerEnabled, setSpeakerEnabled] = useState(true);
  const [selectedGuest, setSelectedGuest] = useState<{ name: string; photo: string; level: number; role: string; id: string } | null>(null);

  // Video Live state
  const [cameraActive, setCameraActive] = useState(false);
  const [videoSound, setVideoSound] = useState(true);
  const [viewerCount, setViewerCount] = useState(142);
  const [liveChatMessages, setLiveChatMessages] = useState([
    { user: 'Skylian', text: 'sent a Diamond Gem! 💎' },
    { user: 'Amara', text: 'Welcome to Soft Life Live! 💜' },
    { user: 'SOFT BOSS', text: 'Joined the live stream ✨' }
  ]);
  const [newChatText, setNewChatText] = useState('');
  const cameraRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    const newNotif: NotificationItem = {
      id: Date.now().toString(),
      title: 'Soft Life Activity',
      message: msg,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  useEffect(() => {
    if (activePage !== 'video' && mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(t => t.stop());
      mediaStreamRef.current = null;
      setCameraActive(false);
    }
  }, [activePage]);

  // When user authenticates, show Daily Check-in popup automatically
  const handleOAuthLogin = (provider: string) => {
    setIsAuthenticated(true);
    setShowCheckinModal(true);
    triggerToast(`Authenticated via ${provider} OAuth 2.0.`);
    setActivePage('home');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setShowCheckinModal(true);
    triggerToast(`Welcome to Soft Life, ${userName}!`);
    setActivePage('home');
  };

  const startCamera = async () => {
    try {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(t => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      mediaStreamRef.current = stream;
      if (cameraRef.current) {
        cameraRef.current.srcObject = stream;
      }
      setCameraActive(true);
      triggerToast('Live stream started with hardware noise reduction.');
    } catch (err) {
      alert('Camera access unavailable. Using simulated HD stream.');
      setCameraActive(true);
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(t => t.stop());
      mediaStreamRef.current = null;
    }
    setCameraActive(false);
  };

  const isPrivileged = userRole === 'agency' || userRole === 'admin';

  return (
    <div className={`min-h-screen bg-pink-50/80 text-zinc-950 font-sans transition-colors duration-300`}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-pink-600 to-amber-500 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-yellow-300/30 animate-bounce">
          <Bell className="w-5 h-5 text-yellow-200 animate-pulse" />
          <span className="font-semibold text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <main className={`mx-auto transition-all duration-300 pb-28 ${deviceMode === 'tablet' ? 'max-w-3xl px-4 py-6' : 'max-w-md px-0 py-0'}`}>
        <div className={`shadow-2xl overflow-hidden relative bg-white min-h-[100vh] ${deviceMode === 'tablet' ? 'rounded-3xl border border-pink-200' : ''}`}>

          {/* 1. LOGIN / WELCOME SCREEN (EXACT 2-PART SPLIT WITHOUT OVERLAPPING) */}
          {!isAuthenticated && (
            <div className="min-h-[100vh] flex flex-col justify-between bg-zinc-950">
              {/* TOP PART - ONLY THE TIGER PICTURE FULL, NO TEXT ON TOP */}
              <div className="w-full h-[55vh] relative overflow-hidden">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-11-22_at_10.25.49_AM_1bc5c5af.jpeg"
                  alt="Soft Life Tiger Splash"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* BOTTOM PART - ONLY BUTTONS ON CLEAN DARK PINK BACKGROUND */}
              <div className="flex-1 bg-gradient-to-b from-purple-950 to-zinc-950 p-6 flex flex-col justify-between space-y-4 rounded-t-3xl shadow-2xl -mt-6 relative z-10">
                <div className="text-center">
                  <h2 className="text-lg font-bold text-amber-300">Join the Soft Life</h2>
                  <p className="text-xs text-white/80 mt-0.5">Create your account to start your journey</p>
                </div>

                <div className="space-y-3">
                  {/* Gold Button */}
                  <button
                    onClick={() => setAuthMode('signup')}
                    className="w-full py-4 rounded-2xl font-black bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 text-zinc-950 shadow-xl hover:scale-[1.01] transition-all text-sm"
                  >
                    Create Account / Sign Up
                  </button>

                  {/* Glass Button: Email */}
                  <button
                    onClick={() => handleOAuthLogin('Email')}
                    className="w-full py-3.5 px-4 rounded-2xl font-bold bg-white/10 backdrop-blur-md text-white border border-white/20 shadow hover:bg-white/20 transition-all flex items-center justify-center gap-3 text-sm"
                  >
                    <Mail className="w-4 h-4 text-amber-400" /> Continue with Email
                  </button>

                  {/* Glass Button: Facebook */}
                  <button
                    onClick={() => handleOAuthLogin('Facebook')}
                    className="w-full py-3.5 px-4 rounded-2xl font-bold bg-white/10 backdrop-blur-md text-white border border-white/20 shadow hover:bg-white/20 transition-all flex items-center justify-center gap-3 text-sm"
                  >
                    <Facebook className="w-4 h-4 text-blue-400 fill-blue-400" /> Continue with Facebook
                  </button>

                  {/* Glass Button: Fingerprint */}
                  <button
                    onClick={() => handleOAuthLogin('Biometric')}
                    className="w-full py-3.5 px-4 rounded-2xl font-bold bg-white/10 backdrop-blur-md text-white border border-white/20 shadow hover:bg-white/20 transition-all flex items-center justify-center gap-3 text-sm"
                  >
                    <Fingerprint className="w-4 h-4 text-pink-400" /> Use Fingerprint
                  </button>

                  {/* Big Gold Install App Button */}
                  <button
                    onClick={() => setShowInstallModal(true)}
                    className="w-full py-3 rounded-xl bg-amber-400 text-black font-extrabold text-xs shadow-lg flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Install App
                  </button>
                </div>

                <p className="text-[10px] text-white/70 text-center">
                  By signing up you agree to our Terms • Privacy Policy
                </p>
              </div>
            </div>
          )}

          {/* SIGN UP MODAL WITH GLOBAL COUNTRY SELECTOR */}
          {authMode === 'signup' && !isAuthenticated && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
              <div className="w-full max-w-sm rounded-3xl bg-zinc-900 border border-zinc-800 text-white p-6 shadow-2xl space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-black text-lg text-amber-400">Global Sign Up</h3>
                  <button onClick={() => setAuthMode('welcome')} className="p-1.5 rounded-xl border opacity-70"><X className="w-4 h-4" /></button>
                </div>

                <form onSubmit={handleRegister} className="space-y-3">
                  <div>
                    <label className="text-xs opacity-80 block mb-1 font-semibold">Full Name</label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      required
                      className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-sm outline-none"
                      placeholder="SOFT BOSS"
                    />
                  </div>

                  <div>
                    <label className="text-xs opacity-80 block mb-1 font-semibold">Country & Phone Number</label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowCountryPicker(true)}
                        className="p-3 rounded-xl bg-zinc-800 border border-zinc-700 text-sm font-bold flex items-center gap-1.5"
                      >
                        <span>{selectedCountry.flag}</span>
                        <span>{selectedCountry.code}</span>
                      </button>
                      <input
                        type="tel"
                        value={userPhone}
                        onChange={(e) => setUserPhone(e.target.value)}
                        required
                        className="flex-1 p-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-sm outline-none font-mono"
                        placeholder="803 123 4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs opacity-80 block mb-1 font-semibold">Account Role</label>
                    <select
                      value={userRole}
                      onChange={(e) => setUserRole(e.target.value as any)}
                      className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-sm outline-none"
                    >
                      <option value="normal">Normal User / Normal Host</option>
                      <option value="agency">Agency / Official / BD Official</option>
                      <option value="admin">Official Admin</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-amber-400 text-zinc-950 font-black shadow-lg text-sm mt-2"
                  >
                    Complete Sign Up & Claim Reward
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* COUNTRY PICKER MODAL */}
          {showCountryPicker && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
              <div className="w-full max-w-sm rounded-3xl bg-zinc-900 border border-zinc-800 text-white p-5 shadow-2xl space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-sm">Select Country</h3>
                  <button onClick={() => setShowCountryPicker(false)} className="p-1"><X className="w-4 h-4" /></button>
                </div>
                <input
                  type="text"
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Search country..."
                  className="w-full p-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-xs outline-none"
                />
                <div className="max-h-60 overflow-y-auto space-y-1">
                  {COUNTRIES.filter(c => c.name.toLowerCase().includes(countrySearch.toLowerCase())).map(c => (
                    <div
                      key={c.code + c.name}
                      onClick={() => { setSelectedCountry(c); setShowCountryPicker(false); }}
                      className="p-2.5 rounded-xl bg-zinc-800/60 hover:bg-zinc-800 flex items-center justify-between cursor-pointer text-xs"
                    >
                      <span>{c.flag} {c.name}</span>
                      <span className="font-mono text-amber-400">{c.code}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AUTHENTICATED APP SCREENS */}
          {isAuthenticated && (
            <div className="bg-white text-zinc-900 min-h-[100vh]">

              {/* HOME PAGE (BRIGHT, COLORFUL, LIGHT THEME) */}
              {activePage === 'home' && bottomNav === 'home' && (
                <div className="p-4 space-y-4 animate-fadeIn pb-24">
                  {/* Top Tabs & Icons */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-6 font-black text-base">
                      <button
                        onClick={() => setHomeTab('follow')}
                        className={`transition-colors ${homeTab === 'follow' ? 'text-amber-500 border-b-2 border-amber-500 pb-1' : 'text-zinc-400'}`}
                      >
                        Follow
                      </button>
                      <button
                        onClick={() => setHomeTab('live')}
                        className={`transition-colors ${homeTab === 'live' ? 'text-amber-500 border-b-2 border-amber-500 pb-1' : 'text-zinc-400'}`}
                      >
                        Live
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <button onClick={() => triggerToast('Search opened')} className="p-2 text-zinc-700"><Search className="w-5 h-5" /></button>
                      <button onClick={() => triggerToast('Global region selected')} className="p-2 text-amber-500"><Globe className="w-5 h-5" /></button>
                    </div>
                  </div>

                  {/* Big Banner: Fresh starts & happy returns */}
                  <div className="rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 p-5 text-white shadow-xl relative overflow-hidden flex items-center justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded-full bg-white/20 text-white font-extrabold text-[10px]">
                        🎉 SPECIAL EVENT
                      </span>
                      <h2 className="text-xl font-black mt-2 leading-tight">Fresh starts<br />& happy returns</h2>
                      <p className="text-[11px] text-white/90 mt-1">Disco balls, gifts & daily rewards waiting for you.</p>
                    </div>
                    <div className="text-4xl animate-bounce">
                      🪩🎁
                    </div>
                  </div>

                  {/* 3 Big Boxes in One Row */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div onClick={() => triggerToast('Gift rewards')} className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 font-bold shadow-md cursor-pointer space-y-2">
                      <span className="text-xs font-black uppercase tracking-wider block">Gift</span>
                      <div className="flex -space-x-2">
                        <span className="w-6 h-6 rounded-full bg-white text-[10px] flex items-center justify-center border shadow">👩🏽</span>
                        <span className="w-6 h-6 rounded-full bg-white text-[10px] flex items-center justify-center border shadow">👨🏾</span>
                        <span className="w-6 h-6 rounded-full bg-white text-[10px] flex items-center justify-center border shadow">👩🏻</span>
                      </div>
                    </div>

                    <div onClick={() => triggerToast('Gift Wall opened')} className="p-3.5 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white font-bold shadow-md cursor-pointer space-y-2">
                      <span className="text-xs font-black uppercase tracking-wider block">Gift Wall</span>
                      <div className="flex -space-x-2">
                        <span className="w-6 h-6 rounded-full bg-white/20 text-[10px] flex items-center justify-center border">👑</span>
                        <span className="w-6 h-6 rounded-full bg-white/20 text-[10px] flex items-center justify-center border">💎</span>
                        <span className="w-6 h-6 rounded-full bg-white/20 text-[10px] flex items-center justify-center border">🏆</span>
                      </div>
                    </div>

                    <div onClick={() => triggerToast('Activity Center opened')} className="p-3.5 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white font-bold shadow-md cursor-pointer space-y-2">
                      <span className="text-xs font-black uppercase tracking-wider block">Activity</span>
                      <div className="text-xl">🎊</div>
                    </div>
                  </div>

                  {/* Filter Pills (Including Audio pill) */}
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {(['Stage', 'Video', 'Party', 'New', 'Audio'] as const).map(pill => (
                      <button
                        key={pill}
                        onClick={() => {
                          setLiveFilter(pill);
                          if (pill === 'Audio') setActivePage('audio');
                        }}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${liveFilter === pill ? 'bg-blue-500 text-white shadow' : 'bg-pink-100 text-zinc-700'}`}
                      >
                        {pill}
                      </button>
                    ))}
                  </div>

                  {/* Live List (EMPTY STATE AS REQUESTED) */}
                  <div className="space-y-3 pt-2">
                    {liveRooms.length === 0 ? (
                      <div className="p-8 rounded-3xl border border-pink-200 bg-pink-50/50 text-center space-y-3">
                        <div className="text-4xl">📡</div>
                        <h3 className="font-bold text-sm text-zinc-900">No live yet. Be the first to Go Live!</h3>
                        <p className="text-xs text-zinc-600">Tap the Go Live button below or start a broadcast.</p>
                        <button
                          onClick={() => setActivePage('video')}
                          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 text-white font-black text-xs shadow-lg"
                        >
                          📹 Go Live Now
                        </button>
                      </div>
                    ) : (
                      liveRooms.map(room => (
                        <div
                          key={room.id}
                          onClick={() => setActivePage(room.type === 'audio' ? 'audio-room' : 'video')}
                          className="p-3 rounded-2xl border border-pink-200 bg-white shadow flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-pink-200 text-zinc-900 font-black flex items-center justify-center">
                              {room.hostAvatar}
                            </div>
                            <div>
                              <div className="font-bold text-sm">{room.title}</div>
                              <div className="text-[11px] text-zinc-500">Host: {room.hostName} · 🔴 LIVE</div>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-pink-600">👥 {room.viewers}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* EXPLORE / VIDEO LIVE GRID SCREEN (BRIGHT, LIGHT BACKGROUND, EXACT LAYOUT TO PICTURE) */}
              {activePage === 'video' && (
                <div className="min-h-[100vh] bg-pink-50/60 text-zinc-950 p-4 space-y-4 pb-24">
                  {/* Top Explore Tabs */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-4 font-bold text-sm">
                      {(['Following', 'Explore', 'For You', 'New'] as const).map(tab => (
                        <button
                          key={tab}
                          onClick={() => setExploreTab(tab)}
                          className={`${exploreTab === tab ? 'text-zinc-950 font-black border-b-2 border-zinc-950 pb-1 text-base' : 'text-zinc-400'}`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <Search className="w-5 h-5 text-zinc-700" />
                      <Award className="w-5 h-5 text-amber-500 fill-amber-400" />
                    </div>
                  </div>

                  {/* Filter Pills: Popular, Philippines, Nepal, India */}
                  <div className="flex gap-2 overflow-x-auto pb-1 items-center">
                    {(['Popular', 'Philippines', 'Nepal', 'India'] as const).map(pill => (
                      <button
                        key={pill}
                        onClick={() => setExploreFilter(pill)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap flex items-center gap-1.5 ${exploreFilter === pill ? 'bg-blue-600 text-white shadow' : 'bg-white border border-pink-200 text-zinc-700'}`}
                      >
                        {pill === 'Philippines' && '🇵🇭'}
                        {pill === 'Nepal' && '🇳🇵'}
                        {pill === 'India' && '🇮🇳'}
                        <span>{pill}</span>
                      </button>
                    ))}
                    <span className="text-xs text-zinc-400">⌄</span>
                  </div>

                  {/* Video Live 2-Column Grid (Bright, Colorful cards without dark overlay) */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: 'Be my top one', tag: 'PK', viewers: '78', flag: '🇵🇭', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60' },
                      { name: 'Hiiii', tag: 'Chatting', viewers: '119', flag: '🇮🇳', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=60' },
                      { name: 'PoPpO n More..', tag: 'PK', viewers: '1.9k', flag: '🇳🇵', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=60' },
                      { name: 'come in let vibe', tag: 'Daily Live', viewers: '114', flag: '🇵🇭', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60' },
                      { name: 'Your Bre...sident', tag: 'PK', viewers: '291', flag: '🇳🇵', img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&auto=format&fit=crop&q=60' },
                      { name: 'Debby', tag: 'New', viewers: '39', flag: '🇮🇳', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60' }
                    ].map((card, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setActivePage('video');
                          setCameraActive(true);
                        }}
                        className="rounded-2xl overflow-hidden bg-white border border-pink-200 shadow-md relative h-52 cursor-pointer group"
                      >
                        <img src={card.img} alt={card.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/40 text-white text-[10px] font-bold backdrop-blur-sm">
                          {card.tag}
                        </div>
                        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-xs font-bold bg-gradient-to-t from-black/80 to-transparent p-2 rounded-b-xl">
                          <span className="truncate">{card.name} {card.flag}</span>
                          <span className="text-[11px] text-emerald-300">👥 {card.viewers}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* AUDIO LIVE LIST SCREEN */}
              {activePage === 'audio' && (
                <div className="p-4 space-y-4 animate-fadeIn pb-24 bg-white text-zinc-950">
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-6 font-black text-base">
                      <button onClick={() => setActivePage('home')} className="text-zinc-400">Follow</button>
                      <button className="text-amber-500 border-b-2 border-amber-500 pb-1">Live</button>
                    </div>
                    <div className="flex items-center gap-3">
                      <Search className="w-5 h-5 text-zinc-700" />
                      <Globe className="w-5 h-5 text-amber-500" />
                    </div>
                  </div>

                  {/* Purple Banner */}
                  <div className="rounded-3xl bg-gradient-to-r from-purple-600 to-indigo-700 p-5 text-white shadow-xl flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-black">Fresh starts & happy returns</h2>
                      <p className="text-xs text-white/80 mt-0.5">Explore audio voice rooms</p>
                    </div>
                    <span className="text-3xl">🎙️</span>
                  </div>

                  {/* Audio Room Rows with MIC icon */}
                  <div className="space-y-3">
                    {[
                      { name: 'Len xu + tuyen idol', host: 'Lenxu', viewers: 16, cover: '🎵' },
                      { name: 'OFFICIAL ROOM', host: 'Soft Boss', viewers: 40, cover: '🎙️' },
                      { name: 'PH OFFICIAL ROOM', host: 'Admin', viewers: 29, cover: '⭐' }
                    ].map((room, idx) => (
                      <div
                        key={idx}
                        onClick={() => { setCurrentAudioRoom(room.name); setActivePage('audio-room'); }}
                        className="p-3.5 rounded-2xl border border-pink-200 bg-white shadow flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 font-black flex items-center justify-center text-xl">
                            {room.cover}
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-zinc-900">{room.name}</h4>
                            <p className="text-[11px] text-zinc-500 flex items-center gap-1">
                              <Mic className="w-3 h-3 text-amber-500" /> Host: {room.host} · 🔴 LIVE
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-purple-600">👥 {room.viewers}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* AUDIO ROOM INTERIOR */}
              {activePage === 'audio-room' && (
                <div className="p-4 space-y-4 animate-fadeIn bg-zinc-950 text-white min-h-[100vh] pb-24">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('audio')} className="p-2 rounded-xl border border-zinc-800">← Leave</button>
                    <h2 className="font-black text-base text-amber-400">🎙️ {currentAudioRoom}</h2>
                  </div>

                  <div className="p-6 rounded-3xl border border-zinc-800 bg-zinc-900 shadow-xl text-center space-y-4">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-400 to-pink-500 mx-auto flex items-center justify-center text-4xl shadow-xl">
                      🎙️
                    </div>
                    <div>
                      <h3 className="font-black text-xl">{currentAudioRoom}</h3>
                      <p className="text-xs text-zinc-400 mt-1">Audio Live Voice Room • Crystal Clear</p>
                    </div>

                    <div className="grid grid-cols-4 gap-3 pt-4 border-t border-zinc-800">
                      {['👩🏽', '👨🏾', '👩🏻', '🧑🏽'].map((avatar, i) => (
                        <div key={i} className="text-center">
                          <div className="w-12 h-12 rounded-full bg-zinc-800 border border-amber-400 mx-auto flex items-center justify-center text-xl">
                            {avatar}
                          </div>
                          <span className="text-[10px] text-zinc-300 mt-1 block">Speaker {i+1}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-3xl border border-zinc-800 bg-zinc-900 flex items-center justify-around">
                    <button
                      onClick={() => { setMicEnabled(!micEnabled); triggerToast(micEnabled ? 'Mic Muted' : 'Mic Unmuted'); }}
                      className={`w-14 h-14 rounded-full flex items-center justify-center text-xl shadow ${micEnabled ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-zinc-400'}`}
                    >
                      {micEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                    </button>
                  </div>
                </div>
              )}

              {/* RECHARGE COINS SCREEN (BRIGHT + COLORFUL, WHITE + LIGHT YELLOW) */}
              {activePage === 'recharge' && (
                <div className="min-h-[100vh] bg-gradient-to-b from-amber-50 via-white to-pink-50 text-zinc-950 p-4 space-y-4 pb-24">
                  <div className="flex items-center justify-between">
                    <button onClick={() => setActivePage('home')} className="p-2 rounded-xl bg-white border border-amber-200">←</button>
                    <h2 className="font-black text-base">Recharge Coins</h2>
                    <span className="text-xs font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full">Spain 🇪🇸</span>
                  </div>

                  {/* Remaining Coins Box */}
                  <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-200 border border-amber-300 shadow-md space-y-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-3xl font-black text-amber-900">{goldCoins.toLocaleString()}</div>
                        <div className="text-xs font-bold text-amber-800/80">Remaining Coins</div>
                      </div>
                      <button onClick={() => triggerToast('Coin details opened')} className="px-3.5 py-1.5 rounded-full bg-white text-amber-900 font-bold text-xs shadow">
                        Coin Details
                      </button>
                    </div>
                    <div className="text-[11px] text-orange-700 font-medium">
                      🟢 [49****23] 11-30 18:51 $0.10 recharged
                    </div>
                  </div>

                  {/* Gift Weekly Pass Banner */}
                  <div className="rounded-2xl bg-gradient-to-r from-pink-400 to-purple-500 p-4 text-white shadow flex items-center justify-between">
                    <div>
                      <h4 className="font-black text-sm">Gift Weekly Pass</h4>
                      <p className="text-[11px] opacity-90">Unlock exclusive perks</p>
                    </div>
                    <button onClick={() => triggerToast('Weekly pass opened')} className="px-4 py-1.5 rounded-xl bg-white text-pink-600 font-extrabold text-xs shadow">
                      Go &gt;
                    </button>
                  </div>

                  {/* Tabs: Recharge vs c2c */}
                  <div className="flex border-b border-amber-200 justify-around font-bold text-sm">
                    <button className="pb-2 text-amber-600 border-b-2 border-amber-500">Recharge</button>
                    <button onClick={() => setActivePage('c2c')} className="pb-2 text-zinc-500 hover:text-zinc-900">c2c (Coin Sellers)</button>
                  </div>

                  {/* Crypto / Payment options */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3.5 rounded-2xl border-2 border-amber-400 bg-amber-50 shadow-sm flex items-center justify-between">
                      <span className="font-bold text-xs">USDT (Crypto Coin)</span>
                      <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center font-black">₮</span>
                    </div>
                    <div className="p-3.5 rounded-2xl border border-zinc-200 bg-white shadow-sm flex items-center justify-between">
                      <span className="font-bold text-xs">Epay</span>
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-black">e</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-amber-200 shadow space-y-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span>Recharge Ratio:</span>
                      <span className="text-amber-600">1 USDT = 9900 coins</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold items-center">
                      <span>Network:</span>
                      <span className="text-blue-600">Select Network ⌄</span>
                    </div>
                    <div className="space-y-2 pt-2">
                      {['BNB Smart Chain (BEP20)', 'TRON (TRC20)', 'Ethereum (ERC20)'].map(net => (
                        <div key={net} className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50/60 border border-amber-100 text-xs font-medium">
                          <span>{net}</span>
                          <button onClick={() => triggerToast(`Selected ${net}`)} className="px-3 py-1 rounded-lg bg-amber-400 text-zinc-950 font-bold text-[11px]">
                            Choose
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-center pt-2">
                    <button onClick={() => triggerToast('Customer support chat opened')} className="text-xs font-bold text-orange-600 underline">
                      &gt;&gt;Top up customer service&lt;&lt;
                    </button>
                  </div>
                </div>
              )}

              {/* RECHARGE COINS C2C SCREEN (COIN SELLERS LIST) */}
              {activePage === 'c2c' && (
                <div className="min-h-[100vh] bg-gradient-to-b from-amber-50 via-white to-pink-50 text-zinc-950 p-4 space-y-4 pb-24">
                  <div className="flex items-center justify-between">
                    <button onClick={() => setActivePage('recharge')} className="p-2 rounded-xl bg-white border border-amber-200">←</button>
                    <h2 className="font-black text-base">Recharge Coins (c2c)</h2>
                    <span className="text-xs font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full">Spain 🇪🇸</span>
                  </div>

                  {/* Official Announcement Banner */}
                  <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-3 text-white shadow flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs">Official Announcement - Beware of Scams</h4>
                    </div>
                    <span>🛡️</span>
                  </div>

                  <div className="flex border-b border-amber-200 justify-around font-bold text-sm">
                    <button onClick={() => setActivePage('recharge')} className="pb-2 text-zinc-500">Recharge</button>
                    <button className="pb-2 text-amber-600 border-b-2 border-amber-500">c2c (Coin Sellers)</button>
                  </div>

                  {/* Coin Sellers List */}
                  <div className="space-y-3">
                    {COIN_SELLERS.map(seller => (
                      <div
                        key={seller.id}
                        onClick={() => { setSelectedSeller(seller); setActivePage('seller-detail'); }}
                        className="p-4 rounded-3xl bg-white border border-amber-200 shadow-md space-y-3 cursor-pointer hover:border-amber-400 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-pink-100 text-2xl flex items-center justify-center border">
                              {seller.avatar}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-sm text-zinc-900">{seller.name}</span>
                                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[9px] font-black">Coin Seller</span>
                              </div>
                              <div className="text-xs text-zinc-500">ID: {seller.id}</div>
                            </div>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); setSelectedSeller(seller); setActivePage('seller-detail'); }}
                            className="px-4 py-2 rounded-xl bg-amber-400 text-zinc-950 font-black text-xs shadow"
                          >
                            Price
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-amber-100 text-xs">
                          <div className="flex gap-1.5">
                            {seller.paymentMethods.map(m => (
                              <span key={m} className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 font-semibold text-[10px] border border-amber-200">
                                {m}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-2 text-zinc-600">
                            <span className="p-1.5 rounded-full bg-emerald-100 text-emerald-700"><Phone className="w-3.5 h-3.5" /></span>
                            <span className="p-1.5 rounded-full bg-blue-100 text-blue-700"><MessageCircle className="w-3.5 h-3.5" /></span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SELLER RECHARGE SCREEN (CONNECTED DIRECTLY FROM SELLER CLICK) */}
              {activePage === 'seller-detail' && selectedSeller && (
                <div className="min-h-[100vh] bg-gradient-to-b from-amber-50 via-white to-pink-50 text-zinc-950 p-4 space-y-4 pb-24">
                  <div className="flex items-center justify-between">
                    <button onClick={() => setActivePage('c2c')} className="p-2 rounded-xl bg-white border border-amber-200">←</button>
                    <div className="flex items-center gap-2">
                      <h2 className="font-black text-base">{selectedSeller.name}</h2>
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[9px] font-black">Coin Seller</span>
                    </div>
                    <span>🟢</span>
                  </div>

                  {/* Seller Header Info */}
                  <div className="p-5 rounded-3xl bg-white border border-amber-200 shadow-md text-center space-y-2">
                    <div className="w-16 h-16 rounded-full bg-pink-100 text-3xl mx-auto flex items-center justify-center border">
                      {selectedSeller.avatar}
                    </div>
                    <div className="font-bold text-sm">Seller ID: {selectedSeller.id}</div>
                    <div className="flex justify-center gap-1.5 pt-1">
                      {selectedSeller.paymentMethods.map(m => (
                        <span key={m} className="px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 font-semibold text-[11px] border border-amber-200">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Recharge Box */}
                  <div className="p-5 rounded-3xl bg-white border border-amber-200 shadow space-y-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span>Recharge Ratio:</span>
                      <span className="text-amber-600">1 USDT = 9900 coins</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold items-center">
                      <span>Network:</span>
                      <span className="text-blue-600">Select Network ⌄</span>
                    </div>
                    <div className="space-y-2 pt-2">
                      {['BNB Smart Chain (BEP20)', 'TRON (TRC20)', 'Ethereum (ERC20)'].map(net => (
                        <div key={net} className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50/60 border border-amber-100 text-xs font-medium">
                          <span>{net}</span>
                          <button onClick={() => triggerToast(`Selected ${net}`)} className="px-3 py-1 rounded-lg bg-amber-400 text-zinc-950 font-bold text-[11px]">
                            Choose
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => triggerToast(`Recharge order placed with ${selectedSeller.name}!`)}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black shadow-lg text-sm"
                  >
                    Recharge Now
                  </button>

                  <div className="text-center pt-2">
                    <button onClick={() => triggerToast('Customer support chat opened')} className="text-xs font-bold text-orange-600 underline">
                      &gt;&gt;Top up customer service&lt;&lt;
                    </button>
                  </div>
                </div>
              )}

              {/* AGENT ACCOUNT SCREEN */}
              {activePage === 'agent-account' && (
                <div className="min-h-[100vh] bg-gradient-to-b from-amber-50 via-white to-pink-50 text-zinc-950 p-4 space-y-4 pb-24">
                  <div className="flex items-center justify-between">
                    <button onClick={() => setActivePage('home')} className="p-2 rounded-xl bg-white border border-amber-200">←</button>
                    <h2 className="font-black text-base">Agent Account</h2>
                    <span></span>
                  </div>

                  <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-200 border border-amber-300 shadow-md space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-3xl font-black text-amber-900">0</div>
                        <div className="text-xs font-bold text-amber-800/80">Remaining Coins</div>
                      </div>
                      <button onClick={() => triggerToast('Agent details opened')} className="text-xs font-bold text-amber-900 underline">
                        Details &gt;
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <button onClick={() => setActivePage('exchange')} className="py-2.5 rounded-xl bg-white text-pink-600 font-bold text-xs border border-pink-200 shadow">
                        Exchange
                      </button>
                      <button onClick={() => setActivePage('recharge')} className="py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs shadow">
                        Top-up
                      </button>
                    </div>
                  </div>

                  <div className="p-5 rounded-3xl bg-white border border-amber-200 shadow space-y-4">
                    <div>
                      <label className="text-xs font-bold text-zinc-700 block mb-1">Transfer To *</label>
                      <div className="flex items-center bg-zinc-50 border border-zinc-200 rounded-2xl px-3 py-2">
                        <input type="text" placeholder="User ID" className="flex-1 bg-transparent text-xs outline-none" />
                        <User className="w-4 h-4 text-zinc-400" />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-zinc-700 block mb-1">Transfer Amount *</label>
                      <input type="number" placeholder="Please enter coins amount" className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-3 text-xs outline-none" />
                    </div>
                  </div>

                  <button
                    onClick={() => triggerToast('Transfer successful!')}
                    className="w-full py-4 rounded-2xl bg-amber-400 text-zinc-950 font-black shadow-lg text-sm"
                  >
                    Transfer
                  </button>
                </div>
              )}

            </div>
          )}

        </div>
      </main>

      {/* BOTTOM NAVIGATION BAR FOR HOME SCREEN */}
      {isAuthenticated && activePage === 'home' && (
        <nav className={`fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full ${deviceMode === 'tablet' ? 'max-w-3xl' : 'max-w-md'} backdrop-blur-md border-t border-pink-200 bg-white/95 px-4 py-2 flex justify-between items-center z-40 shadow-2xl`}>
          <button onClick={() => setBottomNav('home')} className={`flex flex-col items-center gap-1 ${bottomNav === 'home' ? 'text-amber-500 font-bold' : 'text-zinc-400'}`}>
            <HomeIcon className="w-5 h-5" />
            <span className="text-[10px]">Home</span>
          </button>

          <button onClick={() => { setBottomNav('explore'); setActivePage('video'); }} className={`flex flex-col items-center gap-1 ${bottomNav === 'explore' ? 'text-amber-500 font-bold' : 'text-zinc-400'}`}>
            <Compass className="w-5 h-5" />
            <span className="text-[10px]">Explore</span>
          </button>

          <button
            onClick={() => setActivePage('video')}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-600 to-pink-500 text-white font-black shadow-[0_4px_20px_rgba(59,130,246,0.6)] flex items-center justify-center hover:scale-105 transition-transform -mt-4 border-2 border-white"
            title="Go Live"
          >
            <Video className="w-6 h-6" />
          </button>

          <button onClick={() => { setBottomNav('messages'); triggerToast('Messages opened'); }} className={`flex flex-col items-center gap-1 ${bottomNav === 'messages' ? 'text-amber-500 font-bold' : 'text-zinc-400'}`}>
            <MessageCircle className="w-5 h-5" />
            <span className="text-[10px]">Messages</span>
          </button>

          <button onClick={() => { setBottomNav('profile'); setActivePage('profile'); }} className={`flex flex-col items-center gap-1 ${bottomNav === 'profile' ? 'text-amber-500 font-bold' : 'text-zinc-400'}`}>
            <User className="w-5 h-5" />
            <span className="text-[10px]">Mine</span>
          </button>
        </nav>
      )}

      {/* DAILY CHECK-IN REWARD POPUP MODAL (7-DAY PROGRESS TRACKER) */}
      {showCheckinModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-gradient-to-b from-amber-100 via-white to-pink-100 border border-amber-300 text-zinc-950 p-6 shadow-2xl space-y-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-pink-500 text-white text-3xl mx-auto flex items-center justify-center shadow-xl animate-bounce">
              🎁
            </div>
            <div>
              <h3 className="font-black text-xl text-amber-900">Daily Check-in Rewards</h3>
              <p className="text-xs text-amber-800/80 mt-1">Check in daily to claim free gold coins and boost your VIP status!</p>
            </div>

            {/* 7-Day Progress Tracker */}
            <div className="grid grid-cols-4 gap-2 pt-2">
              {[
                { day: 1, coins: 100 },
                { day: 2, coins: 200 },
                { day: 3, coins: 350 },
                { day: 4, coins: 500 },
                { day: 5, coins: 750 },
                { day: 6, coins: 1000 },
                { day: 7, coins: 2500 }
              ].map(item => {
                const isChecked = checkedDays.includes(item.day);
                return (
                  <div
                    key={item.day}
                    onClick={() => {
                      if (!isChecked) {
                        setCheckedDays(prev => [...prev, item.day]);
                        setGoldCoins(prev => prev + item.coins);
                        triggerToast(`Day ${item.day} claimed: +${item.coins} Gold Coins!`);
                      }
                    }}
                    className={`p-2.5 rounded-2xl border text-center cursor-pointer transition-all ${isChecked ? 'bg-amber-400 border-amber-500 text-zinc-950 shadow' : 'bg-white border-pink-200 hover:border-amber-400'}`}
                  >
                    <span className="text-[10px] font-bold block opacity-75">Day {item.day}</span>
                    <span className="text-sm font-black block my-1">🪙 {item.coins}</span>
                    <span className="text-[9px] font-extrabold">{isChecked ? '✓ Claimed' : 'Tap Claim'}</span>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                setShowCheckinModal(false);
                triggerToast('Daily check-in reward collected!');
              }}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-pink-500 text-white font-black text-xs shadow-lg"
            >
              Claim & Start Exploring
            </button>
          </div>
        </div>
      )}

      {/* HOST TOOLS PANEL MODAL (TWO VERSIONS: NORMAL HOST VS AGENCY/OFFICIAL/ADMIN WITH COINS TRADING) */}
      {showHostToolsModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-end justify-center sm:items-center p-0 sm:p-4">
          <div className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl border bg-zinc-900 border-zinc-800 text-white p-5 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto animate-slideUp">
            
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="font-black text-base bg-gradient-to-r from-amber-400 to-pink-500 bg-clip-text text-transparent">
                {isPrivileged ? '🛠️ Agency / Official Host Tools (With Coins Trading)' : '🛠️ Normal Host Tools'}
              </h3>
              <button onClick={() => setShowHostToolsModal(false)} className="p-1.5 rounded-xl border border-zinc-700 opacity-70 hover:opacity-100">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* SECTION 1: HOST TOOLS */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Host Tools</h4>
              <div className="grid grid-cols-4 gap-3 text-center">
                {[
                  { name: 'Admins', icon: '👤' },
                  { name: 'Text Bubble', icon: '💬' },
                  { name: 'Fan Club', icon: '❤️' },
                  { name: 'Live Data', icon: '📊' },
                  { name: 'Live Management', icon: '🛡️' },
                  { name: 'Ambient Sound', icon: '🎶' },
                  { name: 'Screen Recording', icon: '⏺️' },
                  { name: 'Live Stream Info', icon: 'ℹ️' }
                ].map((tool, idx) => (
                  <div
                    key={idx}
                    onClick={() => triggerToast(`${tool.name} tool activated!`)}
                    className="p-3 rounded-2xl border border-zinc-700 bg-zinc-800 cursor-pointer hover:scale-105 transition-all"
                  >
                    <div className="text-2xl mb-1">{tool.icon}</div>
                    <span className="text-[11px] font-bold block truncate">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 2: BASIC TOOLS */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Basic Tools</h4>
              <div className="grid grid-cols-4 gap-3 text-center">
                {[
                  { name: 'Message', icon: '✉️' },
                  { name: 'Switch Camera', icon: '🔄' },
                  { name: 'Beauty', icon: '✨' },
                  { name: 'Mirror', icon: '🪞' },
                  { name: 'Share', icon: '🔗' },
                  { name: 'LIVE Event', icon: '📅' },
                  { name: 'Effect & Msg', icon: '🎛️' },
                  { name: 'Noise Reduction', icon: '🎙️' }
                ].map((tool, idx) => (
                  <div
                    key={idx}
                    onClick={() => triggerToast(`${tool.name} tool activated!`)}
                    className="p-3 rounded-2xl border border-zinc-700 bg-zinc-800 cursor-pointer hover:scale-105 transition-all"
                  >
                    <div className="text-2xl mb-1">{tool.icon}</div>
                    <span className="text-[11px] font-bold block truncate">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 3: FEATURES CENTER */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Features Center</h4>
              <div className="grid grid-cols-4 gap-3 text-center">
                {[
                  { name: 'Rank', icon: '🏆' },
                  { name: 'PK', icon: '⚔️' },
                  { name: 'Rewards', icon: '💰' },
                  { name: 'Store', icon: '🛍️' },
                  { name: 'VIP', icon: '👑' },
                  { name: 'Gift Center', icon: '🎁' },
                  { name: 'Bag', icon: '🎒' },
                  { name: 'Gift Gallery', icon: '🖼️' },
                  { name: 'Lucky Box', icon: '📦' },
                  { name: 'Gift Collection', icon: '💎' },
                  ...(isPrivileged ? [{ name: 'Coins Trading', icon: '🪙' }] : []),
                  { name: 'Gift Wish', icon: '⭐' }
                ].map((tool, idx) => (
                  <div
                    key={idx}
                    onClick={() => triggerToast(`${tool.name} feature opened!`)}
                    className="p-3 rounded-2xl border border-zinc-700 bg-zinc-800 cursor-pointer hover:scale-105 transition-all"
                  >
                    <div className="text-2xl mb-1">{tool.icon}</div>
                    <span className="text-[11px] font-bold block truncate">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowHostToolsModal(false)}
              className="w-full py-3.5 rounded-xl bg-amber-500 text-black font-black text-xs shadow-lg"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* PWA INSTALL MODAL */}
      {showInstallModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white border border-pink-200 text-zinc-950 p-6 shadow-2xl space-y-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-pink-500 text-white text-3xl mx-auto flex items-center justify-center shadow-xl">
              📲
            </div>
            <div>
              <h3 className="font-black text-lg">Add Soft Life to Home Screen</h3>
              <p className="text-xs opacity-75 mt-1">Enjoy full-screen TikTok-style live streaming experience.</p>
            </div>

            <div className="space-y-3 text-xs text-left bg-pink-50 p-4 rounded-2xl border border-pink-200">
              <div className="font-bold text-amber-600">For iPhone (iOS Safari):</div>
              <p className="opacity-90">1. Tap the <strong>Share</strong> button at bottom of Safari.<br />2. Scroll down and tap <strong>Add to Home Screen</strong>.<br />3. Tap <strong>Add</strong>.</p>
              <div className="font-bold text-amber-600 pt-2">For Android (Chrome):</div>
              <p className="opacity-90">1. Tap the menu (3 dots top right).<br />2. Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
            </div>

            <button
              onClick={() => {
                triggerToast('Install prompt triggered successfully!');
                setShowInstallModal(false);
              }}
              className="w-full py-3.5 rounded-xl bg-amber-400 text-zinc-950 font-black text-xs shadow-lg"
            >
              Install Now
            </button>
            <button onClick={() => setShowInstallModal(false)} className="text-xs opacity-70 underline">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Notifications Modal */}
      {showNotifModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white border border-pink-200 text-zinc-950 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-base flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-500" /> Notifications
              </h3>
              <button onClick={() => setShowNotifModal(false)} className="p-1.5 rounded-xl border"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto">
              {notifications.map(notif => (
                <div key={notif.id} className="p-3.5 rounded-2xl border border-pink-200 bg-pink-50 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-amber-600">{notif.title}</span>
                    <span className="text-[10px] opacity-60">{notif.time}</span>
                  </div>
                  <p className="text-xs opacity-90">{notif.message}</p>
                </div>
              ))}
            </div>

            <button onClick={() => setShowNotifModal(false)} className="w-full py-3 rounded-xl bg-amber-400 text-zinc-950 font-black text-xs shadow">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SparklesIcon(props: any) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}
