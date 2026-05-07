import { useState } from "react";

const INIT_USERS = [
  { id: 1, email: "admin@eduspeak.com",  password: "admin123",   role: "admin",   name: "Super Admin",  country: "🇵🇭 Philippines", status: "Active", flag: "🇵🇭" },
  { id: 2, email: "maria@eduspeak.com",  password: "tutor123",   role: "tutor",   name: "Maria Santos", country: "🇵🇭 Philippines", status: "Active", flag: "🇵🇭" },
  { id: 3, email: "yuki@eduspeak.com",   password: "student123", role: "student", name: "Yuki Tanaka",  country: "🇯🇵 Japan",       status: "Active", flag: "🇯🇵" },
];

const ROLE_COLORS = { admin: "#ef4444", tutor: "#4f46e5", student: "#10b981" };
const ROLE_ICONS  = { admin: "🛡️", tutor: "👩‍🏫", student: "🎓" };
const COUNTRIES = ["🇵🇭 Philippines","🇯🇵 Japan","🇰🇷 South Korea","🇨🇳 China","🇹🇭 Thailand","🇻🇳 Vietnam","🇮🇩 Indonesia","🇮🇳 India","🇲🇾 Malaysia","🇸🇬 Singapore","🌍 Other"];

const Badge = ({ role }) => (
  <span style={{ background: ROLE_COLORS[role]+"18", color: ROLE_COLORS[role], fontWeight: 700, fontSize: 12, padding: "3px 10px", borderRadius: 20 }}>
    {ROLE_ICONS[role]} {role.charAt(0).toUpperCase()+role.slice(1)}
  </span>
);
const Card = ({ children, style }) => (
  <div style={{ background: "#fff", borderRadius: 16, padding: 22, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", ...style }}>{children}</div>
);
const Btn = ({ children, onClick, color="#4f46e5", text="#fff", style, disabled }) => (
  <button disabled={disabled} onClick={onClick} style={{ background: disabled?"#e2e8f0":color, color: disabled?"#94a3b8":text, border:"none", borderRadius:10, padding:"11px 18px", cursor:disabled?"not-allowed":"pointer", fontWeight:700, fontSize:14, width:"100%", ...style }}>
    {children}
  </button>
);
const Field = ({ label, type="text", value, onChange, placeholder, as }) => (
  <div style={{ marginBottom: 13 }}>
    <label style={{ fontSize:12, fontWeight:700, color:"#475569", display:"block", marginBottom:4 }}>{label}</label>
    {as === "select"
      ? <select value={value} onChange={onChange} style={{ width:"100%", padding:"10px 13px", border:"1px solid #e2e8f0", borderRadius:10, fontSize:14, outline:"none", background:"#fff", boxSizing:"border-box" }}>{placeholder}</select>
      : <input type={type} value={value} onChange={onChange} placeholder={placeholder} style={{ width:"100%", padding:"10px 13px", border:"1px solid #e2e8f0", borderRadius:10, fontSize:14, outline:"none", boxSizing:"border-box" }} />
    }
  </div>
);

// ── AUTH PAGES ────────────────────────────────────────────────────────────────
function AuthPage({ users, setUsers, onLogin }) {
  const [tab, setTab]       = useState("login");
  const [email, setEmail]   = useState("");
  const [pass, setPass]     = useState("");
  const [err, setErr]       = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const [rName, setRName]         = useState("");
  const [rEmail, setREmail]       = useState("");
  const [rPass, setRPass]         = useState("");
  const [rPass2, setRPass2]       = useState("");
  const [rRole, setRRole]         = useState("student");
  const [rCountry, setRCountry]   = useState("");
  const [rSpecialty, setRSpecialty] = useState("");
  const [rErr, setRErr]           = useState("");

  const doLogin = () => {
    setErr(""); setLoading(true);
    setTimeout(() => {
      const u = users.find(u => u.email === email && u.password === pass);
      if (u) { if (u.status === "Suspended") { setErr("Your account has been suspended. Contact admin."); } else { onLogin(u); } }
      else setErr("Invalid email or password.");
      setLoading(false);
    }, 700);
  };

  const doRegister = () => {
    setRErr("");
    if (!rName.trim()) return setRErr("Please enter your full name.");
    if (!rEmail.includes("@")) return setRErr("Please enter a valid email.");
    if (users.find(u => u.email === rEmail)) return setRErr("Email already registered.");
    if (rPass.length < 6) return setRErr("Password must be at least 6 characters.");
    if (rPass !== rPass2) return setRErr("Passwords do not match.");
    if (!rCountry) return setRErr("Please select your country.");
    if (rRole === "tutor" && !rSpecialty.trim()) return setRErr("Please enter your teaching specialty.");
    const flag = rCountry.split(" ")[0];
    const newUser = { id: users.length+1, email: rEmail, password: rPass, role: rRole, name: rName, country: rCountry, status: "Active", flag, specialty: rSpecialty };
    setUsers(p => [...p, newUser]);
    setSuccess(`✅ Account created! Welcome, ${rName}! You can now sign in.`);
    setTab("login"); setEmail(rEmail); setPass(rPass);
    setRName(""); setREmail(""); setRPass(""); setRPass2(""); setRRole("student"); setRCountry(""); setRSpecialty("");
  };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#0ea5e9 100%)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter,sans-serif", padding:20 }}>
      <div style={{ width:"100%", maxWidth:430 }}>
        <div style={{ textAlign:"center", marginBottom:24 }}>
          <div style={{ fontSize:38 }}>🌐</div>
          <div style={{ fontSize:24, fontWeight:800, color:"#fff", marginTop:6 }}>EduSpeak</div>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.75)", marginTop:3 }}>Online English Teaching Platform</div>
        </div>

        <div style={{ display:"flex", background:"rgba(255,255,255,0.15)", borderRadius:12, padding:4, marginBottom:18 }}>
          {[["login","Sign In"],["register","Sign Up"]].map(([t,l]) => (
            <button key={t} onClick={() => { setTab(t); setErr(""); setRErr(""); setSuccess(""); }} style={{ flex:1, padding:"9px 0", border:"none", borderRadius:9, cursor:"pointer", fontSize:13, fontWeight:700, background:tab===t?"#fff":"transparent", color:tab===t?"#4f46e5":"rgba(255,255,255,0.85)" }}>{l}</button>
          ))}
        </div>

        <Card>
          {tab === "login" && (
            <>
              <h3 style={{ margin:"0 0 16px", fontSize:17, color:"#1e293b" }}>Welcome back! 👋</h3>
              {success && <div style={{ background:"#dcfce7", color:"#166534", borderRadius:8, padding:"10px 13px", fontSize:13, marginBottom:14, fontWeight:600 }}>{success}</div>}
              <Field label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@eduspeak.com" />
              <Field label="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" />
              {err && <div style={{ color:"#ef4444", fontSize:13, marginBottom:12 }}>⚠️ {err}</div>}
              <Btn onClick={doLogin} disabled={loading}>{loading?"Signing in...":"Sign In"}</Btn>
              <div style={{ margin:"16px 0 10px", fontSize:12, color:"#94a3b8", textAlign:"center", fontWeight:600 }}>— Demo Accounts —</div>
              <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                {INIT_USERS.map(u => (
                  <button key={u.email} onClick={() => { setEmail(u.email); setPass(u.password); setSuccess(""); setErr(""); }} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 13px", border:"1px solid #e2e8f0", borderRadius:10, cursor:"pointer", background:"#f8fafc", fontSize:13 }}>
                    <span>{ROLE_ICONS[u.role]} {u.name}</span><Badge role={u.role} />
                  </button>
                ))}
              </div>
            </>
          )}

          {tab === "register" && (
            <>
              <h3 style={{ margin:"0 0 4px", fontSize:17, color:"#1e293b" }}>Create an Account 🚀</h3>
              <p style={{ margin:"0 0 16px", fontSize:12, color:"#64748b" }}>Join EduSpeak as a Tutor or Student.</p>
              <div style={{ display:"flex", gap:10, marginBottom:16 }}>
                {["student","tutor"].map(r => (
                  <button key={r} onClick={() => setRRole(r)} style={{ flex:1, padding:"10px 0", border:`2px solid ${rRole===r?ROLE_COLORS[r]:"#e2e8f0"}`, borderRadius:10, cursor:"pointer", background:rRole===r?ROLE_COLORS[r]+"12":"#fff", fontWeight:700, fontSize:13, color:rRole===r?ROLE_COLORS[r]:"#94a3b8" }}>
                    {ROLE_ICONS[r]} {r.charAt(0).toUpperCase()+r.slice(1)}
                  </button>
                ))}
              </div>
              <Field label="Full Name" value={rName} onChange={e=>setRName(e.target.value)} placeholder={rRole==="tutor"?"e.g. Maria Santos":"e.g. Yuki Tanaka"} />
              <Field label="Email Address" type="email" value={rEmail} onChange={e=>setREmail(e.target.value)} placeholder="you@email.com" />
              <Field label="Password" type="password" value={rPass} onChange={e=>setRPass(e.target.value)} placeholder="Min. 6 characters" />
              <Field label="Confirm Password" type="password" value={rPass2} onChange={e=>setRPass2(e.target.value)} placeholder="Repeat password" />
              <Field label="Country" value={rCountry} onChange={e=>setRCountry(e.target.value)} as="select" placeholder={<><option value="">Select your country...</option>{COUNTRIES.map(c=><option key={c} value={c}>{c}</option>)}</>} />
              {rRole === "tutor" && (
                <Field label="Teaching Specialty" value={rSpecialty} onChange={e=>setRSpecialty(e.target.value)} placeholder="e.g. Business English, IELTS, Conversational" />
              )}
              {rErr && <div style={{ color:"#ef4444", fontSize:13, marginBottom:12 }}>⚠️ {rErr}</div>}
              <Btn onClick={doRegister} color={ROLE_COLORS[rRole]}>
                {rRole==="tutor"?"👩‍🏫 Register as Tutor":"🎓 Register as Student"}
              </Btn>
              <p style={{ fontSize:11, color:"#94a3b8", textAlign:"center", marginTop:12 }}>Already have an account? <span onClick={()=>setTab("login")} style={{ color:"#4f46e5", cursor:"pointer", fontWeight:700 }}>Sign In</span></p>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}

// ── ADMIN DASHBOARD ────────────────────────────────────────────────────────────
function AdminDashboard({ user, users, setUsers, onLogout }) {
  const [toast, setToast] = useState("");
  const notify = m => { setToast(m); setTimeout(()=>setToast(""),3000); };
  const changeRole   = (id,role)   => { setUsers(p=>p.map(u=>u.id===id?{...u,role}:u)); notify("✅ Role updated!"); };
  const toggleStatus = (id)        => { setUsers(p=>p.map(u=>u.id===id?{...u,status:u.status==="Active"?"Suspended":"Active"}:u)); notify("✅ Status updated!"); };
  const deleteUser   = (id)        => { setUsers(p=>p.filter(u=>u.id!==id)); notify("🗑️ User deleted."); };

  return (
    <div style={{ fontFamily:"Inter,sans-serif", minHeight:"100vh", background:"#f0f4ff" }}>
      {toast && <div style={{ position:"fixed",top:16,right:16,background:"#1e293b",color:"#fff",padding:"11px 18px",borderRadius:10,fontSize:13,zIndex:999 }}>{toast}</div>}
      <div style={{ background:"linear-gradient(90deg,#ef4444,#dc2626)", padding:"14px 28px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ color:"#fff" }}><div style={{ fontSize:17,fontWeight:800 }}>🛡️ Admin Dashboard</div><div style={{ fontSize:12,opacity:.8 }}>EduSpeak Control Panel</div></div>
        <div style={{ display:"flex",alignItems:"center",gap:12 }}>
          <span style={{ color:"#fff",fontSize:13 }}>👤 {user.name}</span>
          <button onClick={onLogout} style={{ background:"rgba(255,255,255,0.2)",color:"#fff",border:"none",borderRadius:8,padding:"7px 14px",cursor:"pointer",fontSize:12,fontWeight:700 }}>Logout</button>
        </div>
      </div>
      <div style={{ padding:24 }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:22 }}>
          {[["Total Users",users.length,"👥","#4f46e5"],["Tutors",users.filter(u=>u.role==="tutor").length,"👩‍🏫","#0ea5e9"],["Students",users.filter(u=>u.role==="student").length,"🎓","#10b981"],["Suspended",users.filter(u=>u.status==="Suspended").length,"🚫","#ef4444"]].map(([l,v,ic,c])=>(
            <Card key={l}><div style={{fontSize:24}}>{ic}</div><div style={{fontSize:26,fontWeight:800,color:c,marginTop:4}}>{v}</div><div style={{fontSize:12,color:"#94a3b8",marginTop:2}}>{l}</div></Card>
          ))}
        </div>
        <Card>
          <div style={{ fontWeight:700,fontSize:15,marginBottom:16 }}>👥 All Users ({users.length})</div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%",borderCollapse:"collapse",fontSize:13 }}>
              <thead>
                <tr style={{ borderBottom:"2px solid #f1f5f9" }}>
                  {["Name","Email","Country","Role","Status","Actions"].map(h=>(
                    <th key={h} style={{ textAlign:"left",padding:"8px 10px",color:"#94a3b8",fontWeight:700,fontSize:12,whiteSpace:"nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u=>(
                  <tr key={u.id} style={{ borderBottom:"1px solid #f8fafc" }}>
                    <td style={{ padding:"10px",fontWeight:600,whiteSpace:"nowrap" }}>{u.flag} {u.name}</td>
                    <td style={{ padding:"10px",color:"#64748b",fontSize:12 }}>{u.email}</td>
                    <td style={{ padding:"10px",fontSize:12 }}>{u.country}</td>
                    <td style={{ padding:"10px" }}><Badge role={u.role} /></td>
                    <td style={{ padding:"10px" }}>
                      <span style={{ fontSize:11,padding:"3px 9px",borderRadius:20,background:u.status==="Active"?"#dcfce7":"#fee2e2",color:u.status==="Active"?"#16a34a":"#dc2626",fontWeight:700 }}>{u.status}</span>
                    </td>
                    <td style={{ padding:"10px" }}>
                      <div style={{ display:"flex",gap:5,flexWrap:"wrap" }}>
                        <select value={u.role} onChange={e=>changeRole(u.id,e.target.value)} style={{ fontSize:11,padding:"4px 8px",borderRadius:7,border:"1px solid #e2e8f0",cursor:"pointer" }}>
                          <option value="student">Student</option>
                          <option value="tutor">Tutor</option>
                          <option value="admin">Admin</option>
                        </select>
                        {u.role!=="admin" && <>
                          <button onClick={()=>toggleStatus(u.id)} style={{ fontSize:11,padding:"4px 8px",borderRadius:7,border:"none",cursor:"pointer",background:u.status==="Active"?"#fee2e2":"#dcfce7",color:u.status==="Active"?"#dc2626":"#16a34a",fontWeight:700 }}>
                            {u.status==="Active"?"Suspend":"Restore"}
                          </button>
                          <button onClick={()=>deleteUser(u.id)} style={{ fontSize:11,padding:"4px 8px",borderRadius:7,border:"none",cursor:"pointer",background:"#f1f5f9",color:"#94a3b8",fontWeight:700 }}>🗑️</button>
                        </>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── TUTOR DASHBOARD ────────────────────────────────────────────────────────────
function TutorDashboard({ user, users, onLogout }) {
  const students = users.filter(u=>u.role==="student");
  return (
    <div style={{ fontFamily:"Inter,sans-serif", minHeight:"100vh", background:"#f0f4ff" }}>
      <div style={{ background:"linear-gradient(90deg,#4f46e5,#7c3aed)", padding:"14px 28px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ color:"#fff" }}><div style={{ fontSize:17,fontWeight:800 }}>👩‍🏫 Tutor Dashboard</div><div style={{ fontSize:12,opacity:.8 }}>Welcome back, {user.name}!</div></div>
        <div style={{ display:"flex",alignItems:"center",gap:12 }}>
          <Badge role="tutor" />
          <button onClick={onLogout} style={{ background:"rgba(255,255,255,0.2)",color:"#fff",border:"none",borderRadius:8,padding:"7px 14px",cursor:"pointer",fontSize:12,fontWeight:700 }}>Logout</button>
        </div>
      </div>
      <div style={{ padding:24 }}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:22 }}>
          {[["My Students",students.length,"🌍","#4f46e5"],["This Week","12","📅","#0ea5e9"],["Earnings","$432","💰","#10b981"]].map(([l,v,ic,c])=>(
            <Card key={l}><div style={{fontSize:24}}>{ic}</div><div style={{fontSize:26,fontWeight:800,color:c,marginTop:4}}>{v}</div><div style={{fontSize:12,color:"#94a3b8",marginTop:2}}>{l}</div></Card>
          ))}
        </div>
        <Card>
          <div style={{ fontWeight:700,fontSize:14,marginBottom:14 }}>🎓 Registered Students ({students.length})</div>
          {students.length === 0
            ? <div style={{ color:"#94a3b8",fontSize:13,textAlign:"center",padding:"20px 0" }}>No students yet. Share your profile link!</div>
            : students.map(s=>(
              <div key={s.id} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #f1f5f9" }}>
                <div style={{ display:"flex",gap:10,alignItems:"center" }}>
                  <span style={{ fontSize:22 }}>{s.flag}</span>
                  <div>
                    <div style={{ fontWeight:600,fontSize:13 }}>{s.name}</div>
                    <div style={{ fontSize:12,color:"#94a3b8" }}>{s.country} · {s.email}</div>
                  </div>
                </div>
                <span style={{ fontSize:11,padding:"3px 9px",borderRadius:20,background:s.status==="Active"?"#dcfce7":"#fee2e2",color:s.status==="Active"?"#16a34a":"#dc2626",fontWeight:700 }}>{s.status}</span>
              </div>
            ))
          }
        </Card>
      </div>
    </div>
  );
}

// ── STUDENT DASHBOARD ──────────────────────────────────────────────────────────
function StudentDashboard({ user, onLogout }) {
  return (
    <div style={{ fontFamily:"Inter,sans-serif", minHeight:"100vh", background:"#f0f4ff" }}>
      <div style={{ background:"linear-gradient(90deg,#10b981,#059669)", padding:"14px 28px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ color:"#fff" }}><div style={{ fontSize:17,fontWeight:800 }}>🎓 Student Portal</div><div style={{ fontSize:12,opacity:.8 }}>Welcome, {user.name}! {user.flag}</div></div>
        <div style={{ display:"flex",alignItems:"center",gap:12 }}>
          <Badge role="student" />
          <button onClick={onLogout} style={{ background:"rgba(255,255,255,0.2)",color:"#fff",border:"none",borderRadius:8,padding:"7px 14px",cursor:"pointer",fontSize:12,fontWeight:700 }}>Logout</button>
        </div>
      </div>
      <div style={{ padding:24 }}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:22 }}>
          {[["Sessions Done","0","📅","#4f46e5"],["Current Score","—","📈","#10b981"],["Level","Beginner","🎯","#f59e0b"]].map(([l,v,ic,c])=>(
            <Card key={l}><div style={{fontSize:24}}>{ic}</div><div style={{fontSize:26,fontWeight:800,color:c,marginTop:4}}>{v}</div><div style={{fontSize:12,color:"#94a3b8",marginTop:2}}>{l}</div></Card>
          ))}
        </div>
        <Card>
          <div style={{ fontWeight:700,fontSize:14,marginBottom:10 }}>👤 My Profile</div>
          {[["Name",user.name],["Email",user.email],["Country",user.country||"—"],["Role","Student 🎓"],["Status","Active ✅"]].map(([l,v])=>(
            <div key={l} style={{ display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid #f1f5f9",fontSize:13 }}>
              <span style={{ color:"#64748b" }}>{l}</span>
              <span style={{ fontWeight:600 }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop:14,background:"#f0fdf4",borderRadius:10,padding:13,fontSize:13,color:"#166534" }}>
            🎉 Account successfully created! Your tutor will assign your first lesson soon.
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── ROOT ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [users, setUsers] = useState(INIT_USERS);
  const [user, setUser]   = useState(null);
  const logout = () => setUser(null);
  if (!user) return <AuthPage users={users} setUsers={setUsers} onLogin={setUser} />;
  if (user.role==="admin")   return <AdminDashboard   user={user} users={users} setUsers={setUsers} onLogout={logout} />;
  if (user.role==="tutor")   return <TutorDashboard   user={user} users={users} onLogout={logout} />;
  if (user.role==="student") return <StudentDashboard user={user} onLogout={logout} />;
}