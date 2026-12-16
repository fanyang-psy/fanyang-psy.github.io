
/*
 * 绕远十分钟  ·  Ten Extra Minutes  ·  遠回りの十分間
 * Original music for 我谈恋爱啦！ — D major, 4/4, 80 bpm.
 * 4 bars prelude + 8 theme + 8 variation + 8 middle + 8 return + 4 turnaround.
 * Score, tuning, instrument spectra and room reflections are all local.
 */
const Music=(()=>{
  "use strict";
  const beat=60/80, bar=4*beat, period=40*bar;
  // Bass, four nylon strings (open voicings), two sustained inner voices.
  const chords={
    D9: [38,45,54,61,64,54,57],    D6: [38,45,54,59,64,54,59],
    AC: [37,45,52,57,64,52,57],    Bm: [35,47,54,57,62,54,62],
    FA: [33,45,52,54,61,54,61],    GM: [31,43,50,59,66,55,59],
    DF: [30,45,50,57,62,54,57],    Em: [40,47,55,62,66,55,62],
    AS: [33,45,52,59,62,52,59],    A7: [33,43,52,57,61,55,61],
    F7: [30,46,52,58,61,52,58],    GD: [38,47,55,59,62,55,59],
    Gm: [31,43,50,58,64,50,58],    FM: [42,49,52,57,61,52,57],
    BM: [35,47,51,57,66,51,57],    GA: [33,43,50,59,62,55,59],
    C9: [36,43,52,59,62,52,59],    A6: [33,45,52,54,61,54,61]
  };
  // An eighth-note per cell. A dash sustains the previous pitch, a dot is a rest.
  const lines=[
    ["D9",". . . . . A4 D5 E5"], ["AC","C#5 - - - . B4 A4 -"],
    ["GM","B4 - D5 - A4 - F#4 -"], ["GA","G4 - - - . . A4 C#5"],
    ["D9","F#5 - - E5 D5 - A4 -"], ["AC",". C#5 B4 A4 E5 - - -"],
    ["Bm","D5 - F#5 - . E5 C#5 B4"], ["FA","A4 - - - - . F#4 A4"],
    ["GM","B4 - - A4 D5 - F#5 -"], ["DF","E5 - D5 - A4 - - F#4"],
    ["Em","G4 - B4 D5 F#5 - E5 -"], ["A7","C#5 - - - . A4 D5 E5"],
    ["D6","F#5 - - A5 E5 - D5 -"], ["AC","C#5 - B4 A4 E5 - A4 -"],
    ["Bm","B4 - D5 - F#5 A5 F#5 E5"], ["FA","C#5 - - - . A4 F#4 -"],
    ["GM","G4 B4 - D5 - - E5 F#5"], ["DF","A5 - - F#5 E5 - D5 -"],
    ["Em","B4 - D5 - . E5 F#5 G5"], ["AS","E5 - - - D5 - C#5 -"],
    ["Bm",". F#4 B4 C#5 D5 - A4 -"], ["F7","A#4 - - - C#5 - E5 -"],
    ["GM","D5 - B4 - G4 - A4 B4"], ["D9","A4 - - - . . D5 E5"],
    ["FM","F#5 - C#5 - E5 - A4 -"], ["BM","B4 - D#5 - F#5 - - -"],
    ["Em","G5 - F#5 E5 D5 - B4 -"], ["GA","A4 - - - . A4 D5 E5"],
    ["D9","F#5 - - E5 D5 - A4 -"], ["AC",". C#5 B4 A4 E5 - - -"],
    ["Bm","D5 - F#5 - A5 - - F#5"], ["FA","E5 - C#5 - - . A4 -"],
    ["GM","B4 - - A4 D5 - F#5 -"], ["Gm","E5 - D5 - Bb4 - G4 -"],
    ["D6","A4 - F#4 A4 B4 - D5 -"], ["A6","C#5 - - B4 A4 - E5 -"],
    ["D6","D5 - - - - - . ."], ["GD",". B4 A4 - F#4 - G4 -"],
    ["D9","E4 - F#4 A4 D5 - - -"], ["AS","B4 - A4 - - . . ."]
  ];
  const pitch=x=>12*(1+Number(x.at(-1)))+({C:0,D:2,E:4,F:5,G:7,A:9,B:11})[x[0]]+(x[1]==="#"?1:x[1]==="b"?-1:0);
  const score=[];
  const add=(time,voice,key,volume,gate)=>score.push({time,voice,key,volume,gate});
  const picking=[".12.3.24",".1.32.4.",".13.2.43","..1.32.4"];
  const accents=[.84,1,.94,.96,.9,1.03,.99,.87,1.05,.97,.90,.78];
  for(let i=0;i<lines.length;i++){
    const [name,line]=lines[i],ch=chords[name],notes=line.split(" ");
    const mid=i>=20&&i<28,light=i<4||i>=36,returning=i>=28&&i<36;
    const level=light?.76:mid?.91:returning?1.06:.95;
    const start=i*bar, e=beat/2;
    const pattern=light?".1.23...":picking[(i+Math.floor(i/8))%4];
    add(start,"low",ch[0],.100*level,beat*(light?3.3:2.65));
    if(!light&&i%4!==3)add(start+2.52*beat,"low",ch[1],.033*level,.78);
    for(let j=0;j<8;j++){
      const t=start+j*e+(j%2?.018:0),v=accents[(3*i+j)%accents.length];
      if(pattern[j]!==".")add(t,"pluck",ch[+pattern[j]],.055*level*v,1.27);
      if(notes[j]==="."||notes[j]==="-")continue;
      let k=j+1;while(notes[k]==="-")k++;
      const key=pitch(notes[j]);
      const gate=(k-j)*e*.9+.11;
      add(t+.012,"piano",key,(.093+.013*(j%4===0))*v*level,gate);
      if(returning&&j===0&&i%2===0)add(t+.032,"piano",key-12,.027,gate+.4);
    }
    if(i>=12&&i<36){
      add(start+.043,"air",ch[5],mid?.018:.012,bar-.18);
      add(start+.075,"air",ch[6],mid?.015:.010,bar-.13);
    }
    if(i%4===3&&i<36){
      add(start+.011,"pluck",ch[2],.036,1.8);
      add(start+.032,"pluck",ch[3],.029,1.6);
    }
  }
  // A high, quiet answer to the piano in the spaces between phrases.
  for(const [i,offset,melody] of [[0,0,[81,78]],[3,1,[74,71]],[7,2,[76,73]],[11,1.5,[81,76]],
    [15,1,[81,78,76]],[21,1,[78,73]],[23,1,[78,76,74]],[27,1,[74,76]],[31,2,[81,76]],
    [36,1.5,[81,78,76]],[39,1.5,[76,74]]]){
    melody.forEach((key,j)=>add(i*bar+beat*(offset+j*.5)+.027,"bell",key,.022-j*.003,1.18));
  }
  score.sort((a,b)=>a.time-b.time);

  // Ratio, relative amplitude and decay time of each partial.
  const spectra={
    piano:[.005,3.9,[[1,.72,1.03],[1.0014,.29,.86],[2.0007,.39,.62],[3.002,.16,.37],[4.006,.074,.24],[5.014,.041,.14],[6.024,.026,.083],[7.04,.016,.043]]],
    pluck:[.003,2.8,[[1,.94,.56],[2,.54,.38],[3,.17,.21],[4,.10,.17],[5,.055,.094],[6,.042,.082],[7,.015,.051]]],
    low:[.024,4.2,[[1,.97,.95],[2,.41,.62],[3,.14,.42],[4,.035,.22]]],
    air:[.31,6,[[1,.56,4.6],[.997,.25,4.9],[1.003,.23,4.4],[2,.26,3.5],[3.001,.095,3.7],[4,.048,2.2]]],
    bell:[.011,3.3,[[1,.9,.77],[2.002,.22,.32],[3.994,.071,.15],[5.41,.042,.095]]],
    touch:[.002,.31,[[1,.92,.048],[2,.25,.025],[3.51,.13,.017]]]
  };
  function createBand(ctx){
    const cache=new Map(),rate=24000;
    const bus=ctx.createGain(),master=ctx.createGain();
    bus.connect(master);master.connect(ctx.destination);
    // A short stereo room with decorrelated early reflections and a soft tail.
    if(ctx.createConvolver){
      const hz=ctx.sampleRate,ratio=hz/rate;
      const room=ctx.createConvolver(),wet=ctx.createGain(),impulse=ctx.createBuffer(2,Math.round(hz*1.6),hz);
      let seed=874;
      for(let ch=0;ch<2;ch++){
        const x=impulse.getChannelData(ch);
        for(let i=0;i<x.length;i++){
          const t=i/hz;
          seed=seed*16807%2147483647;
          x[i]=t<.021?0:(seed/1073741824-1)*Math.exp(-4.1*t)*.016/Math.sqrt(ratio);
        }
        x[Math.round((750+ch*291)*ratio)]+=.73;
        x[Math.round((1603-ch*179)*ratio)]+=.43;
        x[Math.round((2339+ch*310)*ratio)]+=.23;
      }
      room.normalize=false;room.buffer=impulse;wet.gain.value=.17;
      bus.connect(room);room.connect(wet);wet.connect(master);
    }
    function sample(voice,key){
      const root=voice==="touch"?69:Math.round(key/4)*4;
      const id=voice+root;
      if(cache.has(id))return cache.get(id);
      const [attack,length,partials]=spectra[voice],buf=ctx.createBuffer(1,Math.ceil(rate*length),rate);
      const a=buf.getChannelData(0),w=2*Math.PI*440*2**((root-69)/12)/rate;
      // Recursive sine oscillator with exponential damping.
      for(const [r,g,d] of partials){
        const phase=w*r,decay=Math.exp(-1/(rate*d));
        const k=2*Math.cos(phase)*decay,h=decay*decay;
        let y=0,prev=-Math.sin(phase)*g/decay;
        for(let i=0;i<a.length;i++){a[i]+=y;const z=k*y-h*prev;prev=y;y=z}
      }
      const step=Math.exp(-1/(rate*attack));let fade=1;
      for(let i=0;i<a.length;i++){a[i]*=(1-fade)*Math.min(1,(a.length-i)/1536);fade*=step}
      const data={buf,root};cache.set(id,data);return data
    }
    function perform(note,at,fx=false){
      const {voice,key,volume,gate}=note;
      const {buf,root}=sample(voice,key),src=ctx.createBufferSource(),amp=ctx.createGain();
      src.buffer=buf;src.playbackRate.value=2**((key-root)/12);
      amp.gain.value=volume;
      const release=voice==="air"?.64:voice==="piano"?.32:.18;
      amp.gain.setValueAtTime(volume,at+gate);
      amp.gain.linearRampToValueAtTime(0,at+gate+release);
      src.connect(amp);
      const target=fx?master:bus;
      if(ctx.createStereoPanner){
        const p=ctx.createStereoPanner();
        p.pan.value=({piano:.055+(key-69)*.008,air:-.14,pluck:-.31,bell:.36})[voice]||0;
        amp.connect(p);p.connect(target);
      }else amp.connect(target);
      src.start(at);src.stop(at+gate+release+.01)
    }
    return {master,bus,perform}
  }

  let ctx,band,next=0,epoch=0,loop=0,enabled=false,interval,nap,level=.82,mode="day";
  function schedule(){
    let now=ctx.currentTime;
    while(epoch+loop*period+score[next].time<now+.42){
      const note=score[next],t=epoch+loop*period+note.time;
      if(t>now-.02)band.perform(note,Math.max(now,t));
      if(++next===score.length){next=0;loop++}
    }
  }
  function sync(){
    clearInterval(interval);clearTimeout(nap);
    if(!ctx)return;
    const playing=enabled&&!document.hidden;
    band.master.gain.setTargetAtTime(playing?.78:0,ctx.currentTime,playing?.045:.012);
    if(!playing){nap=setTimeout(()=>ctx.suspend().catch(()=>{}),95);return}
    ctx.resume().catch(()=>{if(enabled){set(false);document.dispatchEvent(new Event("musicblocked"))}});
    schedule();interval=setInterval(schedule,100)
  }
  function set(on){
    if(on&&!ctx){
      try{
        ctx=new (window.AudioContext||window.webkitAudioContext)();
        band=createBand(ctx);
        band.master.gain.value=0;band.bus.gain.value=level;
        epoch=ctx.currentTime+.065;
      }catch(err){
        ctx?.close().catch(()=>{});ctx=null;return false
      }
    }
    enabled=!!on;sync();return enabled
  }
  function scene(name){
    if(mode===name)return;
    mode=name;level=({listen:0,evening:.48,quick:.35,ending:.94,day:.82})[name]??.82;
    if(ctx)band.bus.gain.setTargetAtTime(level,ctx.currentTime,name==="listen"?.025:.19)
  }
  function play(kind){
    if(!enabled||document.hidden||mode==="listen")return;
    if(kind==="tap")band.perform({voice:"touch",key:62,volume:.021,gate:.09},ctx.currentTime+.003,true)
  }
  document.addEventListener("visibilitychange",sync);
  return {set,play,scene}
})();

