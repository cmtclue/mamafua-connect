const express=require('express');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json());
let mamafuas=[
{id:1,name:"Mama Mary",estate:"Kawangware",price:600,rating:4.8,jobs:42,status:"verified"},
{id:2,name:"Mama Kamau",estate:"Westlands",price:1000,rating:4.9,jobs:47,status:"verified"},
{id:3,name:"Mama Njoroge",estate:"Buruburu",price:750,rating:4.7,jobs:31,status:"verified"},
{id:4,name:"Mama Otieno",estate:"Kilimani",price:900,rating:4.8,jobs:44,status:"verified"},
{id:5,name:"Mama Wanjiru",estate:"Kibera",price:550,rating:4.6,jobs:28,status:"verified"},
{id:6,name:"Mama Achieng",estate:"Umoja",price:650,rating:4.7,jobs:35,status:"verified"},
{id:7,name:"Mama Njeri",estate:"Kasarani",price:700,rating:4.8,jobs:39,status:"verified"},
{id:8,name:"Mama Chebet",estate:"Roysambu",price:600,rating:4.9,jobs:51,status:"verified"},
{id:9,name:"Mama Atieno",estate:"Donholm",price:650,rating:4.6,jobs:22,status:"verified"},
{id:10,name:"Mama Muthoni",estate:"South C",price:800,rating:4.7,jobs:30,status:"verified"}
];
let users=[],payments=[],reports=[];
app.get('/health',(q,r)=>r.json({ok:true}));
app.get('/api/mamafuas',(q,r)=>r.json(mamafuas.filter(m=>m.status==='verified')));
app.post('/api/auth/signup',(q,r)=>{const u={id:Date.now(),...q.body,status:q.body.role==='mamafua'?'pending':'active'};users.push(u);r.json({ok:true,user:u})});
app.get('/api/admin/overview',(q,r)=>r.json({totalUsers:users.length,totalMamafuas:mamafuas.length,verified:mamafuas.filter(m=>m.status==='verified').length,pending:mamafuas.filter(m=>m.status==='pending').length,feesTotal:payments.reduce((a,b)=>a+b.amount,0),reports:reports.length}));
app.post('/api/admin/kyc/:id',(q,r)=>{let m=mamafuas.find(x=>x.id==q.params.id);if(m)m.status=q.body.action==='approve'?'verified':'rejected';r.json({ok:true,m})});
app.post('/api/payments/stk-push',(q,r)=>{const p={id:Date.now(),phone:q.body.phone,amount:q.body.amount,mamafuaId:q.body.mamafuaId,time:new Date().toISOString(),status:'pending'};payments.push(p);r.json({ok:true,message:'STK Push sent',payment:p})});
app.post('/api/reports',(q,r)=>{const rep={id:Date.now(),...q.body,time:new Date().toISOString()};reports.push(rep);r.json({ok:true,rep})});
app.listen(process.env.PORT||10000,()=>console.log('MamaFua backend on'));
