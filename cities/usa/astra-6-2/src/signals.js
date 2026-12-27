// The two mechanical signals are synthesized locally, on a visitor's button press.
let audioContext;
export async function playSignal(kind){
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;
  audioContext ||= new Audio();
  if(audioContext.state==='suspended')await audioContext.resume();
  const ctx=audioContext,start=ctx.currentTime+.015,isBell=kind==='trolley';
  const partials=isBell?[[735,.105],[1749,.037],[2931,.024],[3910,.008]]:[[378,.075],[593,.031],[758,.021],[1291,.013]];
  for(const [hz,volume] of partials){
    const oscillator=ctx.createOscillator(),amp=ctx.createGain();oscillator.type='sine';
    const attack=isBell?.008:.18,end=start+(isBell?1.32:1.06);
    oscillator.frequency.setValueAtTime(hz*(isBell?1:.86),start);
    oscillator.frequency.exponentialRampToValueAtTime(hz,start+attack);
    if(!isBell)oscillator.frequency.exponentialRampToValueAtTime(hz*.96,end);
    amp.gain.setValueAtTime(.0001,start);amp.gain.exponentialRampToValueAtTime(volume,start+attack);
    if(!isBell)amp.gain.setValueAtTime(volume*.80,start+.68);
    amp.gain.exponentialRampToValueAtTime(.0001,end);oscillator.connect(amp).connect(ctx.destination);
    oscillator.start(start);oscillator.stop(end+.025);
    oscillator.onended=()=>{oscillator.disconnect();amp.disconnect();};
  }
  if(!isBell){
    const frames=Math.round(ctx.sampleRate*1.20),buf=ctx.createBuffer(1,frames,ctx.sampleRate),samples=buf.getChannelData(0);
    for(let i=0;i<frames;i++)samples[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/frames)*Math.min(1,i/(frames*.12));
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain();source.buffer=buf;
    filter.type='bandpass';filter.frequency.value=1570;filter.Q.value=.72;amp.gain.value=.058;
    source.connect(filter).connect(amp).connect(ctx.destination);source.start(start);
    source.onended=()=>{source.disconnect();filter.disconnect();amp.disconnect();};
  }
}
