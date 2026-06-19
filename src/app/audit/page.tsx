'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AuditEngine } from '@/components/audit/AuditEngine'
import { Reveal } from '@/components/ui/Reveal'

const SAMPLES = [
  {
    label: 'JS Auth (SQL Injection)',
    lang: 'JS',
    color: '#f7df1e',
    code: `async function loginUser(username, password) {
  const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
  const result = await db.query(query);
  if (result.rows.length > 0) {
    const token = jwt.sign(result.rows[0], 'secret123', { expiresIn: '30d' });
    localStorage.setItem('user', JSON.stringify(result.rows[0]));
    return { success: true, token };
  }
  return { success: false };
}`,
  },
  {
    label: 'React Component (XSS + Leaks)',
    lang: 'RX',
    color: '#61dafb',
    code: `function UserProfile({ userId }) {
  const [user, setUser] = useState()
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch('/api/user/' + userId)
      .then(res => res.json())
      .then(data => setUser(data))

    fetch('/api/posts?user=' + userId)
      .then(res => res.json())
      .then(data => setPosts(data))
  })

  return (
    <div>
      <h1>{user.name}</h1>
      <p dangerouslySetInnerHTML={{ __html: user.bio }} />
      {posts.map(post => <div>{post.title}</div>)}
    </div>
  )
}`,
  },
  {
    label: 'Python Data Fetch (N+1 + No Error Handling)',
    lang: 'PY',
    color: '#3572a5',
    code: `import requests

def get_all_users(user_ids):
    users = []
    for uid in user_ids:
        response = requests.get("http://api.example.com/users/" + str(uid))
        data = response.json()
        users.append(data)
    return users

def calculate_average_age(users):
    total = 0
    for user in users:
        total += user['age']
    return total / len(users)`,
  },
  {
    label: 'Node.js File Upload (Path Traversal)',
    lang: 'JS',
    color: '#68a063',
    code: `const express = require('express');
const fs = require('fs');
const app = express();

app.post('/upload', (req, res) => {
  const filename = req.body.filename;
  const content = req.body.content;
  fs.writeFileSync('./uploads/' + filename, content);
  res.send('Saved: ' + filename);
});

app.get('/file/:name', (req, res) => {
  const data = fs.readFileSync('./uploads/' + req.params.name, 'utf8');
  res.send(data);
});`,
  },
]

export default function AuditPage() {
  const [selectedCode, setSelectedCode] = useState<string | null>(null)

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right,rgba(255,255,255,0.025) 1px,transparent 1px), linear-gradient(to bottom,rgba(255,255,255,0.025) 1px,transparent 1px)',
            backgroundSize: '50px 50px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
          }}
        />
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#C8FF00]/[0.05] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-3xl mx-auto px-6 text-center pt-12 pb-6 relative z-10">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">Live Engine</div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Run a Discernment
              <br />
              <em className="italic font-normal text-white/40" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Audit Right Now.
              </em>
            </h1>
            <p className="text-sm text-neutral-500 max-w-md mx-auto">
              Paste your AI-generated code, or try one of these vulnerable examples:
            </p>
          </Reveal>

          {/* Sample code buttons */}
          <Reveal delay={0.15}>
            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {SAMPLES.map((s, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedCode(s.code)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-white/[0.03] text-xs text-neutral-400 hover:border-white/20 hover:text-white transition-all"
                >
                  <span
                    className="text-[9px] font-black px-1.5 py-0.5 rounded text-black"
                    style={{ background: s.color }}
                  >
                    {s.lang}
                  </span>
                  {s.label}
                </motion.button>
              ))}
            </div>
          </Reveal>
        </div>

        <AuditEngine hideHeader initialCode={selectedCode} />
      </main>
      <Footer />
    </>
  )
}
