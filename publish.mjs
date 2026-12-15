import {mkdirSync,copyFileSync,writeFileSync,readFileSync} from 'node:fs';
import {randomBytes} from 'node:crypto';

// Limit the deployed files to the web viewer and its data.
mkdirSync('dist/assets',{recursive:true});
for(const f of ['atlas.min.js','assets/skeleton.glb','assets/muscles.glb','assets/ao.bin','assets/DMSans.ttf']){
 copyFileSync(f,'dist/'+f);
}
const logout='<form action="/logout" method="post"><button type="submit">Sign out / Kirjaudu ulos</button></form>';
writeFileSync('dist/index.html',readFileSync('index.html','utf8').replace('</dialog>',logout+'</dialog>'));
// This server-only key is unique per deployment. New deployments invalidate sessions.
writeFileSync('deployment-key.js','export default '+JSON.stringify(randomBytes(32).toString('hex'))+';\n',{mode:0o600});
