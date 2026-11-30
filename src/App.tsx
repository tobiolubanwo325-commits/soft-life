/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Shield, Coins, Radio, Video, User, Wallet, ArrowLeftRight, Zap,
  Building2, BarChart3, Bell, Lock, Smartphone, Tablet, Moon, Sun,
  Mic, MicOff, Volume2, VolumeX, Plus, Check, X, Gift, Send,
  Settings, Users, Activity, TrendingUp, Globe, HelpCircle, LogOut, ChevronRight
} from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function App() {
  // Theme & Device view mode
  const [darkMode, setDarkMode] = useState(true);
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'tablet'>('mobile');

  // Auth & Profile state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('Chinedu Obi');
  const [userPhone, setUserPhone] = useState('0803 123 4567');
  const [userRole, setUserRole] = useState<'normal' | 'agency' | 'admin'>('normal');
  const [agencyName, setAgencyName] = useState('Soft Life Elite Agency');
  const [agencyLogo, setAgencyLogo] = useState('⭐');
  const [adminLevel, setAdminLevel] = useState(1);

  // Wallet state (Unified)
  const [balance, setBalance] = useState(25000); // NGN
  const [goldCoins, setGoldCoins] = useState(1500);
  const [diamonds, setDiamonds] = useState(120);

  // Navigation page state
  const [activePage, setActivePage] = useState<
    | 'home'
    | 'exchange'
    | 'topup'
    | 'recharge'
    | 'opay'
    | 'success'
    | 'profile'
    | 'audio'
    | 'audio-room'
    | 'video'
    | 'agency-hosts'
    | 'admin-tools'
    | 'analytics'
  >('home');

  // Push notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: '1', title: 'Welcome to Soft Life ✨', message: 'Your unified wallet is ready. Enjoy instant top-ups & live rooms.', time: 'Just now', read: false },
    { id: '2', title: 'Agency Bonus', message: 'Agency hosts earned +15% bonus rewards this week.', time: '10m ago', read: false }
  ]);
  const [showNotifModal, setShowNotifModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Audio room state
  const [currentAudioRoom, setCurrentAudioRoom] = useState('Late Night Lounge');
  const [micEnabled, setMicEnabled] = useState(true);
  const [speakerEnabled, setSpeakerEnabled] = useState(true);
  const [selectedGuest, setSelectedGuest] = useState<{ name: string; photo: string; level: number; role: string } | null>(null);
  const [isFollowingGuest, setIsFollowingGuest] = useState(false);
  const [moderationMuted, setModerationMuted] = useState(false);

  // Video Live state
  const [cameraActive, setCameraActive] = useState(false);
  const [videoMinimized, setVideoMinimized] = useState(false);
  const [videoSound, setVideoSound] = useState(true);
  const [viewerCount, setViewerCount] = useState(142);
  const [liveChatMessages, setLiveChatMessages] = useState([
    { user: 'Amara', text: 'Welcome to Soft Life Live! 💜' },
    { user: 'Daniel', text: 'Stunning quality and smooth video!' }
  ]);
  const [newChatText, setNewChatText] = useState('');
  const cameraRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Top-up & Recharge state
  const [topupAmount, setTopupAmount] = useState(5000);
  const [paymentMethod, setPaymentMethod] = useState<'OPay' | 'Bank'>('OPay');
  const [selectedCountry, setSelectedCountry] = useState('Nigeria 🇳🇬');

  // Exchange state
  const [exchangeFrom, setExchangeFrom] = useState<'gold' | 'dia'>('gold');
  const [exchangeAmount, setExchangeAmount] = useState(100);

  // Trigger toast notification
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    // Also push to notification list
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

  // Cleanup camera on unmount or page switch
  useEffect(() => {
    if (activePage !== 'video' && mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(t => t.stop());
      mediaStreamRef.current = null;
      setCameraActive(false);
    }
  }, [activePage]);

  // OAuth Login simulator
  const handleOAuthLogin = (provider: 'Google' | 'Apple' | 'Phone' | 'Email') => {
    setIsAuthenticated(true);
    triggerToast(`Successfully authenticated via ${provider} OAuth 2.0!`);
    setActivePage('home');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    triggerToast(`Welcome to Soft Life, ${userName}! Account created successfully.`);
    setActivePage('home');
  };

  const startCamera = async () => {
    try {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(t => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      mediaStreamRef.current = stream;
      if (cameraRef.current) {
        cameraRef.current.srcObject = stream;
      }
      setCameraActive(true);
      triggerToast('Live camera started successfully with 256-bit encryption.');
    } catch (err) {
      alert('Camera access denied or unavailable in this environment. You can still experience the live stream simulation.');
      setCameraActive(true); // simulated view
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(t => t.stop());
      mediaStreamRef.current = null;
    }
    setCameraActive(false);
  };

  const handleExchange = () => {
    const amt = Number(exchangeAmount);
    if (amt <= 0) return;
    if (exchangeFrom === 'gold') {
      if (amt > goldCoins) {
        alert('Insufficient Gold Coins.');
        return;
      }
      setGoldCoins(prev => prev - amt);
      setDiamonds(prev => prev + amt / 100);
      triggerToast(`Successfully exchanged ${amt} Gold for ${(amt / 100).toFixed(2)} Diamonds!`);
    } else {
      if (amt > diamonds) {
        alert('Insufficient Diamonds.');
        return;
      }
      setDiamonds(prev => prev - amt);
      setGoldCoins(prev => prev + amt * 100);
      triggerToast(`Successfully exchanged ${amt} Diamonds for ${amt * 100} Gold Coins!`);
    }
    setActivePage('home');
  };

  const confirmPayment = () => {
    const coinsEarned = Math.floor(topupAmount / 10);
    setGoldCoins(prev => prev + coinsEarned);
    setBalance(prev => prev + topupAmount);
    triggerToast(`Top-up successful! Credited ₦${topupAmount.toLocaleString()} & +${coinsEarned} Gold Coins.`);
    setActivePage('success');
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-zinc-950 text-white' : 'bg-pink-50/60 text-zinc-900'} font-sans transition-colors duration-300`}>
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-pink-600 to-amber-500 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-yellow-300/30 animate-bounce">
          <Bell className="w-5 h-5 text-yellow-200 animate-pulse" />
          <span className="font-semibold text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Top Global Control Bar (Device Mode, Dark Mode, Latency, Notifications) */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b ${darkMode ? 'bg-zinc-900/80 border-zinc-800' : 'bg-white/85 border-pink-200'} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-pink-500 flex items-center justify-center font-black text-lg text-black shadow-lg">
            SL
          </div>
          <div>
            <h1 className="font-black tracking-wider text-base bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              SOFT LIFE
            </h1>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-[10px] opacity-75 font-medium">Latency: 14ms (Opt)</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Device View Switcher */}
          <div className={`flex rounded-xl p-1 border ${darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-pink-100 border-pink-200'}`}>
            <button
              onClick={() => setDeviceMode('mobile')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${deviceMode === 'mobile' ? 'bg-amber-500 text-black shadow' : 'opacity-70'}`}
              title="Mobile Device View"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Phone</span>
            </button>
            <button
              onClick={() => setDeviceMode('tablet')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${deviceMode === 'tablet' ? 'bg-amber-500 text-black shadow' : 'opacity-70'}`}
              title="Tablet Device View"
            >
              <Tablet className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tablet</span>
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-xl border transition-colors ${darkMode ? 'bg-zinc-800 border-zinc-700 text-amber-400 hover:bg-zinc-700' : 'bg-pink-100 border-pink-200 text-pink-700 hover:bg-pink-200'}`}
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications Button */}
          {isAuthenticated && (
            <button
              onClick={() => setShowNotifModal(true)}
              className={`relative p-2 rounded-xl border transition-colors ${darkMode ? 'bg-zinc-800 border-zinc-700 text-amber-400 hover:bg-zinc-700' : 'bg-pink-100 border-pink-200 text-pink-700 hover:bg-pink-200'}`}
              title="Push Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-pink-500 text-[10px] font-bold text-white flex items-center justify-center">
                {notifications.filter(n => !n.read).length}
              </span>
            </button>
          )}
        </div>
      </header>

      {/* Main Wrapper with Device Frame constraint */}
      <main className={`mx-auto transition-all duration-300 pb-24 ${deviceMode === 'tablet' ? 'max-w-3xl px-4 py-6' : 'max-w-md px-0 py-0'}`}>
        <div className={`shadow-2xl overflow-hidden ${deviceMode === 'tablet' ? `rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'}` : 'min-h-[90vh]'}`}>

          {/* NOT REGISTERED / OAUTH LOGIN PAGE */}
          {!isAuthenticated && (
            <div className="p-6 space-y-6">
              <div className="text-center pt-6">
                <div className="inline-block p-3 rounded-2xl bg-gradient-to-tr from-amber-400 to-pink-500 text-black mb-3 shadow-xl">
                  <SparklesIcon className="w-8 h-8" />
                </div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-amber-400 to-pink-500 bg-clip-text text-transparent">
                  Soft Life ✨
                </h1>
                <p className="text-sm opacity-75 mt-2">
                  Unified User, Agency & Live Ecosystem. One Login, One Wallet, Endless Vibes.
                </p>
              </div>

              {/* OAuth 2.0 Quick Login Options */}
              <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-pink-50 border-pink-200'} space-y-3`}>
                <p className="text-xs font-bold uppercase tracking-wider text-center opacity-70">
                  Secure OAuth 2.0 Authentication
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleOAuthLogin('Google')}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm bg-white text-zinc-900 border border-zinc-300 shadow hover:bg-zinc-50 transition-all"
                  >
                    <span>🌐</span> Google
                  </button>
                  <button
                    onClick={() => handleOAuthLogin('Apple')}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm bg-black text-white border border-zinc-800 shadow hover:bg-zinc-900 transition-all"
                  >
                    <span>🍎</span> Apple ID
                  </button>
                </div>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleRegister} className={`p-5 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} space-y-4 shadow-xl`}>
                <h2 className="font-bold text-lg flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-400" /> Create Account / Login
                </h2>

                <div>
                  <label className="text-xs opacity-80 block mb-1 font-semibold">Full Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    className={`w-full p-3 rounded-xl border text-sm outline-none font-medium ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white focus:border-amber-400' : 'bg-pink-50 border-pink-200 text-zinc-900 focus:border-pink-500'}`}
                    placeholder="e.g. Chinedu Obi"
                  />
                </div>

                <div>
                  <label className="text-xs opacity-80 block mb-1 font-semibold">Phone Number</label>
                  <input
                    type="text"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    required
                    className={`w-full p-3 rounded-xl border text-sm outline-none font-medium ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white focus:border-amber-400' : 'bg-pink-50 border-pink-200 text-zinc-900 focus:border-pink-500'}`}
                    placeholder="e.g. 0803 123 4567"
                  />
                </div>

                <div>
                  <label className="text-xs opacity-80 block mb-1 font-semibold">Profile Role</label>
                  <select
                    value={userRole}
                    onChange={(e) => setUserRole(e.target.value as any)}
                    className={`w-full p-3 rounded-xl border text-sm outline-none font-medium ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-pink-50 border-pink-200 text-zinc-900'}`}
                  >
                    <option value="normal">Normal User</option>
                    <option value="agency">Agency Owner / Host</option>
                    <option value="admin">Official Admin (Verified Tick)</option>
                  </select>
                </div>

                {userRole === 'agency' && (
                  <div className="space-y-3 pt-2 border-t border-zinc-700/50">
                    <div>
                      <label className="text-xs opacity-80 block mb-1 font-semibold">Agency Name</label>
                      <input
                        type="text"
                        value={agencyName}
                        onChange={(e) => setAgencyName(e.target.value)}
                        className={`w-full p-3 rounded-xl border text-sm outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-pink-50 border-pink-200 text-zinc-900'}`}
                        placeholder="Agency Name"
                      />
                    </div>
                  </div>
                )}

                {userRole === 'admin' && (
                  <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-500/30 text-blue-200 text-xs">
                    🛡️ Official Admin account includes Blue Verified Tick, moderation control center, and real-time security override.
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-black bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-black shadow-lg hover:opacity-95 transition-all text-base flex items-center justify-center gap-2"
                >
                  <Zap className="w-5 h-5 fill-black" /> Enter Soft Life Suite
                </button>
              </form>
            </div>
          )}

          {/* AUTHENTICATED APP PAGES */}
          {isAuthenticated && (
            <div>

              {/* HOME PAGE */}
              {activePage === 'home' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  {/* Greeting & Wallet Summary Card */}
                  <div className={`p-6 rounded-3xl border relative overflow-hidden bg-gradient-to-br ${darkMode ? 'from-zinc-900 via-zinc-900 to-zinc-950 border-zinc-800' : 'from-pink-100 via-white to-pink-50 border-pink-200'} shadow-xl`}>
                    <div className="absolute top-0 right-0 p-6 opacity-10">
                      <Wallet className="w-32 h-32 text-amber-400" />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Unified Wallet</span>
                        <h2 className="text-2xl font-black mt-1">Hi, {userName} 👋</h2>
                        {userRole === 'admin' && (
                          <span className="inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-blue-900 text-blue-200 border border-blue-400/40">
                            ✓ Official Admin Verified
                          </span>
                        )}
                        {userRole === 'agency' && (
                          <span className="inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                            ⭐ Agency: {agencyName}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => setActivePage('profile')}
                        className={`p-2.5 rounded-2xl border ${darkMode ? 'bg-zinc-800 border-zinc-700 text-amber-400' : 'bg-white border-pink-200 text-pink-600'} shadow`}
                      >
                        <User className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="mt-6">
                      <p className="text-xs opacity-75 font-semibold">Total Cash Balance</p>
                      <div className="text-3xl font-black tracking-tight text-amber-400 mt-0.5">
                        ₦ {balance.toLocaleString()} <small className="text-xs opacity-75 font-normal">NGN</small>
                      </div>
                    </div>
                  </div>

                  {/* Coin Balances */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow flex items-center justify-between`}>
                      <div>
                        <span className="text-xs opacity-70 font-semibold">Gold Coins</span>
                        <div className="text-xl font-black text-amber-400 mt-1 flex items-center gap-1">
                          🪙 {goldCoins.toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={() => setActivePage('exchange')}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500 text-black shadow"
                      >
                        Exchange
                      </button>
                    </div>

                    <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow flex items-center justify-between`}>
                      <div>
                        <span className="text-xs opacity-70 font-semibold">Diamonds</span>
                        <div className="text-xl font-black text-cyan-400 mt-1 flex items-center gap-1">
                          💎 {diamonds.toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={() => setActivePage('topup')}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-cyan-500 text-black shadow"
                      >
                        Top-Up
                      </button>
                    </div>
                  </div>

                  {/* Live Room & Video Action Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setActivePage('audio')}
                      className="p-5 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 text-black font-black text-left shadow-xl hover:opacity-95 transition-all flex flex-col justify-between h-32"
                    >
                      <div className="w-10 h-10 rounded-xl bg-black/10 flex items-center justify-center text-xl">
                        🎙️
                      </div>
                      <div>
                        <div className="text-lg">Audio Rooms</div>
                        <div className="text-xs font-semibold opacity-80">Join live voice vibes</div>
                      </div>
                    </button>

                    <button
                      onClick={() => setActivePage('video')}
                      className="p-5 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-600 to-purple-800 text-white font-black text-left shadow-xl hover:opacity-95 transition-all flex flex-col justify-between h-32"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">
                        📹
                      </div>
                      <div>
                        <div className="text-lg">Video Live</div>
                        <div className="text-xs font-semibold opacity-80">Stream & send gifts</div>
                      </div>
                    </button>
                  </div>

                  {/* Quick Action Grid (Exchange, Top-Up, Profile, Recharge, Analytics, Admin) */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <button
                      onClick={() => setActivePage('exchange')}
                      className={`p-3.5 rounded-2xl border text-center font-bold text-xs flex flex-col items-center justify-center gap-1.5 ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800' : 'bg-white border-pink-200 hover:bg-pink-50'} shadow transition-all`}
                    >
                      <ArrowLeftRight className="w-5 h-5 text-amber-400" />
                      <span>Exchange</span>
                    </button>

                    <button
                      onClick={() => setActivePage('topup')}
                      className={`p-3.5 rounded-2xl border text-center font-bold text-xs flex flex-col items-center justify-center gap-1.5 ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800' : 'bg-white border-pink-200 hover:bg-pink-50'} shadow transition-all`}
                    >
                      <Zap className="w-5 h-5 text-amber-400" />
                      <span>Top-Up</span>
                    </button>

                    <button
                      onClick={() => setActivePage('recharge')}
                      className={`p-3.5 rounded-2xl border text-center font-bold text-xs flex flex-col items-center justify-center gap-1.5 ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800' : 'bg-white border-pink-200 hover:bg-pink-50'} shadow transition-all`}
                    >
                      <Wallet className="w-5 h-5 text-pink-500" />
                      <span>Recharge</span>
                    </button>

                    <button
                      onClick={() => setActivePage('analytics')}
                      className={`p-3.5 rounded-2xl border text-center font-bold text-xs flex flex-col items-center justify-center gap-1.5 ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800' : 'bg-white border-pink-200 hover:bg-pink-50'} shadow transition-all`}
                    >
                      <BarChart3 className="w-5 h-5 text-cyan-400" />
                      <span>Analytics</span>
                    </button>

                    <button
                      onClick={() => setActivePage('profile')}
                      className={`p-3.5 rounded-2xl border text-center font-bold text-xs flex flex-col items-center justify-center gap-1.5 ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800' : 'bg-white border-pink-200 hover:bg-pink-50'} shadow transition-all`}
                    >
                      <User className="w-5 h-5 text-amber-400" />
                      <span>Profile</span>
                    </button>

                    {userRole === 'admin' && (
                      <button
                        onClick={() => setActivePage('admin-tools')}
                        className={`p-3.5 rounded-2xl border text-center font-bold text-xs flex flex-col items-center justify-center gap-1.5 bg-blue-900/40 border-blue-500/40 text-blue-300 hover:bg-blue-900/60 shadow transition-all`}
                      >
                        <Shield className="w-5 h-5 text-blue-400" />
                        <span>Admin Center</span>
                      </button>
                    )}
                  </div>

                  {/* Promo Banner */}
                  <div className={`p-5 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl relative overflow-hidden`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-extrabold text-[10px]">
                          🔥 SPECIAL PROMO
                        </span>
                        <h3 className="font-bold text-base mt-1.5">OPay Top-Up Bonus</h3>
                        <p className="text-xs opacity-75 mt-1">Get +20% bonus Gold coins instantly on your first OPay recharge today.</p>
                      </div>
                      <button
                        onClick={() => setActivePage('topup')}
                        className="py-2.5 px-4 rounded-xl bg-amber-500 text-black font-extrabold text-xs shadow-lg"
                      >
                        Claim Now
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* EXCHANGE PAGE */}
              {activePage === 'exchange' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('home')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Back
                    </button>
                    <h2 className="font-black text-lg">Currency Exchange</h2>
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded-lg font-bold">Rate: 100 Gold = 1 Diamond</span>
                  </div>

                  <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl space-y-4`}>
                    <div>
                      <label className="text-xs opacity-70 font-semibold block mb-1">Convert From</label>
                      <select
                        value={exchangeFrom}
                        onChange={(e) => setExchangeFrom(e.target.value as any)}
                        className={`w-full p-3 rounded-xl border text-sm font-bold ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-pink-50 border-pink-200 text-zinc-900'}`}
                      >
                        <option value="gold">🪙 Gold Coins (Balance: {goldCoins.toLocaleString()})</option>
                        <option value="dia">💎 Diamonds (Balance: {diamonds.toLocaleString()})</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs opacity-70 font-semibold block mb-1">Amount</label>
                      <input
                        type="number"
                        value={exchangeAmount}
                        onChange={(e) => setExchangeAmount(Number(e.target.value))}
                        className={`w-full p-3 rounded-xl border text-sm font-bold ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-pink-50 border-pink-200 text-zinc-900'}`}
                      />
                    </div>

                    <div className="text-center py-2">
                      <span className="text-2xl font-black">↓</span>
                    </div>

                    <div className={`p-4 rounded-2xl text-center ${darkMode ? 'bg-zinc-800/60 border border-zinc-700' : 'bg-pink-50 border border-pink-200'}`}>
                      <span className="text-xs opacity-75">You will receive</span>
                      <div className="text-2xl font-black text-amber-400 mt-1">
                        {exchangeFrom === 'gold' ? `${(exchangeAmount / 100).toFixed(2)} Diamonds` : `${(exchangeAmount * 100).toLocaleString()} Gold Coins`}
                      </div>
                    </div>

                    <button
                      onClick={handleExchange}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-black shadow-lg hover:opacity-95 transition-all text-sm"
                    >
                      Confirm Instant Exchange
                    </button>
                  </div>
                </div>
              )}

              {/* TOPUP & RECHARGE */}
              {activePage === 'topup' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('home')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Back
                    </button>
                    <h2 className="font-black text-lg">Top-Up Wallet</h2>
                    <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-lg font-bold flex items-center gap-1">
                      <Lock className="w-3 h-3" /> 256-bit SSL
                    </span>
                  </div>

                  <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl space-y-4`}>
                    <h3 className="font-bold text-sm">Select Package Amount (₦)</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {[1000, 5000, 10000, 20000].map(amt => (
                        <button
                          key={amt}
                          onClick={() => setTopupAmount(amt)}
                          className={`p-3.5 rounded-2xl border font-black text-sm transition-all ${topupAmount === amt ? 'bg-amber-500 text-black border-amber-400 shadow-lg' : darkMode ? 'bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-750' : 'bg-pink-50 border-pink-200 text-zinc-900 hover:bg-pink-100'}`}
                        >
                          ₦{amt.toLocaleString()}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label className="text-xs opacity-70 font-semibold block mb-1">Custom Amount (₦)</label>
                      <input
                        type="number"
                        value={topupAmount}
                        onChange={(e) => setTopupAmount(Number(e.target.value))}
                        className={`w-full p-3 rounded-xl border text-sm font-bold ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-pink-50 border-pink-200 text-zinc-900'}`}
                      />
                      <p className="text-xs text-amber-400 font-semibold mt-1">
                        You will receive: 🪙 {Math.floor(topupAmount / 10).toLocaleString()} Gold Coins + 20% Bonus
                      </p>
                    </div>

                    <div className="pt-2">
                      <label className="text-xs opacity-70 font-semibold block mb-2">Choose Payment Gateway</label>
                      <div className="space-y-2">
                        <div
                          onClick={() => setPaymentMethod('OPay')}
                          className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'OPay' ? 'border-amber-400 bg-amber-500/10' : darkMode ? 'border-zinc-700 bg-zinc-800' : 'border-pink-200 bg-white'}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">💜</span>
                            <div>
                              <div className="font-bold text-sm">OPay Instant Pay</div>
                              <div className="text-[11px] opacity-70">Zero fees · Instant credit</div>
                            </div>
                          </div>
                          {paymentMethod === 'OPay' && <Check className="w-5 h-5 text-amber-400" />}
                        </div>

                        <div
                          onClick={() => setPaymentMethod('Bank')}
                          className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'Bank' ? 'border-amber-400 bg-amber-500/10' : darkMode ? 'border-zinc-700 bg-zinc-800' : 'border-pink-200 bg-white'}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">🏦</span>
                            <div>
                              <div className="font-bold text-sm">Nigerian Bank Transfer</div>
                              <div className="text-[11px] opacity-70">All major banks supported</div>
                            </div>
                          </div>
                          {paymentMethod === 'Bank' && <Check className="w-5 h-5 text-amber-400" />}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setActivePage('opay')}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-black shadow-lg hover:opacity-95 transition-all text-sm flex items-center justify-center gap-2"
                    >
                      Proceed to Secure Gateway →
                    </button>
                  </div>
                </div>
              )}

              {/* OPAY PAYMENT SCREEN */}
              {activePage === 'opay' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('topup')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Back
                    </button>
                    <h2 className="font-black text-lg">Secure Checkout</h2>
                    <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-lg font-bold">OPay Gateway</span>
                  </div>

                  <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl text-center space-y-4`}>
                    <div className="w-16 h-16 rounded-2xl bg-purple-600 text-white text-3xl font-black mx-auto flex items-center justify-center shadow-lg">
                      💜
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Soft Life Official Recharge</h3>
                      <p className="text-xs opacity-75">Encrypted transaction over SSL</p>
                    </div>

                    <div className="py-4 border-y border-zinc-700/50 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="opacity-70">Amount</span>
                        <span className="font-bold">₦{topupAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="opacity-70">Payment Method</span>
                        <span className="font-bold text-purple-400">{paymentMethod} (DEMO)</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="opacity-70">Gold Coins Credit</span>
                        <span className="font-bold text-amber-400">+{Math.floor(topupAmount / 10).toLocaleString()} Gold</span>
                      </div>
                    </div>

                    <button
                      onClick={confirmPayment}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-black shadow-lg hover:opacity-95 transition-all text-sm"
                    >
                      Authorize Payment & Credit Wallet
                    </button>
                  </div>
                </div>
              )}

              {/* SUCCESS PAGE */}
              {activePage === 'success' && (
                <div className="p-8 text-center space-y-6 animate-fadeIn">
                  <div className="w-24 h-24 rounded-full bg-emerald-500/20 text-emerald-400 text-5xl mx-auto flex items-center justify-center border-2 border-emerald-500/40 animate-bounce">
                    ✅
                  </div>
                  <div>
                    <h2 className="text-2xl font-black">Payment Successful!</h2>
                    <p className="text-sm opacity-75 mt-1">Your wallet has been instantly credited with coins and balance.</p>
                  </div>

                  <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl space-y-1`}>
                    <div className="text-xl font-black text-amber-400">
                      +{Math.floor(topupAmount / 10).toLocaleString()} Gold Coins Added
                    </div>
                    <p className="text-xs opacity-70">New Total Balance: ₦{balance.toLocaleString()}</p>
                  </div>

                  <button
                    onClick={() => setActivePage('home')}
                    className="w-full py-4 rounded-xl bg-amber-500 text-black font-black shadow-lg hover:opacity-95 transition-all text-sm"
                  >
                    Return to Home Dashboard
                  </button>
                </div>
              )}

              {/* PROFILE PAGE */}
              {activePage === 'profile' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('home')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Back
                    </button>
                    <h2 className="font-black text-lg">User Profile</h2>
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded-lg font-bold">Verified Account</span>
                  </div>

                  {/* Profile Header */}
                  <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl text-center space-y-3`}>
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 to-pink-500 text-black text-3xl font-black mx-auto flex items-center justify-center shadow-xl">
                      {userName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-black text-xl flex items-center justify-center gap-1.5">
                        {userName}
                        {userRole === 'admin' && <span className="text-blue-400 text-sm" title="Verified Admin">✓</span>}
                      </h3>
                      <p className="text-xs opacity-70 mt-0.5">{userPhone}</p>
                    </div>

                    <div className="pt-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${userRole === 'admin' ? 'bg-blue-900 text-blue-200 border border-blue-500/40' : userRole === 'agency' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-zinc-800 text-zinc-300'}`}>
                        {userRole === 'admin' ? '🛡️ Official Admin' : userRole === 'agency' ? `⭐ Agency Owner (${agencyName})` : '👤 Normal User'}
                      </span>
                    </div>
                  </div>

                  {/* Role Specific Panels */}
                  {userRole === 'agency' && (
                    <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl space-y-4`}>
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-amber-400" /> Agency Management
                        </h4>
                        <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-bold">Active</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-pink-50 border-pink-200'}`}>
                          <span className="text-xs opacity-70">Active Hosts</span>
                          <div className="text-xl font-black text-amber-400 mt-1">12 Hosts</div>
                        </div>
                        <div className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-pink-50 border-pink-200'}`}>
                          <span className="text-xs opacity-70">Monthly Earnings</span>
                          <div className="text-xl font-black text-emerald-400 mt-1">₦450,000</div>
                        </div>
                      </div>
                      <button
                        onClick={() => setActivePage('agency-hosts')}
                        className="w-full py-3 rounded-xl bg-amber-500 text-black font-black text-xs shadow hover:opacity-95 transition-all"
                      >
                        Manage Agency Hosts & Rooms
                      </button>
                    </div>
                  )}

                  {userRole === 'admin' && (
                    <div className={`p-6 rounded-3xl border bg-blue-950/30 border-blue-500/40 shadow-xl space-y-4 text-center`}>
                      <div className="w-12 h-12 rounded-xl bg-blue-600 text-white mx-auto flex items-center justify-center font-black text-xl shadow">
                        🛡️
                      </div>
                      <div>
                        <h4 className="font-bold text-base">Official Admin Control</h4>
                        <p className="text-xs text-blue-200 mt-1">Level {adminLevel} Administrator privileges enabled.</p>
                      </div>
                      <button
                        onClick={() => setActivePage('admin-tools')}
                        className="w-full py-3 rounded-xl bg-blue-600 text-white font-black text-xs shadow hover:opacity-95 transition-all"
                      >
                        Open Admin Moderation Center
                      </button>
                    </div>
                  )}

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => setIsAuthenticated(false)}
                      className="w-full py-3.5 rounded-xl border border-red-500/40 text-red-400 font-bold text-sm hover:bg-red-500/10 transition-all flex items-center justify-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Log Out of Account
                    </button>
                  </div>
                </div>
              )}

              {/* AUDIO ROOMS LIST */}
              {activePage === 'audio' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('home')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Back
                    </button>
                    <h2 className="font-black text-lg">Live Audio Rooms</h2>
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded-lg font-bold">🎙️ LIVE</span>
                  </div>

                  <div className="space-y-3">
                    {[
                      { name: 'Late Night Lounge', category: 'Music & Vibes', count: 18, host: 'Amara' },
                      { name: 'New Friends Hub', category: 'Meet & Greet', count: 24, host: 'Daniel' },
                      { name: 'Worldwide CEO Circle', category: 'Business & Tech', count: 12, host: 'Jay Official' },
                      { name: 'Love & Lifestyle', category: 'Chill Talk', count: 9, host: 'Zara Agency' }
                    ].map((room, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setCurrentAudioRoom(room.name);
                          setActivePage('audio-room');
                        }}
                        className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all hover:scale-[1.01] ${darkMode ? 'bg-zinc-900 border-zinc-800 hover:border-amber-400/50' : 'bg-white border-pink-200 hover:border-pink-400'}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-pink-500 text-black flex items-center justify-center text-xl font-black shadow">
                            🎙️
                          </div>
                          <div>
                            <h4 className="font-bold text-sm">{room.name}</h4>
                            <p className="text-xs opacity-74 mt-0.5">{room.category} · 👥 {room.count} active listeners</p>
                          </div>
                        </div>
                        <span className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-black font-black text-xs shadow">
                          Join
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* AUDIO ROOM INTERIOR */}
              {activePage === 'audio-room' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('audio')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Leave
                    </button>
                    <h2 className="font-black text-base tracking-wide text-amber-400">🎙️ {currentAudioRoom}</h2>
                    <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">CONNECTED</span>
                  </div>

                  {/* Participants Grid */}
                  <div className={`p-5 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl space-y-4`}>
                    <h3 className="font-bold text-xs uppercase tracking-wider opacity-70 text-center">Room Stage & Speakers</h3>
                    <div className="grid grid-cols-4 gap-3 text-center">
                      {[
                        { name: 'Amara', photo: '👩🏽', level: 18, role: 'normal' },
                        { name: 'Daniel', photo: '👨🏾', level: 22, role: 'normal' },
                        { name: 'Zara', photo: '👩🏻', level: 15, role: 'agency' },
                        { name: 'Jay', photo: '🧑🏽', level: 30, role: 'admin' },
                        { name: 'Nina', photo: '👩🏿', level: 9, role: 'normal' },
                        { name: 'Musa', photo: '👨🏻', level: 11, role: 'normal' },
                        { name: 'Tomi', photo: '👩🏾', level: 14, role: 'normal' },
                        { name: userName, photo: '🙂', level: 1, role: userRole }
                      ].map((guest, idx) => (
                        <div
                          key={idx}
                          onClick={() => setSelectedGuest(guest)}
                          className="cursor-pointer group"
                        >
                          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-700 border-2 border-amber-400 mx-auto flex items-center justify-center text-2xl shadow group-hover:scale-105 transition-transform">
                            {guest.photo}
                          </div>
                          <span className="text-xs font-semibold block mt-1 truncate">{guest.name}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 text-center">
                      <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-extrabold">
                        {micEnabled ? '🎙️ Mic Active (Speaking)' : '🔇 Mic Muted'}
                      </span>
                    </div>
                  </div>

                  {/* Audio Controls Toolbar */}
                  <div className={`p-4 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl flex items-center justify-around`}>
                    <button
                      onClick={() => setMicEnabled(!micEnabled)}
                      className={`w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-lg transition-all ${micEnabled ? 'bg-amber-500 text-black font-black' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'}`}
                    >
                      {micEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                    </button>

                    <button
                      onClick={() => setSpeakerEnabled(!speakerEnabled)}
                      className={`w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-lg transition-all ${speakerEnabled ? 'bg-amber-500 text-black font-black' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'}`}
                    >
                      {speakerEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
                    </button>

                    <button
                      onClick={() => {
                        triggerToast('Sent a sparkling gift to room hosts!');
                      }}
                      className="w-14 h-14 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 text-white flex items-center justify-center text-xl shadow-lg hover:scale-105 transition-transform"
                      title="Send Gift"
                    >
                      <Gift className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              )}

              {/* VIDEO LIVE */}
              {activePage === 'video' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('home')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Exit
                    </button>
                    <h2 className="font-black text-base text-purple-400">📹 Soft Life Live Stream</h2>
                    <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full font-bold animate-pulse">🔴 LIVE</span>
                  </div>

                  {/* Video Stage */}
                  <div className={`rounded-3xl border overflow-hidden ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-2xl relative`}>
                    <div className="h-72 bg-gradient-to-b from-purple-950 via-zinc-900 to-zinc-950 relative flex items-center justify-center overflow-hidden">
                      <video
                        ref={cameraRef}
                        autoPlay
                        playsInline
                        muted={!videoSound}
                        className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
                      />
                      {!cameraActive && (
                        <div className="text-center p-6 space-y-3">
                          <div className="w-16 h-16 rounded-2xl bg-purple-600/30 text-purple-400 mx-auto flex items-center justify-center text-3xl">
                            📹
                          </div>
                          <div>
                            <h4 className="font-bold text-sm">Camera Preview Ready</h4>
                            <p className="text-xs opacity-70">Tap start to broadcast live with HD resolution.</p>
                          </div>
                          <button
                            onClick={startCamera}
                            className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-black text-xs shadow-lg hover:bg-purple-500 transition-all"
                          >
                            Start Camera
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold opacity-80">
                        <span>👥 {viewerCount} active viewers</span>
                        <span>⭐ Secured Stream</span>
                      </div>

                      {/* Video Action Toolbar */}
                      <div className="flex gap-2">
                        <button
                          onClick={cameraActive ? stopCamera : startCamera}
                          className="flex-1 py-3 rounded-xl bg-purple-600 text-white font-bold text-xs shadow"
                        >
                          {cameraActive ? 'Stop Camera' : 'Start Camera'}
                        </button>
                        <button
                          onClick={() => setVideoSound(!videoSound)}
                          className={`p-3 rounded-xl border ${darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-pink-50 border-pink-200'}`}
                        >
                          {videoSound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => triggerToast('Sent Diamond Box gift! 🎉')}
                          className="py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 text-black font-black text-xs shadow"
                        >
                          🎁 Send Gift
                        </button>
                      </div>

                      {/* Live Chat Log */}
                      <div className={`p-3 rounded-2xl border ${darkMode ? 'bg-zinc-800/50 border-zinc-700' : 'bg-pink-50/50 border-pink-200'} space-y-2`}>
                        <h5 className="text-[11px] font-bold uppercase tracking-wider opacity-70">Live Chat Stream</h5>
                        <div className="h-24 overflow-y-auto space-y-1 text-xs">
                          {liveChatMessages.map((msg, idx) => (
                            <div key={idx}>
                              <span className="font-bold text-purple-400">{msg.user}:</span> <span className="opacity-90">{msg.text}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex gap-2 pt-1">
                          <input
                            type="text"
                            value={newChatText}
                            onChange={(e) => setNewChatText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && newChatText.trim()) {
                                setLiveChatMessages(prev => [...prev, { user: userName, text: newChatText.trim() }]);
                                setNewChatText('');
                              }
                            }}
                            placeholder="Say something nice..."
                            className={`flex-1 p-2 rounded-xl border text-xs outline-none ${darkMode ? 'bg-zinc-900 border-zinc-700 text-white' : 'bg-white border-pink-200 text-zinc-900'}`}
                          />
                          <button
                            onClick={() => {
                              if (newChatText.trim()) {
                                setLiveChatMessages(prev => [...prev, { user: userName, text: newChatText.trim() }]);
                                setNewChatText('');
                              }
                            }}
                            className="px-3 rounded-xl bg-purple-600 text-white font-bold text-xs"
                          >
                            Send
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* AGENCY HOSTS MANAGEMENT */}
              {activePage === 'agency-hosts' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('profile')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Back
                    </button>
                    <h2 className="font-black text-lg">Agency Host Roster</h2>
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded-lg font-bold">⭐ AGENCY</span>
                  </div>

                  <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl space-y-4`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-base">{agencyName}</h3>
                        <p className="text-xs opacity-70">Manage active live hosts & performance</p>
                      </div>
                      <button
                        onClick={() => triggerToast('Invite link generated for new host!')}
                        className="py-2 px-3 rounded-xl bg-amber-500 text-black font-extrabold text-xs shadow"
                      >
                        ＋ Invite Host
                      </button>
                    </div>

                    <div className="space-y-2">
                      {[
                        { name: 'Amara Vance', level: 18, earnings: '₦145,000', status: 'Live 🔴' },
                        { name: 'Daniel King', level: 22, earnings: '₦210,000', status: 'Online 🟢' },
                        { name: 'Zara Sterling', level: 15, earnings: '₦95,000', status: 'Audio Room 🎙️' }
                      ].map((host, idx) => (
                        <div key={idx} className={`p-3.5 rounded-2xl border flex items-center justify-between ${darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-pink-50 border-pink-200'}`}>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center">
                              {host.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-bold text-sm">{host.name}</div>
                              <div className="text-[11px] opacity-70">Level {host.level} · {host.earnings}</div>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-emerald-400">{host.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ADMIN CONTROL CENTER */}
              {activePage === 'admin-tools' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('profile')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Back
                    </button>
                    <h2 className="font-black text-lg">Admin Control Center</h2>
                    <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-lg font-bold">🛡️ OFFICIAL</span>
                  </div>

                  <div className={`p-6 rounded-3xl border bg-blue-950/20 border-blue-500/30 shadow-xl space-y-4`}>
                    <h3 className="font-bold text-sm text-blue-300">Room & Safety Moderation</h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => triggerToast('Selected room user muted successfully.')}
                        className="w-full py-3 px-4 rounded-xl bg-blue-900/40 border border-blue-500/40 text-blue-200 font-bold text-xs text-left flex items-center justify-between hover:bg-blue-900/60"
                      >
                        <span>🎙️ Mute / Unmute Active Speaker</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => triggerToast('User evicted from room.')}
                        className="w-full py-3 px-4 rounded-xl bg-blue-900/40 border border-blue-500/40 text-blue-200 font-bold text-xs text-left flex items-center justify-between hover:bg-blue-900/60"
                      >
                        <span>🚫 Remove Disruptive Person</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => triggerToast('Room closed by admin directive.')}
                        className="w-full py-3 px-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 font-bold text-xs text-left flex items-center justify-between hover:bg-red-950/60"
                      >
                        <span>❌ Close Room & Clear Stage</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ANALYTICS DASHBOARD */}
              {activePage === 'analytics' && (
                <div className="p-4 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between mb-2">
                    <button onClick={() => setActivePage('home')} className="p-2 rounded-xl border opacity-80 hover:opacity-100">
                      ← Back
                    </button>
                    <h2 className="font-black text-lg">Analytics & KPIs</h2>
                    <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded-lg font-bold">📈 REAL-TIME</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow`}>
                      <span className="text-xs opacity-75 font-semibold">Daily Active Users</span>
                      <div className="text-2xl font-black text-amber-400 mt-1">24,580</div>
                      <span className="text-[10px] text-emerald-400 font-bold mt-1 inline-block">↑ +18.4% this week</span>
                    </div>

                    <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow`}>
                      <span className="text-xs opacity-75 font-semibold">Audio Room Hours</span>
                      <div className="text-2xl font-black text-purple-400 mt-1">4,210 hrs</div>
                      <span className="text-[10px] text-emerald-400 font-bold mt-1 inline-block">↑ +12.1% growth</span>
                    </div>

                    <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow`}>
                      <span className="text-xs opacity-75 font-semibold">Coin Velocity</span>
                      <div className="text-2xl font-black text-cyan-400 mt-1">1.8M Gold</div>
                      <span className="text-[10px] text-emerald-400 font-bold mt-1 inline-block">Stable volume</span>
                    </div>

                    <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow`}>
                      <span className="text-xs opacity-75 font-semibold">Conversion Rate</span>
                      <div className="text-2xl font-black text-pink-500 mt-1">8.4%</div>
                      <span className="text-[10px] text-emerald-400 font-bold mt-1 inline-block">Optimized</span>
                    </div>
                  </div>

                  <div className={`p-5 rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-pink-200'} shadow-xl space-y-3`}>
                    <h3 className="font-bold text-sm">System Latency & Performance</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="opacity-70">WebSocket Response</span>
                        <span className="font-bold text-emerald-400">14ms (Optimal)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-70">Database Query Speed</span>
                        <span className="font-bold text-emerald-400">4ms (Indexed)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-70">Video Stream Latency</span>
                        <span className="font-bold text-emerald-400">110ms (HD WebRTC)</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      </main>

      {/* BOTTOM NAVIGATION BAR (When authenticated) */}
      {isAuthenticated && (
        <nav className={`fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full ${deviceMode === 'tablet' ? 'max-w-3xl' : 'max-w-md'} backdrop-blur-md border-t ${darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white/90 border-pink-200'} px-6 py-2.5 flex justify-between items-center z-40 shadow-2xl`}>
          <button
            onClick={() => setActivePage('home')}
            className={`flex flex-col items-center gap-1 transition-colors ${activePage === 'home' ? 'text-amber-400 font-bold' : 'opacity-60 hover:opacity-100'}`}
          >
            <span className="text-xl">🏠</span>
            <span className="text-[10px]">Home</span>
          </button>

          <button
            onClick={() => setActivePage('audio')}
            className={`flex flex-col items-center gap-1 transition-colors ${activePage === 'audio' || activePage === 'audio-room' ? 'text-amber-400 font-bold' : 'opacity-60 hover:opacity-100'}`}
          >
            <span className="text-xl">🎙️</span>
            <span className="text-[10px]">Audio</span>
          </button>

          <button
            onClick={() => setActivePage('video')}
            className={`flex flex-col items-center gap-1 transition-colors ${activePage === 'video' ? 'text-purple-400 font-bold' : 'opacity-60 hover:opacity-100'}`}
          >
            <span className="text-xl">📹</span>
            <span className="text-[10px]">Live</span>
          </button>

          <button
            onClick={() => setActivePage('exchange')}
            className={`flex flex-col items-center gap-1 transition-colors ${activePage === 'exchange' ? 'text-amber-400 font-bold' : 'opacity-60 hover:opacity-100'}`}
          >
            <span className="text-xl">⇄</span>
            <span className="text-[10px]">Exchange</span>
          </button>

          <button
            onClick={() => setActivePage('profile')}
            className={`flex flex-col items-center gap-1 transition-colors ${activePage === 'profile' ? 'text-amber-400 font-bold' : 'opacity-60 hover:opacity-100'}`}
          >
            <span className="text-xl">👤</span>
            <span className="text-[10px]">Profile</span>
          </button>
        </nav>
      )}

      {/* Push Notifications Modal */}
      {showNotifModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className={`w-full max-w-sm rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-pink-200 text-zinc-900'} p-6 shadow-2xl space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="font-black text-base flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-400" /> Real-Time Notifications
              </h3>
              <button onClick={() => setShowNotifModal(false)} className="p-1.5 rounded-xl border opacity-70 hover:opacity-100">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto">
              {notifications.map(notif => (
                <div key={notif.id} className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-pink-50 border-pink-200'} space-y-1`}>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-amber-400">{notif.title}</span>
                    <span className="text-[10px] opacity-60">{notif.time}</span>
                  </div>
                  <p className="text-xs opacity-90">{notif.message}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setNotifications(prev => prev.map(n => ({ ...n, read: true })));
                triggerToast('All notifications marked as read.');
                setShowNotifModal(false);
              }}
              className="w-full py-3 rounded-xl bg-amber-500 text-black font-black text-xs shadow"
            >
              Mark All as Read
            </button>
          </div>
        </div>
      )}

      {/* Guest Profile Popup Modal */}
      {selectedGuest && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className={`w-full max-w-xs rounded-3xl border ${darkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-pink-200 text-zinc-900'} p-6 shadow-2xl text-center space-y-4`}>
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 to-pink-500 text-black text-3xl font-black mx-auto flex items-center justify-center shadow-xl">
              {selectedGuest.photo}
            </div>
            <div>
              <h3 className="font-black text-lg">{selectedGuest.name}</h3>
              <p className="text-xs opacity-70 mt-0.5">Level {selectedGuest.level} Host</p>
            </div>

            <div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${selectedGuest.role === 'admin' ? 'bg-blue-900 text-blue-200' : selectedGuest.role === 'agency' ? 'bg-amber-500/20 text-amber-300' : 'bg-zinc-800 text-zinc-300'}`}>
                {selectedGuest.role === 'admin' ? '✓ Verified Official Admin' : selectedGuest.role === 'agency' ? '⭐ Agency Host' : '👤 Normal User'}
              </span>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  setIsFollowingGuest(!isFollowingGuest);
                  triggerToast(isFollowingGuest ? `Unfollowed ${selectedGuest.name}` : `Now following ${selectedGuest.name}!`);
                }}
                className="w-full py-3 rounded-xl bg-amber-500 text-black font-black text-xs shadow"
              >
                {isFollowingGuest ? '✓ Following' : '＋ Follow'}
              </button>
              <button
                onClick={() => setSelectedGuest(null)}
                className="w-full py-2.5 rounded-xl border text-xs opacity-80 hover:opacity-100"
              >
                Close
              </button>
            </div>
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
