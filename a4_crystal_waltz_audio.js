let music, musicBus, musicShot=0, muted=false;
function chime(event,tick=0,keyShift=chapter){
    if(event==2) muted=!muted;
    if(event==1 && !music && window.AudioContext){
        music=new AudioContext();
        musicBus=music.createGain();
        musicBus.connect(music.destination);
    }
    if(!music) return;
    if(event==1 || event==2){
        musicBus.gain.value=+!muted;
        if(!muted) music.resume();
        return;
    }
    if(muted || !event && tick%12) return;
    const now=music.currentTime;
    function note(key,volume,life,delay=0){
        if(key=='.') return;
        let start=now+delay, wave=music.createOscillator(), amp=music.createGain(), level=amp.gain;
        if(!event) wave.type='triangle';
        wave.frequency.value=110*2**((parseInt(key,36)+keyShift)/12);
        level.setValueAtTime(0,start);
        level.linearRampToValueAtTime(volume,start+.012);
        level.exponentialRampToValueAtTime(.0001,start+life);
        wave.connect(amp).connect(musicBus);
        wave.start(start);
        wave.stop(start+life);
    }
    if(event===11){
        note('cgjos.lohltljqvno.svx.sltvxoq.njo.svt.olqv.no...'[tick],.1,1);
        if(tick%4===0)note('095709570570'[tick/4],.085,1);
    }else if(event){
        if(event==9){
            if(now<musicShot) return;
            musicShot=now+.18;
        }
        let chord=['','','','jorv','jfc730','mc50','orv','cfjoqrv','fo','j','zsjg'][event];
        for(let i=0;i<chord.length;i++) note(chord[i],event==9?.012:.09,event==9?.07:.65,.055*i);
    }else{
        let i=(tick/12+page*24)%96;
        if(page>2&&i%3===0)note('07c7'[floor(i/24)],.054,.6);
        note('0jfcfj8ofcof3mjfjmahemeh5okhko0jfcfj8ofcof7nejne0jfcfjahemeh8ofcof3mjfjm5okhko0jfcfj7nejne0jfcfj'[i],i%6?.044:.14,i%6?.5:1);
        note('v.trqor.ok.mjmrv.tq.om.jhkot.rqrvo.mk.moron..jnqr.vt.qq.trqmkorvtrm..j.mk.ot.wv.ro.rq.njnqo.....'[i],.085,.82);
    }
}
