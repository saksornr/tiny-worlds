import {readFileSync} from 'node:fs';
import {defineConfig} from 'vite';
import {viteSingleFile} from 'vite-plugin-singlefile';

const bundledLibraries=['three','@fontsource/dm-sans','@fontsource/fraunces','@fontsource/ibm-plex-mono'];
const notices=bundledLibraries.map(name=>{
  const license=new URL('./node_modules/'+name+'/LICENSE',import.meta.url);
  return name+'\n'+readFileSync(license,'utf8');
}).join('\n\n');

export default defineConfig({
  base:'./',
  plugins:[
    viteSingleFile(),
    {
      name:'portable-license-notices',
      transformIndexHtml(){return [{tag:'script',attrs:{type:'text/plain',id:'third-party-notices'},children:notices,injectTo:'body'}];}
    }
  ],
  build:{target:'es2022'}
});
