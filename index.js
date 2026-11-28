const express = require('express');
const axios = require('axios');
require('dotenv').config();
const app = express();
app.use(express.json());
const TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_ID = process.env.PHONE_NUMBER_ID;
const VERIFY_TOKEN = 'gestionworld123';
console.log('PHONE_ID que esta usando el bot:', PHONE_ID);
console.log('TOKEN empieza con:', TOKEN ? TOKEN.substring(0, 10) + '...' : 'NO HAY TOKEN');
app.get('/webhook', (req, res) => {
  if (req.query['hub.verify_token'] === VERIFY_TOKEN) {
    res.send(req.query['hub.challenge']);
  } else {
    res.sendStatus(403);
  }
});
app.post('/webhook', async (req, res) => {
  console.log('--- LLEGO UN MENSAJE A TU BOT ---');
  console.log(JSON.stringify(req.body, null, 2));
  const msg = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  if (msg) {
    const from = msg.from;
    const text = msg.text?.body?.toLowerCase() || '';
    console.log('De:', from, 'Texto:', text);
    let reply = 'Hola! Soy el bot de Gestion World. Escribe VISA para ver opciones.';
    if (text.includes('hola')) reply = 'Hola! Bienvenido a Gestion World. Que visa te interesa? USA, Canada o Schengen?';
    if (text.includes('visa')) reply = 'Perfecto. Tenemos Visa USA, Canada, Schengen, Reino Unido y mas. Cual te interesa?';
    if (text.includes('usa')) reply = 'Elegiste Visa USA. Ya tienes pasaporte vigente? Responde SI o NO';
    if (text.includes('asesor')) reply = 'Perfecto, te paso con un asesor de Gestion World. Un momento por favor.';
    console.log('Voy a responder:', reply);
    try {
      const r = await axios.post(`https://graph.facebook.com/v18.0/${PHONE_ID}/messages`, { messaging_product: 'whatsapp', to: from, text: { body: reply } }, { headers: { Authorization: `Bearer ${TOKEN}` } });
      console.log('RESPUESTA ENVIADA OK:', r.data);
    } catch (e) {
      console.log('ERROR AL ENVIAR:', e.response ? e.response.data : e.message);
    }
  } else {
    console.log('No era un mensaje de texto, era otra cosa (ej: estado)');
  }
.sendStatus(200);
});
app.listen(process.env.PORT || 3000, () => console.log('Bot corriendo en puerto 3000'));rm