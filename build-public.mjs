import {existsSync,mkdirSync,copyFileSync,rmSync} from 'node:fs';
import {resolve,join} from 'node:path';

const input=existsSync('dist/index.html')?resolve('dist'):process.cwd();
const output=resolve(process.env.PUBLIC_OUTPUT||'.vercel-public');
if(output===input||output===process.cwd())throw new Error('Output must be separate from source');

rmSync(output,{recursive:true,force:true});
mkdirSync(output,{recursive:true});

function copy(file){
  const to=join(output,file);
  mkdirSync(resolve(to,'..'),{recursive:true});
  copyFileSync(join(input,file),to);
}

for(const file of [
  'index.html','work.html','background.html','off-hours.html',
  'base.css','favicon.svg',
  'assets/project-income.webp','assets/project-monte.webp',
  'assets/certificates/business-writing-ai.pdf'
]) copy(file);

console.log('Public portfolio prepared in '+output);