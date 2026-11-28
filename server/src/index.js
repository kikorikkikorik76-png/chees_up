/* CHEES.UP — сервер: лидерборд, профили, поиск соперника и комнаты.
   Cloudflare Worker + один Durable Object. Секрет BOT_TOKEN задаётся только в панели Cloudflare. */
import '../../js/engine.js';
import {Hub} from './hub.js';
export {Hub};

export default{
 fetch(req,env){return env.HUB.get(env.HUB.idFromName('main')).fetch(req)}
};
