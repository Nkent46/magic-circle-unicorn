const surface=document.getElementById('game'), pen=surface.getContext('2d'),
    sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,hypot=Math.hypot,sqrt=Math.sqrt,atan2=Math.atan2,floor=Math.floor,PI=Math.PI,
    turn=2*PI,
    spectrum=['#ff507c','#ff9050','#ffda65','#5cffa2','#53eaff','#8681ff','#e281ff'],
    gardens=['Rose Garden','Amber Tower','Sun Chapel','Jade Forest','Azure Lake','Observatory','Moon Palace'],
    verses=['Bloom','Crossfire','Heart','Frost','Harp','Gale','Crown','Comet','Vortex','Snowfall','Thorn','Halo','Eclipse','Wings','Clover','Ripple','Lyre','Lanterns','Ribbon','Lily','Tiara','Cascade','Waltz','Mirror','Nova','Prism'],
    total=7;
let runes=[],locked=false,sweep=0,bar=0,road=true,route=0,foes=[],rank=0,mode=0,stage=0,chapter=0,page=0,tick=0,time=0,score=0,checkpoint=0,
    life=5,bombs=3,bossX=0,bossZ=-8,bossLife=0,fullLife=0,
    heroX=0,heroZ=6,rise=0,horse=false,face=1,
    grace=0,jump=0,cool=0,cooldownTicks=0,blast=0,flash=0,change=0,glint=0,
    graze=0,grazeTime=0,originX=0,originZ=0,fields=[],shape=0,huge=false,pulse=0,burst=false,grade=0,ghost=[],fitScore=0,reload=0,nodes=[],reject=0,dash=0,dashX=0,dashZ=-1,shots=[],bolts=[],trail=[],ward=0,wardX=0,wardZ=0,reach=0,
    key={},press={},previous=0,lag=0;
function frenzy(){
    return (stage&&bar===stage+1||page===21)&&tick<=215;
}
function ricochet(){
    return stage&&bar===1&&tick<480;
}
function phase(n){
    road=n<0;
    bar=max(0,n);
    page=[0,2,5,9,12,15,18][stage]+bar;
    fullLife=bossLife=floor((525+(stage*2+bar)*24+30*max(0,4-stage))*(1+.18*rank));
    tick=pulse=glint=0;
    locked=frenzy();
    runes=[];
    if(locked){
        let w=18/(1+floor(stage/3));
        for(let x=w/2-9;x<9;x+=w)runes.push(x+(Math.random()-.5)*(w-4));
    }
    fields=[];
    bolts=[];
    foes=[];
    grace=max(grace,60);
    if(!bar)checkpoint=score;
}
function begin(next,duel=false){
    chapter=stage=next;
    route=(stage+6)*120;
    mode=1;
    bossZ=-8;
    bossX=sweep=heroX=jump=cool=blast=flash=change=ward=rise=graze=grazeTime=reject=grade=reload=dash=dashX=0;
    heroZ=6;
    horse=false;
    face=1;
    grace=90;
    dashZ=-1;
    nodes=[];
    ghost=[];
    shots=[];
    trail=[];
    press={};
    phase(duel?0:-1);
}
function recover(){
    life=min(5,life+1);
    bombs=min(3,bombs+1);
}
function step(){
    if(mode<2||mode>3)time++;
    if(mode===5&&time<=720&&time%15===0)chime(11,time/15-1);
    if(mode===1){
        tick++;
        combat();
        chime(0,tick);
        if(!life)mode=3;
        else if(road?tick===route:bossLife<=0&&bar<=stage){
            recover();
            phase(road?0:bar+1);
            chime(bar?6:7);
        }else if(!road&&bossLife<=0){
            score+=1000*(life+5+2*rank);
            mode=stage+1===total?5:4;
            if(mode===5)time=0;
            chime(7);
            tick=0;
            fields=[];
            shots=[];
            bolts=[];
            trail=[];
            ward=flash=blast=0;
            ghost=[];
        }
    }else if(mode===4&&++tick>=112){
        recover();
        begin(stage+1);
    }
    press={};
}
function frame(now){
    lag=min(5,lag+(now-previous)*.06);
    previous=now;
    for(;lag>=1;lag--)step();
    draw();
    requestAnimationFrame(frame);
}
