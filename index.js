import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
const app=express();
app.use(cors({origin:true}));
app.use(express.json({limit:'1mb'}));
app.get('/api/health',(_,res)=>res.json({ok:true,service:'Vishal AI Universe API'}));
app.post('/api/generate',async(req,res)=>{
  try{
    const {prompt,mode='chat'}=req.body||{};
    if(!prompt?.trim()) return res.status(400).json({error:'Please enter a prompt.'});
    if(!process.env.GEMINI_API_KEY) return res.status(503).json({error:'Gemini API key missing. Add GEMINI_API_KEY to your .env file and restart the server.'});
    const model=process.env.GEMINI_MODEL||'gemini-2.5-flash';
    const system={
      chat:'You are Vishal AI, a helpful, clear, friendly assistant. Reply in the language used by the user.',
      writer:'You are an expert writing assistant. Create original, useful writing based on the request.',
      code:'You are a careful programming assistant. Explain assumptions and provide safe, working code.',
      translate:'Translate the supplied text accurately. Preserve meaning and tone.',
      summarize:'Summarize the supplied text into clear key points. Do not invent facts.'
    }[mode]||'You are a helpful AI assistant.';
    const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{temperature:0.7,maxOutputTokens:2048}})
    });
    const data=await response.json();
    if(!response.ok) return res.status(response.status).json({error:data?.error?.message||'AI provider request failed.'});
    const text=data?.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('\\n')||'No response returned.';
    res.json({text,model});
  }catch(e){res.status(500).json({error:'Server error. Please try again.'});}
});
const port=process.env.PORT||3001;
app.listen(port,()=>console.log(`Vishal AI API running on http://localhost:${port}`));