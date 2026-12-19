function text(str,x,y,size,col=milk,align='center',font='Georgia'){
    pen.textAlign=align;
    pen.font=size+'px '+font;
    pen.fillStyle=col;
    pen.fillText(str,x,y);
}
function ornament(x,y,length){
    for(let s of [-1,1]){
        stroke(x+17*s,y,x+s*length,y,gold,1);
        star(x+length*s,y,5,gold);
    }
    star(x,y,12,gold);
}
function overlay(){
    let accent=spectrum[chapter],difficulty=['Easy','Normal','Hard'][rank+1];
    if(mode%5===0){
        if(mode){
            for(let i=0;i<7;i++){
                let a=i*turn/7+time*.02,d=abs(240-time)*3,x=640+d*cos(a),y=270+d*sin(a),c=spectrum[i];
                if(d<880){
                    halo(x,y,70,c);
                    for(let j=0;j<12;j++){
                        let b=a-j*.015;
                        star(640+d*cos(b),270+d*sin(b),17-j,c);
                    }
                    star(x,y,39,c,5,a);
                    star(x,y,21,white);
                }
                if(time>240){
                    let r=min(1,(time-240)/90);
                    oval(640,480+160*r,(746-i*14)*r,(598-i*14)*r,0,c+'99',14);
                }
            }
            let size=min(.8,.24+time/270);
            pose(640-933*size,480-685*size,size);
        }
        pose(930,685,1,.27);
        for(let r of [235,245,282,288])oval(0,0,r,r,0,gold,3);
        star(0,0,240,'#454086b0',7,time*.005,.48);
        for(let i=0;i<28;i++)star(264*sin(i*turn/28),264*cos(i*turn/28),i%4?6:19,gold);
        back();
        let phase=(time+(mode?120:60))%600,pony=phase>=360,fade=max(0,1-min(phase,abs(phase-360),600-phase)/27);
        pen.globalAlpha=1-fade;
        familiar(pony?949:931,677+6*sin(time*.055),pony?2.35:2.44,pony);
        pen.globalAlpha=1;
        if(fade){
            pen.globalAlpha=fade;
            halo(933,440,302,'#ffffffe8');
            for(let i=0;i<42;i++){
                let a=turn*i/42+time*.042,d=(310-202*fade)*(1+.24*sin(i*6));
                star(933+d*cos(a),440+d*sin(a),10+10*fade,spectrum[i%7]);
            }
            pen.globalAlpha=1;
        }
        for(let i=0;i<25;i++){
            let a=i*turn/25+time*.002;
            star(933+260*cos(a),389+270*sin(a),i%5?4:13,milk);
        }
        if(mode)back();
        for(let s of [19,25]){
            pen.strokeStyle='#fcd38b91';
            pen.lineWidth=1;
            pen.strokeRect(s,s,1280-2*s,800-2*s);
        }
        for(let x of [23,1257])for(let y of [23,777])star(x,y,17,gold);
        if(mode){
            pen.globalAlpha=min(1,max(0,(240-time)/60));
            text('The rainbow bridge had broken.',640,609,41,gold);
            text('Luna gathered one color from each garden.',640,665,32);
            pen.globalAlpha=min(1,max(0,(time-360)/60));
            text('The rainbow returns',640,616,66,gradient(550,620,white,gold));
            ornament(640,640,292);
            text('All seven gardens are connected again.',640,681,28,milk);
            pen.globalAlpha=min(1,max(0,(time-480)/60));
            text(score+'   ◆   ENTER   Play again   ◆   ESC   Title',640,746,23,sky);
            pen.globalAlpha=max(0,1-time/60);
            fillRect(0,0,1280,800,milk);
            pen.globalAlpha=1;
            return;
        }
        let x=359;
        ornament(x,92,140);
        text('Magic Circle',x,173,84,gradient(98,197,milk,gold));
        text('Unicorn',x,283,117,gradient(195,298,white,gold));
        for(let s of [-1,1])star(x+250*s,247,13,gold);
        text('Lunaria — The Rainbow Grimoire',x,339,29,sky);
        text('Gather seven colors to restore the rainbow bridge.',x,387,22,gold);
        let y=454;
        halo(x,y,159,'#cd7cff55');
        points([[x-163,y],[x-134,y-32],[x+134,y-32],[x+163,y],[x+134,y+32],[x-134,y+32]],gradient(422,486,'#875ac0','#3e296e'),gold,2);
        for(let s of [-1,1])star(x+130*s,y,9+sin(time*.08)*3,milk);
        text('ENTER   Play',x,y+9,27);
        text('←     '+(stage+1)+' / '+total+'      '+gardens[stage]+'      '+(stage+2)+' bars     →',x,530,19,gold);

        let keys=['WASD','Z','SHIFT','SPACE','C','X'],
            acts=['Move','Fire','Form','Jump / Dash','Mark','Bomb'];
        for(let i=0;i<6;i++){
            let x=i%2?422:161,b=588+floor(i/2)*43;
            pen.fillStyle='#332b61ba';
            pen.strokeStyle='#c9b3cc';
            pen.lineWidth=1;
            pen.beginPath();
            pen.roundRect(x-39,b-22,78,31,6);
            pen.fill();
            pen.stroke();
            text(keys[i],x,b,16,gold,'center','Verdana');
            text(acts[i],x+53,b+1,21,milk,'left');
        }
        text('Q   '+difficulty+'      P   Pause      M   Sound '+(muted?'Off':'On'),x,733,17,gold);
    }else{
        fillRect(0,0,1280,89,gradient(0,89,'#070923ee','#07092300'));
        text(road?'Road    ✦    '+gardens[stage]:((stage===6?'Final ':'')+'Boss  ')+(bar+1)+' / '+(stage+2)+'    ✦    '+verses[page],640,36,26,milk);
        fillRect(417,51,446,8,dark);
        fillRect(417,51,446*(road?tick/route:max(0,bossLife/fullLife)),8,locked?gold:accent);
        if(!road)for(let i=0;i<stage+2;i++)star(397-i*18,55,9,i<bar?dark:gold);
        text(locked?'SHIELD  0 DMG   ★'+runes.length:'Graze   '+graze,1084,68,17,locked||grazeTime?gold:milk,'right');
        text('STAGE  '+(stage+1)+' / '+total,36,38,22,gold,'left');
        text((''+score).padStart(9,'0'),1240,38,25,milk,'right');
        text(difficulty,209,38,17,milk,'left');
        for(let i=0;i<5;i++)text('♥',43+i*27,73,24,i<life?rose:'#564669');
        for(let i=0;i<3;i++)star(1219-i*34,66,13,i<bombs?sky:'#564669');
        fillRect(0,754,1280,46,'#0e0e2fef');
        let tip=ghost.length&&fitScore?locked&&!onTarget?'Miss ★   /   V Undo':(locked?'C   Break ★   ':'C   Cast   ')+fitScore+'%':reject||ghost.length?'Wider / V Undo':ward?(burst?'Eightfold':'Star   '+grade+'%')+'   '+floor((ward+5)/6)/10+' s':'C   '+(horse?'Cross   ':'Star   ')+trail.length+'/'+(horse?4:5)+'    V Undo';
        text(horse?'UNICORN   /   Straight':'MAGE   /   Homing',128,783,18,horse?sky:gold);
        text('Z   Fire      X   Bomb      SHIFT   Form',425,783,17);
        text(tip,750,783,18,reject||ghost.length&&(!fitScore||locked&&!onTarget)?rose:ward?aqua:gold);
        text('SPACE   '+(cool?floor((cool+5)/6)/10+' s':horse?'Dash':'Jump')+'      P   Pause      M   '+(muted?'Off':'On'),1090,783,17);
        if(mode===1&&road&&tick<210&&!stage&&!ward){
            pen.globalAlpha=min(1,(210-tick)/30);
            fillRect(424,71,432,43,'#090928dd');
            text(horse?'Cross     C  ↗  C  ↖  C  ↙  C':'Star     C  ↑  C  ↗  C  ↘  C  ↓  C',640,100,23);
            pen.globalAlpha=1;
        }
        let rest=tick%480<120,action=frenzy()?'FRENZY':ricochet()&&(tick<240||bolts.length)?'BOUNCE':'';
        if(mode===1&&!road&&!fields.length&&(locked||action||rest)){
            fillRect(502,70,276,34,navy);
            text(action+(locked?'   Cover all ★':rest?'   REST':ricochet()?(horse?'   Dash / X':'   SHIFT / X'):''),640,94,20,locked?gold:rest?aqua:rose);
            if(rest)fillRect(502,103,276*(1-tick%480/120),3,aqua);
        }
        if(fields.length){
            let hot=pulse<=20,c=shape?'#ff90b4':sky;
            fillRect(502,70,276,34,navy);
            text((huge?'GIANT ':'')+['LINE','CIRCLE','TILES','TRIANGLE','STAR','CROSS'][shape]+'   ◆   '+(hot?'NOW':!shape?horse?'SHIFT → JUMP':'JUMP':huge&&!horse?'SHIFT':'MOVE'),640,93,18,c);
            if(!hot)fillRect(502,103,276*(1-(pulse-20)/(huge?69:96)),3,c);
        }
        if(mode>1){
            fillRect(0,0,1280,800,'#090920cf');
            ornament(640,296,218);
            text(['','','Paused','Seal broken','Garden cleared'][mode],640,387,65,gold);
            text(mode===4?'Color restored   ◆   '+score:mode===3?'ENTER   Retry '+(road?'road':'boss'):'P   Resume',640,466,28);
            ornament(640,516,218);
            if(mode===4){
                for(let i=0;i<66;i++){
                    let a=i*turn/66,d=tick*5;
                    star(640+1.55*d*sin(a),400+d*cos(a),i%3?4:11,spectrum[i%7],4,a);
                }
                for(let i=0;i<7;i++){
                    let x=640+51*(i-3),y=197;
                    oval(x,y,17,17,navy,gold,1);
                    if(i<=chapter){
                        halo(x,y,32,spectrum[i]+'99');
                        star(x,y,13,spectrum[i],5,time*.02);
                        star(x,y,5,milk);
                    }
                }
                text('Next    ◆    '+gardens[stage+1],640,580,23,sky);
            }
            if(mode!==4)text('ESC   Title',640,583,20,sky);
            if(mode===2)text('Break SHIELD   /   Cover all ★   /   V Undo',640,652,21);
        }
    }
}
