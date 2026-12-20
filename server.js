// Secure prescription relay: website upload -> private Telegram chat.
// Requires Node.js 18+. Never put the Telegram bot token in browser code.
const express = require('express');
const multer = require('multer');
const FormData = require('form-data');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();
const app = express();
const upload = multer({storage:multer.memoryStorage(),limits:{fileSize:10*1024*1024,files:1},fileFilter:(req,file,cb)=>{
 const ok=['image/jpeg','image/png','image/webp','application/pdf'].includes(file.mimetype);
 cb(ok?null:new Error('نوع الملف غير مدعوم.'),ok);
}});
app.use(express.json({limit:'100kb'}));
app.use(express.static(__dirname));
app.use('/api/',rateLimit({windowMs:15*60*1000,limit:8,standardHeaders:true,legacyHeaders:false}));
app.post('/api/prescription',upload.single('prescription'),async(req,res)=>{
 try{
  if(req.body.website)return res.status(200).json({ok:true}); // honeypot
  const {customerName,phone,address=''}=req.body;
  if(!customerName||!/^01\d{9}$/.test(phone||'')||!req.file)return res.status(400).json({message:'راجعي الاسم ورقم الموبايل والملف المرفق.'});
  const token=process.env.TELEGRAM_BOT_TOKEN, chatId=process.env.TELEGRAM_CHAT_ID;
  if(!token||!chatId)return res.status(503).json({message:'استقبال الروشتات لم يتم تفعيله بعد. يرجى التواصل مع الصيدلية هاتفياً.'});
  const caption=`روشتة جديدة - Farida Farmacy\nالاسم: ${customerName}\nالموبايل: ${phone}\nالعنوان: ${address||'غير مذكور'}`;
  const body=new FormData(); body.append('chat_id',chatId);body.append('caption',caption);body.append('document',req.file.buffer,{filename:path.basename(req.file.originalname).replace(/[^\w.\-\u0600-\u06FF]/g,'_'),contentType:req.file.mimetype});
  const tg=await fetch(`https://api.telegram.org/bot${token}/sendDocument`,{method:'POST',body,headers:body.getHeaders()});
  const result=await tg.json();
  if(!tg.ok||!result.ok)throw new Error('Telegram delivery failed');
  res.json({ok:true});
 }catch(err){console.error('Prescription relay error:',err.message);res.status(500).json({message:'تعذر إرسال الروشتة حالياً. اتصلي بالصيدلية على 01019791559.'});}
});

// Customer checkout -> formatted order report in the same private Telegram chat.
app.post('/api/order',async(req,res)=>{
 try{
  const {customerName,phone,address='',items}=req.body||{};
  if(!customerName||customerName.length>100||!/^01\d{9}$/.test(phone||'')||!Array.isArray(items)||items.length<1||items.length>50)
   return res.status(400).json({message:'راجعي الاسم ورقم الموبايل والعنوان والمنتجات.'});
  let total=0; const lines=[];
  for(const item of items){
   const name=String(item.name||'').slice(0,120); const qty=Number(item.qty); const price=Number(item.price);
   if(!name||!Number.isInteger(qty)||qty<1||qty>99||!Number.isFinite(price)||price<0||price>10000000)
    return res.status(400).json({message:'بيانات أحد المنتجات غير صحيحة.'});
   total+=qty*price; lines.push(`• ${name} × ${qty} — ${(qty*price).toFixed(2)} ج.م`);
  }
  const token=process.env.TELEGRAM_BOT_TOKEN,chatId=process.env.TELEGRAM_CHAT_ID;
  if(!token||!chatId)return res.status(503).json({message:'استقبال الطلبات لم يتم تفعيله بعد. يرجى التواصل مع الصيدلية.'});
  const report=`🛍️ طلب جديد - Farida Farmacy\n\n👤 الاسم: ${customerName}\n📞 الموبايل: ${phone}\n📍 العنوان: ${address||'غير مذكور'}\n\n📦 المنتجات:\n${lines.join('\n')}\n\n💰 الإجمالي التقريبي: ${total.toFixed(2)} ج.م\n\nيرجى مراجعة التوفر والسعر وتأكيد الطلب مع العميل.`;
  const tg=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:chatId,text:report})});
  const result=await tg.json(); if(!tg.ok||!result.ok)throw new Error('Telegram delivery failed');
  res.json({ok:true});
 }catch(err){console.error('Order relay error:',err.message);res.status(500).json({message:'تعذر إرسال الطلب حالياً. حاولي مرة أخرى.'});}
});

app.use((err,req,res,next)=>{if(err instanceof multer.MulterError)return res.status(400).json({message:'حجم الملف أكبر من 10MB أو عدد الملفات غير صحيح.'});res.status(400).json({message:err.message||'ملف غير صالح.'});});
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`Farida Farmacy server running on ${port}`));
