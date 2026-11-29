const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const crypto = require('crypto');
const path = require('path');
const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.json({ ok: true, service: 'devletler-2026' }));

const countries = [
  ['Türkiye','🇹🇷','Ankara',920],['Suriye','🇸🇾','Şam',65],['Irak','🇮🇶','Bağdat',240],['İran','🇮🇷','Tahran',390],
  ['Suudi Arabistan','🇸🇦','Riyad',760],['Ürdün','🇯🇴','Amman',55],['Lübnan','🇱🇧','Beyrut',35],['İsrail','🇮🇱','Kudüs',520],
  ['Filistin','🇵🇸','Ramallah',18],['Mısır','🇪🇬','Kahire',390],['Katar','🇶🇦','Doha',220],['Birleşik Arap Emirlikleri','🇦🇪','Abu Dabi',480],
  ['Kuveyt','🇰🇼','Kuveyt',150],['Bahreyn','🇧🇭','Manama',48],['Umman','🇴🇲','Maskat',105],['Yemen','🇾🇪','Sana',28]
].map(([name,flag,capital,gdp])=>({name,flag,capital,gdp,cash:Math.round(gdp*.22),approval:50+Math.floor(Math.random()*16)}));
const roles = ['Devlet Başkanı','Maliye Bakanı','Dışişleri Bakanı','Eğitim Bakanı','Sağlık Bakanı','Ulaştırma Bakanı','Enerji Bakanı','Tarım Bakanı','Milletvekili','Muhalefet Lideri'];
const rooms = new Map();
function code(){ let c; do { c = String(Math.floor(100000 + Math.random()*900000)); } while(rooms.has(c)); return c; }
function publicRoom(r){ return {code:r.code, year:r.year, quarter:r.quarter, players:[...r.players.values()].map(p=>({id:p.id,name:p.name,country:p.country,role:p.role})), countries:r.countries.map(c=>({...c, occupiedBy:[...r.players.values()].find(p=>p.country===c.name)?.name || null})), log:r.log.slice(-12)}; }
function emitRoom(r){ io.to(r.code).emit('room:update', publicRoom(r)); }
io.on('connection', socket=>{
  socket.on('room:create', ({name})=>{
    const roomCode=code(); const r={code:roomCode,year:2026,quarter:1,countries:countries.map(c=>({...c})),players:new Map(),log:['2026 yılı başladı. Yeni hükümetler kurulmayı bekliyor.'],host:socket.id};
    rooms.set(roomCode,r); socket.join(roomCode); const playerName=String(name||'Oyuncu').trim().slice(0,22)||'Oyuncu'; r.players.set(socket.id,{id:socket.id,name:playerName,country:null,role:null}); socket.data.room=roomCode; socket.emit('room:created',{code:roomCode}); emitRoom(r);
  });
  socket.on('room:join', ({code:raw,name})=>{
    const c=String(raw||'').trim(); const r=rooms.get(c); if(!r) return socket.emit('error:message','Bu oda bulunamadı. Oda kodunu kontrol et.');
    const playerName=String(name||'Oyuncu').trim().slice(0,22)||'Oyuncu';
    const p={id:socket.id,name:playerName,country:null,role:null}; r.players.set(socket.id,p); socket.join(c); socket.data.room=c;
    socket.emit('room:joined',{code:c}); r.log.push(`${playerName} odaya katıldı.`); emitRoom(r);
  });
  socket.on('player:choose', ({country,role})=>{
    const r=rooms.get(socket.data.room); if(!r) return;
    const p=r.players.get(socket.id); if(!p) return;
    if(!r.countries.some(x=>x.name===country)) return socket.emit('error:message','Geçersiz ülke.');
    const other=[...r.players.values()].find(x=>x.country===country && x.id!==socket.id);
    if(other) return socket.emit('error:message','Bu ülke başka bir oyuncu tarafından seçilmiş.');
    if(!roles.includes(role)) return socket.emit('error:message','Geçersiz görev.');
    p.country=country; p.role=role; r.log.push(`${p.name}, ${country} için ${role} görevini seçti.`); emitRoom(r);
  });
  socket.on('turn:advance',()=>{
    const r=rooms.get(socket.data.room); if(!r) return;
    if(r.host!==socket.id) return socket.emit('error:message','Turu yalnızca oda sahibi ilerletebilir.');
    r.quarter++; if(r.quarter>4){r.quarter=1;r.year++;}
    r.countries.forEach(c=>{ c.cash=Math.max(0,Math.round(c.cash*1.012 + c.gdp*.004)); });
    if(r.year>2026 && (r.year-2026)%5===0 && r.quarter===1) r.log.push(`${r.year} yılı: Genel seçim dönemi başladı.`);
    else r.log.push(`${r.year}, ${['','Ocak-Mart','Nisan-Haziran','Temmuz-Eylül','Ekim-Aralık'][r.quarter]} dönemi tamamlandı.`);
    emitRoom(r);
  });
  socket.on('disconnect',()=>{const r=rooms.get(socket.data.room); if(!r)return; const p=r.players.get(socket.id); if(p){r.log.push(`${p.name} odadan ayrıldı.`);r.players.delete(socket.id);if(r.host===socket.id)r.host=r.players.keys().next().value||null;emitRoom(r);}});
});
server.listen(PORT,()=>console.log(`DEVLETLER 2026 listening on ${PORT}`));
