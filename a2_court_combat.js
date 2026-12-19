function combat(){
    let dx=!!(key.ArrowRight||key.KeyD)-!!(key.ArrowLeft||key.KeyA),
        dz=!!(key.ArrowDown||key.KeyS)-!!(key.ArrowUp||key.KeyW);
    if(dx)face=dx;
    if(grazeTime)grazeTime--;
    if(grace)grace--;
    if(flash)flash--;
    if(blast)blast--;
    if(change)change--;
    if(glint)glint--;
    if(cool)cool--;
    if(jump)jump--;
    if(dash)dash--;
    else if(dx||dz){
        dashX=dx;
        dashZ=dz;
    }
    if(press.Space&&!cool){
        originX=heroX;
        originZ=heroZ;
        if(horse){
            dash=12;
            grace=max(grace,14);
        }else jump=42;
        cool=cooldownTicks=horse?80:52;
        chime(8);
    }
    rise=jump*(42-jump)/190;
    if(dash){
        dx=dashX;
        dz=dashZ;
    }
    let speed=(dash?.49:horse?.192:.092)/max(1,hypot(dx,dz));
    heroX=max(-10,min(10,heroX+dx*speed));
    heroZ=max(-4,min(9,heroZ+dz*speed));
    if(!road){
        sweep++;
        bossX=(3+chapter*.36)*sin(sweep*.013+chapter*2)*sin(sweep*.006);
        bossZ=-8+.65*sin(sweep*.017);
    }
    magic();
    barrage();
    shots=shots.filter(b=>{

        if(b.kind_===3&&b.age_++<14){
            b.x_+=.28*cos(b.angle_);
            b.z_+=.28*sin(b.angle_);
            return true;
        }
        let target,dx=bossX-b.x_,dz=bossZ-b.z_,d=road?100:hypot(dx,dz);
        if(road)for(let e of foes){
            let u=e.x_-b.x_,v=e.z_-b.z_,r=hypot(u,v);
            if(e.hp_>0&&r<d){
                d=r;
                dx=u;
                dz=v;
                target=e;
            }
        }
        if(d<(road?.85:1.15)){
            if(road){
                target.hp_-=b.power_;
                if(target.hp_<=0){
                    score+=300;
                    chime(8);
                }
            }else if(locked)return false;
            else bossLife-=b.power_;
            glint=4;
            score+=20;
            return false;
        }
        if(b.kind_&&(!road||target)){
            b.angle_=atan2(dz,dx);
            b.x_+=dx*.52/d;
            b.z_+=dz*.52/d;
        }else{
            b.angle_=-PI/2;
            b.z_-=.58;
        }
        return b.z_>-12;
    });
    function harm(){
        life--;
        grace=112;
        flash=16;
        chime(5);
    }
    if(road)foes=foes.filter(b=>b.hp_>0);
    else if(territory()&&!grace&&bossLife>0)harm();
    bolts=bolts.filter(b=>{
        b.x_+=b.vx_;
        b.z_+=b.vz_;
        let orb=b.r_>.5;
        if(orb){
            if(abs(b.x_)>9.5)b.vx_*=-1;
            if(abs(b.z_)>9)b.vz_*=-1;
        }
        if(b.height_){
            b.height_=max(.001,b.height_-.16);
            if(b.height_===.001&&!b.vz_&&b.age_>98)return false;
        }
        if(++b.age_>600||abs(b.x_)>12||b.z_>11||b.z_<-12||blast)return false;
        if(b.height_<=1&&shots.some(s=>s.kind_>1&&abs(s.x_-b.x_)<.44&&abs(s.z_-b.z_)<.44&&!s.hit_.includes(b)&&s.hit_.push(b)&&Math.random()<.01)){
            score+=40;
            return false;
        }
        if(!grace&&bossLife>0){
            let d=hypot(b.x_-heroX,b.z_-heroZ,orb?0:rise-(b.height_||0));
            if(d<b.r_+.13){
                harm();
                return false;
            }
            if(d<.85&&!b.grazed_){
                b.grazed_=1;
                score+=100;
                graze++;
                grazeTime=12;
            }
        }
        return true;
    });
}
