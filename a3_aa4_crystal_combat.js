let jewels=[];
function crystal(accent,offset=0){
    let u;
    for(let i=0;i<=6;i++){
        let a=time*.023+offset+i*turn/6,v=[28*sin(a),7*cos(a)-6,cos(a)];
        if(i&&v[0]>u[0])for(let s of [-1,1]){
            let side=[u,v,[0,s*39]];
            points(side,s<0?accent:dark,gold);
            pen.globalAlpha=(u[2]+1)*.22;
            points(side,s<0?milk:accent);
            pen.globalAlpha=1;
        }
        u=v;
    }
}
function arena(){
    let p=project(heroX,heroZ,rise),foot=project(heroX,heroZ),accent=spectrum[chapter];
    if(fields.length){
        let hot=pulse<=20,c=shape?rose:aqua;
        pen.save();
        pen.clip(points([[-10.7,-11],[10.7,-11],[10.7,9.8],[-10.7,9.8]].map(q=>project(...(q)))));
        for(let poly of fields){
            let floorPath=poly.map(q=>project(...(q)));
            points(floorPath,c+(hot?'a8':huge?'52':'3a'),c,hot?5:huge?4:2);
            if(hot){
                let lifted=poly.map(q=>project(q[0],q[1],shape?pulse*.15:.25));
                points(lifted,c+'4a',milk,1);
                for(let i=0;i<poly.length;i++)points([floorPath[i],lifted[i]],0,c,1);
            }else{
                pen.globalAlpha=.4+.4*cos(time*.2);
                points(floorPath,0,milk,4);
                pen.globalAlpha=1;
            }
        }
        back();

    }
    if((jump||dash)&&mode===1){
        pen.globalAlpha=(jump||dash)/(jump?42:12);
        seal(originX,originZ,1.5,sky,-time*.07,2);
        pen.globalAlpha=1;
    }
    for(let x of runes){
        seal(x,3,1,gold,time*.03,3);
        let u=project(x,3);
        star(u[0],u[1],19,gold,5);
    }
    if(ward){
        pen.globalAlpha=min(ward/30,1);
        let color=burst?gold:aqua,poly=[];
        if(burst){
            let angle=atan2(nodes[0][1]-wardZ,nodes[0][0]-wardX);
            for(let i=0;i<16;i++){
                let a=angle+i*PI/8,r=reach*(i%2?.45:1);
                poly.push(project(wardX+r*cos(a),wardZ+r*sin(a)));
            }
        }else{
            for(let i of [0,2,4,1,3])poly.push(project(...(nodes[i])));
        }
        seal(wardX,wardZ,reach,color+'aa',time*.016,2,true);
        points(poly,color+'55',color,3);
        for(let u of poly)star(u[0],u[1],8,milk);
        let a=project(wardX,wardZ);
        halo(a[0],a[1],reach*a[2],color+'55');
        pen.globalAlpha=1;
    }
    if(ghost.length){
        let hint=(horse?[0,2,1,3]:[0,2,4,1,3,0]).map(i=>project(...(ghost[i])));
        if(horse)for(let i of [0,2])points(hint.slice(i,i+2),0,fitScore?gold:rose,2);
        else points(hint,0,fitScore?aqua:rose,2);
    }
    for(let q of trail){
        let a=project(...(q)),c=horse?gold:aqua;
        oval(a[0],a[1],14,12,navy,c,2);
        star(a[0],a[1],11,c,horse?8:5,time*.018);
    }
    if(blast){
        pen.globalAlpha=blast/55;
        seal(heroX,heroZ,(56-blast)*.128,gold,time*.036,3);
        for(let i=0;i<7;i++){
            let r=3*(61-blast)+2*i;
            oval(foot[0],foot[1],r*7,r*5,0,spectrum[i],13);
        }
        pen.globalAlpha=1;
    }
    if(road)for(let b of foes){
        let a=project(b.x_,b.z_,.6);
        pose(a[0],a[1],a[2]/40);
        halo(0,0,46,accent+'bb');
        for(let s of [-1,1]){
            pose(0,0,s*.38,.35+.15*sin(time*.25));
            path('M8 0Q32-51 91-56 69 8 8 0',milk,accent,3);
            back();
        }
        star(0,0,20,accent);
        star(0,0,12,milk);
        back();
    }else if(mode<4){
        let boss=project(bossX,bossZ,1.5);
        seal(bossX,bossZ,2.35,accent+'aa',time*.014);
        if(tick<55)seal(bossX,bossZ,tick*.17,accent+'77',time*.04,2);
        pose(boss[0],boss[1]+4*sin(time*.08),boss[2]/33);
        halo(0,0,95,accent+'bb');
        for(let s of [-1,1]){
            pose(0,0,s,1,.15*sin(time*.065)*s);
            if(!(chapter%2)){
                for(let i=0;i<4;i++){
                    pose(0,0,1-i*.12,1-i*.12,i*.36);
                    if(!(chapter%6)){
                        path('M8 0Q32-51 91-56 69 8 8 0',gradient(-55,0,milk,accent),gold);
                        path('M8 0 80-47Q45-4 8 0',accent);
                    }else if(chapter===4){
                        path('M6 0 41-41 94-56 74-13 46 2Z',sky,gold,2);
                        path('M6 0 94-56 74-13Z',lilac);
                    }
                    back();
                }
            }else{
                pose(0,0,1,1,.2*cos(time*.06)*s);
                path(chapter===3?'M4 0Q99-100 80-18 71 7 35 6 74 51 38 41 15 34 4 0':'M8 0 105-43 81-9 95 0 54 6 57 25Z',gradient(-53,30,accent,dark),gold);
                for(let i=1;i<=4;i++)star(13+i*14,-6*i,5+sin(time*.08+i)*3,milk);
                back();
            }
            back();
        }
        if(chapter===2||chapter>4){
            pose(0,0,1,1,time*.01);
            for(let i=0;i<16;i++){
                pen.rotate(PI/8);
                path('M-5-47 0-64 5-47',accent,gold);
            }
            oval(0,0,48,48,0,gold,4);
            oval(0,0,42,42,0,gold);
            back();
        }
        crystal(accent);
        if(glint)halo(0,-5,42,'#ffffffdc');
        star(0,-8,17,milk);
        star(0,-8,7,accent);
        star(0,-46,17,gold);
        for(let i=0;i<page+3;i++){
            let a=time*.025+i*turn/(page+3);
            star(57*cos(a),54*sin(a),9,accent);
            star(57*cos(a),54*sin(a),5,white);
        }
        back();
    }
    for(let b of shots){
        let a=project(b.x_,b.z_,.63),c=b.kind_===1?sky:gold;
        pose(a[0],a[1],1,1,b.kind_?atan2(cos(b.angle_),-.67*sin(b.angle_)):0);
        path('M-4 0 0 39 4 0',c+'8f');
        if(b.kind_===3){
            pose(0,8,.9,.7);
            horn(dark);
            back();
        }
        else star(0,0,b.kind_===2?13:9,b.kind_===2?gold:white,b.kind_===2?5:4,time*.08);
        back();
    }
    oval(foot[0],foot[1],foot[2]*.69,foot[2]*.24,navy+'bb');
    if(dash||change){
        for(let i=0;i<7;i++){
            let a=project(heroX-dashX*dash*.42,heroZ-dashZ*dash*.42);
            stroke(a[0]-16+i*5,a[1]-20,p[0]-16+i*5,p[1]-20,spectrum[i],5);
            star(p[0]+sin(i*7+time*.1)*change*3,p[1]-40+cos(i*7+time*.1)*change*3,8,spectrum[i]);
        }
    }
    if(grace)halo(p[0],p[1]-27,80,sky+'99');
    pen.globalAlpha=grace?.8+.2*cos(time*.24):1;
    familiar(p[0],p[1]-3+sin(time*.11)*2,p[2]*(horse?.011:.009),horse,face);
    pen.globalAlpha=1;
    for(let b of bolts){
        let a=project(b.x_,b.z_,.08+(b.height_||0)), r=a[2]*b.r_*2.1, i=b.hue_;
        if(b.height_>.01){
            let q=project(b.x_,b.z_);
            oval(q[0],q[1],q[2]*.54,q[2]*.37,'#ff628359',rose,2);
            stroke(q[0],q[1],a[0],a[1],rose+'55',1);
        }
        if(b.r_>.5){
            pose(a[0],a[1],r/64);
            halo(0,0,64,accent);
            oval(0,0,32,32,navy,gold,2);
            pose(0,0,1,1,i+time*.023*(i%2?1:-1));
            let n=i%3+2;
            if(n===4)oval(0,0,48,13,0,gold,2);
            else for(let j=0;j<n;j++){
                pen.rotate(turn/n);
                path('M-30 9Q-26-33 15-44L-7-28Z',dark,gold,2);
            }
            back();
            crystal(accent,i);
            star(0,-6,9,milk);
            back();
            continue;
        }
        if(!jewels[i]){
            let sprite=document.createElement('canvas'),c=sprite.getContext('2d'),g=c.createRadialGradient(26,26,0,26,26,26);
            sprite.width=sprite.height=52;
            g.addColorStop(0,white);
            g.addColorStop(.18,milk);
            g.addColorStop(.38,spectrum[i]);
            g.addColorStop(.49,dark);
            g.addColorStop(.52,spectrum[i]+'88');
            g.addColorStop(1,spectrum[i]+'00');
            c.fillStyle=g;
            c.fillRect(0,0,52,52);
            jewels[i]=sprite;
        }
        if(b.style_===1){
            pose(a[0],a[1],1,1,atan2(-b.vx_,b.vz_*.72));
            pen.drawImage(jewels[i],-r*.87,-r*1.65,r*1.74,r*3.3);
            back();
        }else{
            pen.drawImage(jewels[i],a[0]-r,a[1]-r,r*2,r*2);
            if(b.style_===2)star(a[0],a[1],r*.77,white,5,time*.04);
        }
    }
    oval(p[0],p[1],6,6,white,dark,2);
    if(cool){
        pen.beginPath();
        pen.arc(p[0],p[1],11,-PI/2,turn*(1-cool/cooldownTicks)-PI/2);
        pen.strokeStyle=gold;
        pen.lineWidth=2;
        pen.stroke();
    }
    oval(p[0],p[1],3,3,cool?lilac:rose);
    if(grazeTime){
        for(let i=0;i<8;i++){
            let a=i*PI/4;
            star(p[0]+sin(a)*(40-grazeTime*2),p[1]+cos(a)*(40-grazeTime*2),grazeTime*.5,gold);
        }
    }
    if(flash)fillRect(0,0,1280,800,'#ff516535');
}
