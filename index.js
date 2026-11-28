const 【entity-express¦canonical_name=express】 = require('【entity-express¦canonical_name=express】');
const 【entity-axios¦canonical_name=axios】 = require('【entity-axios¦canonical_name=axios】');
require('dotenv').config();
const app = 【entity-express¦canonical_name=express】();
app.use(【entity-express¦canonical_name=express】.json());
const VERIFY_TOKEN = 'gestionworld123';
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;
app.get('/', (req, res) => { res.send('Bot Gestion World activo'); });
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === VERIFY_TOKEN) { res.status(200).send(challenge); }
  else { res.sendStatus(403); }
});
app.post('/webhook', async (req, res) => {
  console.log('--- LLEGO UN MENSAJE ---');
  try {
    const entry = req.body.entry && req.body.entry[0];
    const changes = entry && entry.changes && entry.changes[0];
    const value = changes && changes.value;
    const message = value && value.messages && value.messages[0];
    if (message && message.type === 'text') {
      const from = message.from;
      const text = message.text.body.toLowerCase();
      let reply = 'Hola, soy el bot de Gestion World. ¿Para qué visa quieres información? Escribe: USA, Canada o Schengen.';
      if (text.includes('usa') || text.includes('eeuu')) { reply = 'Para la visa USA te pedimos: pasaporte vigente, formulario DS-160, foto, y entrevista. ¿Quieres que te ayudemos? Escríbenos al +593 93 961 9040.'; }
      else if (text.includes('canada')) { reply = 'Para la visa de Canada te pedimos: pasaporte vigente, prueba de fondos, carta de invitación. ¿Quieres que te ayudemos? Escríbenos al +593 93 961 9040.'; }
      else if (text.includes('schengen') || text.includes('europa')) { reply = 'Para la visa Schengen te pedimos: pasaporte vigente, seguro de viaje, reserva de hotel y vuelo, y prueba de fondos. ¿Quieres que te ayudemos? Escríbenos al +593 93 961 9040.'; }
      await axios.post('https://graph.facebook.com/v18.0/' + PHONE_NUMBER_ID + '/messages', { messaging_product: 'whatsapp', to: from, type: 'text', text: { body: reply } }, { headers: { Authorization: 'Bearer ' + WHATSAPP_TOKEN, 'Content-Type': 'application/json' } });
      console.log('Respuesta enviada a ' + from);
    }
  } catch (err) { console.log('ERROR AL ENVIAR:', err.response ? err.response.data : err.message); }
  res.sendStatus(200);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => { console.log('Bot corriendo en puerto ' + PORT); });