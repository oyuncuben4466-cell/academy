import { useState, useEffect } from 'react'; // React importu yoxdur, amma hooklar qalıb

// DİL TƏRCÜMƏLƏRİ
const translations = {
  az: {
    welcome: "Xoş gəlmisiniz",
    login: "Daxil Ol",
    register: "Qeydiyyat Keç",
    forgotPass: "Şifrəni Unutmusan?",
    username: "İstifadəçi Adı / Admin İD",
    password: "Şifrə",
    email: "Email Ünvanı",
    sendReset: "Bərpa Linkini Göndər",
    backToLogin: "Giriş Səhifəsinə Qayıt",
    selectSkill: "Bacaracağınız Qlobal Sahəni Seçin",
    finishReg: "Qeydiyyatı Tamamla",
    logout: "Çıxış Et",
    adminPanel: "Admin İdarəetmə Paneli 👑",
    registeredUsers: "Qeydiyyatdan Keçən Tələbələr",
    chatWithAdmin: "Admin ilə Canlı Söhbət 💬",
    chatWithUser: "Tələbə ilə Söhbət: ",
    typeMessage: "Mesajınızı yazın...",
    send: "Göndər",
    skillsTitle: "Sahəniz və İxtisasınız:",
    liveUsers: "Aktiv İştirakçı Sayı:",
    understandBtn: "Oxudum və Anladım 👍",
    customSkillPlaceholder: "Öz ixtisasınızı bura yazın...",
    deleteChat: "Söhbəti Sil 🗑️",
    infoText: "Bu platformada güclü olduğunuz sahəni seçin və idarəçiyə (adminə) bacarıqlarınız barədə ətraflı məlumat yazın. Admin sizə uyğun tapşırıqlar və layihələr təyin edəcək. Bu proses arxa planda sizin səviyyənizlə (level) bağlıdır. Səviyyənizi yalnız admin görə bilər, ona görə də öyrənmək üçün adminə yaza bilərsiniz. Çoxlu tapşırıq yerinə yetirdikcə səviyyəniz artacaq. Səviyyəniz 'S' olduqdan sonra real qazanc əldə etməyə başlayacaqsınız və ödənişlər dollar (USD) şəklində ediləcək. İndidən uğurlar!"
  },
  en: {
    welcome: "Welcome",
    login: "Log In",
    register: "Register",
    forgotPass: "Forgot Password?",
    username: "Username / Admin ID",
    password: "Password",
    email: "Email Address",
    sendReset: "Send Recovery Link",
    backToLogin: "Back to Login",
    selectSkill: "Select Your Global Field",
    finishReg: "Complete Registration",
    logout: "Log Out",
    adminPanel: "Admin Dashboard 👑",
    registeredUsers: "Registered Students",
    chatWithAdmin: "Live Chat with Admin 💬",
    chatWithUser: "Chat with Student: ",
    typeMessage: "Type your message...",
    send: "Send",
    skillsTitle: "Your Field & Specialty:",
    liveUsers: "Active Participants:",
    understandBtn: "I Read and Understood 👍",
    customSkillPlaceholder: "Type your custom specialty here...",
    deleteChat: "Delete Chat 🗑️",
    infoText: "Select your strongest field on this platform and tell the admin about your skills in detail. The admin will assign tasks and projects suitable for you. This process is connected to your level in the background. Only the admin can see your level, so you can contact them to learn about it. Completing more tasks will increase your level. Once your level reaches 'S', you can start earning real money, paid out in USD. Good luck!"
  }
};

const globalSpecialties = [
  "Süni İntellekt və Data Elmi (AI & Data Science)",
  "Proqramlaşdırma və Veb İnkişafı (Software Engineering)",
  "Kiber Təhlükəsizlik (Cybersecurity)",
  "Rəqəmsal Marketinq və Biznes (Digital Marketing)",
  "Tibb və Səhiyyə İnnovasiyaları (Medicine)",
  "Maliyyə və Blokçeyn Texnologiyaları (Finance & Fintech)",
  "Qrafik Dizayn və UI/UX (UI/UX Design)",
  "Psixologiya və Nevrologiya (Psychology)",
  "Memarlıq və İnşaat (Architecture)",
  "Digər (Other)"
];

const playMsgSound = () => {
  const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3');
  audio.play().catch(e => console.log("Səs oxudulmadı: ", e));
};

export default function App() {
  const [lang, setLang] = useState<'az' | 'en'>('az');
  const [screen, setScreen] = useState<'splash' | 'main'>('splash');
  const [view, setView] = useState<'login' | 'register' | 'forgot' | 'info' | 'skills' | 'dashboard' | 'admin'>('login');
  
  const [activeUsers, setActiveUsers] = useState(120);

  const [users, setUsers] = useState<any[]>(() => {
    const saved = localStorage.getItem('academy_users');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [messages, setMessages] = useState<any[]>(() => {
    const saved = localStorage.getItem('academy_messages');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeChatUser, setActiveChatUser] = useState<string | null>(null);

  const [formData, setFormData] = useState({ username: '', password: '', email: '', regUser: '', regPass: '', regEmail: '', resetEmail: '' });
  const [chatInput, setChatInput] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState(globalSpecialties[0]);
  const [customSkill, setCustomSkill] = useState('');

  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => setScreen('main'), 5500);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  useEffect(() => {
    if (screen === 'splash') return;
    const interval = setInterval(() => {
      setActiveUsers(prev => {
        const fluctuation = Math.floor(Math.random() * 31) - 15;
        let next = prev + fluctuation;
        if (next < 32) next = 32;
        if (next > 658) next = 658;
        return next;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [screen]);

  const t = translations[lang];

  const handleLogin = () => {
    if (formData.username === "556644" && formData.password === "741074107410") {
      setCurrentUser({ username: "Admin", role: "admin" });
      setView('admin');
      return;
    }
    const foundUser = users.find(u => u.username === formData.username && u.password === formData.password);
    if (foundUser) {
      setCurrentUser(foundUser);
      setView('dashboard');
    } else {
      alert(lang === 'az' ? "İstifadəçi adı və ya şifrə səhvdir!" : "Wrong username or password!");
    }
  };

  const handleRegister = () => {
    if (!formData.regUser || !formData.regPass || !formData.regEmail) {
      alert(lang === 'az' ? "Boş xanaları doldurun!" : "Fill all fields!");
      return;
    }
    if(users.find(u => u.username === formData.regUser)) {
      alert(lang === 'az' ? "Bu ad artıq mövcuddur!" : "Username already exists!");
      return;
    }
    setView('info'); 
  };

  const saveSkillsAndFinish = () => {
    const finalSkill = selectedSpecialty === "Digər (Other)" ? customSkill : selectedSpecialty;
    if (selectedSpecialty === "Digər (Other)" && !customSkill.trim()) {
      alert(lang === 'az' ? "Zəhmət olmasa ixtisasınızı bura yazın!" : "Please specify your specialty!");
      return;
    }
    const newUser = { username: formData.regUser, password: formData.regPass, email: formData.regEmail, skill: finalSkill, role: 'user' };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('academy_users', JSON.stringify(updatedUsers));
    setCurrentUser(newUser);
    setView('dashboard');
    alert(`Qeydiyyat Uğurlu! Ad: ${newUser.username} \nMəlumatlar təhlükəsiz şəkildə adminə göndərildi!`);
    setFormData({ username: '', password: '', email: '', regUser: '', regPass: '', regEmail: '', resetEmail: '' });
    setCustomSkill('');
  };

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    const newMsg = {
      id: Date.now(),
      sender: currentUser.username,
      receiver: currentUser.role === 'admin' ? activeChatUser : 'Admin',
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now(),
      isRead: currentUser.role === 'admin'
    };
    
    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    localStorage.setItem('academy_messages', JSON.stringify(updatedMessages));
    setChatInput('');
    playMsgSound();
  };

  const selectUserForChat = (username: string) => {
    setActiveChatUser(username);
    const updatedMessages = messages.map(m => {
      if (m.sender === username && m.receiver === 'Admin' && !m.isRead) {
        return { ...m, isRead: true };
      }
      return m;
    });
    setMessages(updatedMessages);
    localStorage.setItem('academy_messages', JSON.stringify(updatedMessages));
  };

  const deleteActiveChat = () => {
    if(!activeChatUser) return;
    const confirmDelete = window.confirm(`${activeChatUser} ilə olan söhbəti silmək istədiyinizə əminsiniz?`);
    if(confirmDelete) {
      const filteredMessages = messages.filter(m => !(m.sender === activeChatUser || m.receiver === activeChatUser));
      setMessages(filteredMessages);
      localStorage.setItem('academy_messages', JSON.stringify(filteredMessages));
    }
  };

  const getSortedUsersForAdmin = () => {
    return [...users].map(u => {
      const userMsgs = messages.filter(m => m.sender === u.username || m.receiver === u.username);
      const lastMsgTime = userMsgs.length > 0 ? Math.max(...userMsgs.map(m => m.timestamp || 0)) : 0;
      const unreadCount = messages.filter(m => m.sender === u.username && m.receiver === 'Admin' && !m.isRead).length;
      return { ...u, lastMsgTime, unreadCount };
    }).sort((a, b) => b.lastMsgTime - a.lastMsgTime); 
  };

  if (screen === 'splash') {
    return (
      <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0, background: 'linear-gradient(180deg, #16224f 0%, #111229 60%, #400d21 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'absolute', top: 0, left: 0, overflow: 'hidden', zIndex: 9999 }}>
        <style>{`
          body, html { margin: 0; padding: 0; width: 100%; height: 100%; background-color: #111229; overflow: hidden; }
          @keyframes logoSequence {
            0% { transform: scale(0.3); opacity: 0; filter: blur(8px); }
            20% { transform: scale(1.05); opacity: 1; filter: blur(0px); }
            30% { transform: scale(1); opacity: 1; filter: blur(0px); }
            55% { transform: scale(1); opacity: 0.3; filter: blur(14px); }
            100% { transform: scale(1); opacity: 0.3; filter: blur(14px); }
          }
          @keyframes welcomeSequence {
            0%, 50% { opacity: 0; transform: scale(0.85); filter: blur(6px); }
            75%, 100% { opacity: 1; transform: scale(1); filter: blur(0px); }
          }
          .s-logo-anim {
            width: 84px; height: 84px; border-radius: 50%;
            background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%);
            display: flex; align-items: center; justify-content: center;
            font-size: 42px; font-weight: 800; line-height: 1;
            box-shadow: 0 0 30px rgba(168, 85, 247, 0.5); color: #fff;
          }
        `}</style>
        
        <div style={{ position: 'relative', width: '300px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="s-logo-anim" style={{ position: 'absolute', margin: 0, animation: 'logoSequence 5.2s cubic-bezier(0.25, 1, 0.5, 1) forwards' }}>
            <span style={{ display: 'block', marginTop: '-2px' }}>S</span>
          </div>
          <div style={{ position: 'absolute', fontSize: '32px', fontWeight: '900', letterSpacing: '8px', color: '#e2e8f0', textShadow: '0 0 20px rgba(255,255,255,0.4)', animation: 'welcomeSequence 5.2s cubic-bezier(0.25, 1, 0.5, 1) forwards', width: '100%', textAlign: 'center' }}>
            WELCOME
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <style>{`
        * { box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        body, html { margin: 0; padding: 0; width: 100%; height: 100%; background-color: #111229; }
        
        .app-container {
          min-height: 100vh;
          width: 100%;
          background: linear-gradient(180deg, #1A2980 0%, #26D0CE 45%, #ff416c 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          padding: 20px;
          position: relative;
        }

        .live-counter { position: absolute; top: 25px; left: 25px; background: rgba(0, 0, 0, 0.4); padding: 8px 16px; border-radius: 30px; font-size: 14px; font-weight: bold; border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(5px); display: flex; align-items: center; gap: 8px; z-index: 10;}
        .live-dot { width: 8px; height: 8px; background: #2ecc71; border-radius: 50%; animation: pulse 1s infinite; }
        @keyframes pulse { 0% { transform: scale(0.9); opacity: 0.7; } 50% { transform: scale(1.2); opacity: 1; } 100% { transform: scale(0.9); opacity: 0.7; } }

        .card { background: rgba(255, 255, 255, 0.12); backdrop-filter: blur(15px); border-radius: 16px; padding: 35px; width: 100%; max-width: 440px; box-shadow: 0 10px 35px 0 rgba(0, 0, 0, 0.35); border: 1px solid rgba(255, 255, 255, 0.25); animation: fadeIn 0.5s ease-out; }
        .wide-card { max-width: 950px; display: flex; gap: 20px; }
        @media (max-width: 768px) { .wide-card { flex-direction: column; } }

        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        input, select { width: 100%; padding: 13px; margin: 10px 0; border-radius: 8px; border: none; background: rgba(255, 255, 255, 0.2); color: white; font-size: 16px; }
        input::placeholder { color: #eee; }
        input:focus, select:focus { background: rgba(255, 255, 255, 0.35); outline: none; }
        select option { background: #232526; color: white; }

        button { width: 100%; padding: 13px; background: #bf55ec; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: bold; cursor: pointer; transition: 0.3s; margin-top: 12px; }
        button:hover { background: #9b59b6; transform: translateY(-2px); }
        .link-text { text-align: center; margin-top: 15px; cursor: pointer; text-decoration: underline; font-size: 14px; opacity: 0.8; }
        .link-text:hover { opacity: 1; }

        .lang-bar { position: absolute; top: 20px; right: 20px; display: flex; gap: 10px; z-index: 10;}
        .lang-btn { width: auto; padding: 6px 12px; background: rgba(255,255,255,0.2); font-size: 14px; border-radius: 5px; }
        .lang-btn.active { background: #bf55ec; }

        .chat-box { background: rgba(0,0,0,0.25); border-radius: 8px; height: 260px; overflow-y: auto; padding: 10px; margin-bottom: 10px; display: flex; flex-direction: column; gap: 8px; }
        .msg { padding: 8px 12px; border-radius: 8px; max-width: 75%; font-size: 14px; word-wrap: break-word; }
        .msg.sent { background: #bf55ec; align-self: flex-end; }
        .msg.received { background: rgba(255,255,255,0.2); align-self: flex-start; }
        
        .user-row { padding: 12px; background: rgba(255,255,255,0.1); margin: 5px 0; border-radius: 6px; cursor: pointer; transition: 0.2s; display: flex; justify-content: space-between; align-items: center; }
        .user-row:hover, .user-row.active { background: rgba(191, 85, 236, 0.4); }
        .unread-badge { background: #ff416c; color: white; font-size: 12px; font-weight: bold; padding: 2px 8px; border-radius: 12px; }
        
        .info-box-text { line-height: 1.6; text-align: justify; font-size: 15px; background: rgba(0,0,0,0.15); padding: 15px; border-radius: 8px; border-left: 4px solid #bf55ec; }
        .header-action-btn { background: transparent; border: 1px solid rgba(255,255,255,0.3); padding: 6px 12px; border-radius: 6px; font-size: 12px; cursor: pointer; color: white; margin-top: 0; width: auto; }
        .header-action-btn:hover { background: rgba(255,65,108,0.5); border-color: transparent; }
      `}</style>

      <div className="live-counter">
        <div className="live-dot"></div>
        <span>{t.liveUsers} {activeUsers}</span>
      </div>

      <div className="lang-bar">
        <button className={`lang-btn ${lang === 'az' ? 'active' : ''}`} onClick={() => setLang('az')}>AZ</button>
        <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
      </div>

      {view === 'login' && (
        <div className="card">
          <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>{t.welcome}</h2>
          <input type="text" placeholder={t.username} value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
          <input type="password" placeholder={t.password} value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
          <button onClick={handleLogin}>{t.login}</button>
          <div className="link-text" onClick={() => setView('register')}>{t.register}</div>
          <div className="link-text" onClick={() => setView('forgot')}>{t.forgotPass}</div>
        </div>
      )}

      {view === 'register' && (
        <div className="card">
          <h2 style={{ textAlign: 'center' }}>{t.register}</h2>
          <input type="text" placeholder={t.username} value={formData.regUser} onChange={(e) => setFormData({ ...formData, regUser: e.target.value })} />
          <input type="email" placeholder={t.email} value={formData.regEmail} onChange={(e) => setFormData({ ...formData, regEmail: e.target.value })} />
          <input type="password" placeholder={t.password} value={formData.regPass} onChange={(e) => setFormData({ ...formData, regPass: e.target.value })} />
          <button onClick={handleRegister}>{t.register}</button>
          <div className="link-text" onClick={() => setView('login')}>{t.backToLogin}</div>
        </div>
      )}

      {view === 'info' && (
        <div className="card" style={{ maxWidth: '500px' }}>
          <h3 style={{ textAlign: 'center', color: '#bf55ec' }}>💡 Akademiya Qaydaları</h3>
          <p className="info-box-text">{t.infoText}</p>
          <button onClick={() => setView('skills')}>{t.understandBtn}</button>
        </div>
      )}

      {view === 'skills' && (
        <div className="card">
          <h3>{t.selectSkill}</h3>
          <select value={selectedSpecialty} onChange={(e) => setSelectedSpecialty(e.target.value)}>
            {globalSpecialties.map((spec, i) => <option key={i} value={spec}>{spec}</option>)}
          </select>
          {selectedSpecialty === "Digər (Other)" && (
            <input type="text" placeholder={t.customSkillPlaceholder} value={customSkill} onChange={(e) => setCustomSkill(e.target.value)} />
          )}
          <button onClick={saveSkillsAndFinish}>{t.finishReg}</button>
        </div>
      )}

      {view === 'dashboard' && currentUser && (
        <div className="card" style={{ maxWidth: '500px' }}>
          <h2>🚀 {t.welcome}, {currentUser.username}!</h2>
          <p><strong>{t.skillsTitle}</strong> {currentUser.skill}</p>
          <hr style={{ opacity: 0.3, margin: '20px 0' }} />
          <h3>{t.chatWithAdmin}</h3>
          <div className="chat-box">
            {messages.filter(m => m.sender === currentUser.username || m.receiver === currentUser.username).map((m, i) => (
              <div key={i} className={`msg ${m.sender === currentUser.username ? 'sent' : 'received'}`}>
                <strong>{m.sender}:</strong> {m.text} <span style={{ fontSize: '10px', opacity: 0.6 }}>({m.time})</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '5px' }}>
            <input type="text" placeholder={t.typeMessage} value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMessage()} />
            <button style={{ width: 'auto' }} onClick={sendMessage}>{t.send}</button>
          </div>
          <button style={{ background: '#ff416c', marginTop: '20px' }} onClick={() => { setCurrentUser(null); setView('login'); }}>{t.logout}</button>
        </div>
      )}

      {view === 'admin' && (
        <div className="card wide-card">
          <div style={{ flex: 1, borderRight: '1px solid rgba(255,255,255,0.2)', paddingRight: '15px' }}>
            <h2>{t.adminPanel}</h2>
            <h4>{t.registeredUsers}</h4>
            
            <div style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '5px' }}>
              {getSortedUsersForAdmin().map((u, i) => (
                <div key={i} className={`user-row ${activeChatUser === u.username ? 'active' : ''}`} onClick={() => selectUserForChat(u.username)}>
                  <div>
                    <strong>{u.username}</strong><br/>
                    <span style={{ fontSize: '12px', opacity: 0.8 }}>🎯 {u.skill.substring(0,25)}...</span>
                  </div>
                  {u.unreadCount > 0 && <div className="unread-badge">{u.unreadCount}</div>}
                </div>
              ))}
              {users.length === 0 && <p style={{ fontSize: '14px', opacity: 0.6 }}>Hələ tələbə yoxdur.</p>}
            </div>
            
            <button style={{ background: '#ff416c', marginTop: '20px' }} onClick={() => { setCurrentUser(null); setView('login'); setActiveChatUser(null); }}>{t.logout}</button>
          </div>

          <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            {activeChatUser ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <h4 style={{ margin: 0 }}>{t.chatWithUser} <span style={{ color: '#bf55ec' }}>{activeChatUser}</span></h4>
                  <button className="header-action-btn" onClick={deleteActiveChat}>{t.deleteChat}</button>
                </div>

                <div className="chat-box" style={{ height: '350px' }}>
                  {messages.filter(m => (m.sender === 'Admin' && m.receiver === activeChatUser) || (m.sender === activeChatUser && m.receiver === 'Admin')).map((m, i) => (
                    <div key={i} className={`msg ${m.sender === 'Admin' ? 'sent' : 'received'}`}>
                      <strong>{m.sender}:</strong> {m.text} <span style={{ fontSize: '10px', opacity: 0.6 }}>({m.time})</span>
                    </div>
                  ))}
                </div>
                
                <div style={{ display: 'flex', gap: '5px' }}>
                  <input type="text" placeholder={t.typeMessage} value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMessage()} />
                  <button style={{ width: 'auto' }} onClick={sendMessage}>{t.send}</button>
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0.7 }}>
                Mesajlaşmaq üçün soldan bir tələbə seçin.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}