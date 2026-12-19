let backdrop,scene=-1;
function seal(x,z,r,col,t=0,weight=1,rim=false){
    function point(i,n,d=r){
        let a=t+turn*i/n;
        return project(x+d*sin(a),z+d*cos(a));
    }
    for(let d of [1,.94,.73]){
        let poly=[];
        for(let j=0;j<=96;j++)poly.push(point(j,96,d*r));
        points(poly,0,col,weight);
    }
    if(!rim)for(let k=0;k<2;k++){
        let poly=[];
        for(let i=0;i<=3;i++)poly.push(point(i*2+k,6,.72*r));
        points(poly,0,col,weight);
    }
    for(let i=0;i<24;i++){
        let p=point(i,24,r*.835);
        star(p[0],p[1],r*p[2]*(i%3?.026:.076),col,4,-t);
    }
}
function scenery(){
    let playing=mode%5,current=playing?chapter+(road?8:0):7-mode*2;
    if(scene!==current){
        scene=current;
        let accent=spectrum[chapter],y=playing?239:562,
            dusk=['#66345b','#884838','#756136','#24554c','#245384','#37316c','#693486'][chapter],
            deep=['#2b1540','#361a2d','#2e2433','#0b2b30','#0c2445','#130f3c','#2e123d'][chapter],
            moonX=mode?640:933,moonY=playing?157:mode?267:345,R=playing?115:mode?192:246;
        fillRect(0,0,1280,800,gradient(0,y,'#080e30',playing?accent:'#ffa9ad',playing?dusk:'#45357c'));
        halo(moonX,moonY,2*R,playing?accent+'99':'#e995ffcc');
        if(mode<5)for(let i=0;i<7;i++){
            pen.globalAlpha=playing?.27:.55;
            oval(moonX,moonY+R*.86,R*(1.92-i*.06),R*(1.92-i*.06),0,spectrum[i],R*.058);
        }
        pen.globalAlpha=1;
        oval(moonX,moonY,R,R,gradient(moonY-R,moonY+R,milk,'#efa5cb','#ffebc0'));
        for(let r of [1.03,1.06,1.16])oval(moonX,moonY,R*r,R*r,0,gold,1);
        for(let i=0;i<64;i++)star(moonX+R*1.105*sin(turn*i/64),moonY+R*1.105*cos(turn*i/64),i%4?2:7,milk);
        for(let j=0;j<3;j++){
            let col=playing?[dusk,deep,navy][j]:['#886399','#4e4382','#242450'][j];
            for(let i=0;i<24;i++){
                let x=i*58-40+16*sin(i*87+j),b=y+30+j*50,
                    h=(46+j*8)*(1.8+sin(i*42+j+chapter))*(.8+abs(x-moonX)/790);
                if(abs(x-moonX)<R*.87)h*=.38;
                fillRect(x-31,b-h*.7,70,540,col);
                if(playing&&chapter===3){
                    for(let q=0;q<4;q++)points([[x-70,b-h+q*32],[x,b-h-145+q*45],[x+70,b-h+q*32]],col);
                    continue;
                }
                for(let d of [-1,1]){
                    let u=x+d*18,v=b-h*(d===1?1:.73);
                    fillRect(u-10,v,20,h,col);
                    if(playing&&chapter%3===1)oval(u,v,13,18,col);
                    else points([[u-15,v],[u,v-h*.45],[u+14,v]],col);
                    stroke(u,v,u,v-h*.55,col,1.5);
                    for(let l=0;l<4;l++)oval(u,v+7+l*14,1.5,4,'#ffce9380');
                }
            }
        }
        fillRect(0,0,1280,800,gradient(0,800,'#140f3800','#130d31','#19123955'));
        if(playing){
            for(let h of [-1.4,-.45,0]){
                points([project(-10.7,-11,h),project(10.7,-11,h),project(10.7,9.8,h),project(-10.7,9.8,h)],h?dark:gradient(145,758,dusk,navy,deep),h?'#ac80a7':gold,h?4:2);
            }
            for(let i=-10;i<=10;i+=2){
                points([project(i,-11),project(i,9.8)],0,'#b9b4ff23',1);
            }
            if(!road){
            seal(0,0,8.9,accent+'3c',PI);
            for(let j=0;j<7;j++){
                let a=j*turn/7;
                seal(7*sin(a),7*cos(a),1.06,accent+'30',a);
            }
            seal(0,0,4.2,'#d6a5ec2c');
            }
            for(let s of [-1,1]){
                for(let j=-11;j<10;j+=4){
                    let x=11.8*s;
                    function pillar(i,r,h){
                        return project(x+r*sin(i*PI/4),j+r*cos(i*PI/4),h);
                    }
                    for(let h of [-2,1.36,1.6,1.85]){
                        let r=h<0?.61:h===1.36?.72:.86;
                        for(let i=-2;i<2;i++){
                            let y=h<0?1.36:h===1.85?3.7:h+.25,d=y>3?0:r;
                            points([pillar(i,r,h),pillar(i+1,r,h),pillar(i+1,d,y),pillar(i,d,y)],
                                h===1.36?gold:[deep,dusk,dark,navy][i+2],h<0?dusk:gold,1);
                        }
                    }
                    let p=pillar(0,0,3.7);
                    halo(p[0],p[1],53,accent+'aa');
                    star(p[0],p[1],13,milk);
                    for(let i of [-1,0,1]){
                        let q=pillar(i,.615,.5);
                        oval(q[0],q[1],q[2]*.068,q[2]*.35,accent,gold,1);
                    }
                }
                points([project(10.25*s,-11),project(10.25*s,9.8)],0,'#efb99699',2);
            }
        }else if(!mode)fillRect(0,0,1280,800,gradient(0,0,'#090b29f7','#14134200','#1d174ebf',790,.62));
        backdrop=document.createElement('canvas');
        backdrop.width=1280;
        backdrop.height=800;
        backdrop.getContext('2d').drawImage(surface,0,0);
    }
    pen.drawImage(backdrop,0,0);
    if(playing)for(let j=-10;j<10;j+=2){
        let z=j+(road?time*.08%2-1:0);
        points([project(-10.7,z),project(10.7,z)],0,'#b9b4ff30',1);
        for(let i=-10;i<=10;i+=2){
            let p=project(i,z);
            star(p[0],p[1],road?5:3,'#efe4ffa0');
        }
    }
    for(let i=0;i<160;i++){
        let x=(i*137.51)%1280,y=(i*67.23+800-time*.08%800)%800;
        if(!playing||y<140||abs(x-640)>420){
            if(playing&&i%4===0&&abs(x-640)>500){
                pen.globalAlpha=.45+.3*sin(i+time*.03);
                let z=(time*.04+i*31)%28-16,h=3+sin(i+time*.025),q=project((i%8?1:-1)*(11.6+sin(i*45)),z,h);
                star(q[0],q[1],.18*q[2],spectrum[chapter],4+chapter%4,time*.02+i);
            }
            pen.globalAlpha=.52+.47*sin(i+time*.04);
            star(x,y,i%7?1.6:5,milk);
        }
    }
    pen.globalAlpha=1;
}
