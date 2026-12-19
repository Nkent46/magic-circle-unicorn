let onTarget;
function magic(){
    function shoot(x,z,kind,angle=0,power=1){
        shots.push({x_:x,z_:z,kind_:kind,angle_:angle,power_:power,age_:0,hit_:[]});
    }
    if(reload)reload--;
    if((key.KeyZ||press.KeyZ)&&!reload){
        reload=6;
        if(horse)shoot(heroX,heroZ,0);
        else for(let s of [-1,1])shoot(heroX+s*.5,heroZ,1);
        chime(9);
    }
    if(press.KeyX&&bombs&&!blast){
        bombs--;
        blast=55;
        if(road)foes=[];
        else if(!locked)bossLife-=pulse?min(50,max(0,bossLife-1)):50;
        score+=bolts.length*60;
        chime(4);
    }
    if(reject)reject--;
    if(press.KeyV){
        trail.pop();
        reject=0;
    }
    let n=horse?4:5,place=!ward&&press.KeyC;
    ghost=[];
    if(place||trail.length+1===n){
        if(place)reject=0;
        if(trail.some(p=>hypot(p[0]-heroX,p[1]-heroZ)<.5)){
            if(place)reject=40;
        }else{
            let ring=[...(trail),[heroX,heroZ]];
            if(ring.length<n){
                trail=ring;
                chime(8);
            }else{
                let x=0,z=0,u=0,v=0,d=0;
                for(let p of ring){
                    x+=p[0]/n;
                    z+=p[1]/n;
                }
                function angle(p){
                    return atan2(p[1]-z,p[0]-x);
                }
                ring.sort((a,b)=>angle(a)-angle(b));
                for(let i=0;i<n;i++){
                    let a=i*turn/n,h=ring[i][0]-x,k=ring[i][1]-z;
                    u+=h*cos(a)+k*sin(a);
                    v+=k*cos(a)-h*sin(a);
                    d+=h*h+k*k;
                }
                fitScore=Math.round(100-100*sqrt(max(0,1-(u*u+v*v)/(d*n))));
                let radius=sqrt(d/n);
                if(radius<1.5||fitScore<(horse?52:31)){
                    fitScore=0;
                    if(place)reject=64;
                }
                onTarget=runes.some(t=>hypot(x-t,z-3)<radius+1);
                if(place&&fitScore){
                    reach=radius;
                    grade=fitScore;
                    wardX=x;
                    wardZ=z;
                    burst=horse;
                    nodes=ring;
                    ward=150;
                    trail=[];
                    chime(6);
                }else ghost=ring;
            }
        }
    }
    if(ward){
        if(locked){
            runes=runes.filter(t=>hypot(wardX-t,wardZ-3)>=reach+1);
            locked=!!runes.length;
        }
        if(burst){
            if(!(ward%30))for(let i=0;i<8;i++)shoot(wardX,wardZ,3,i*PI/4,3);
        }else if(!(ward%10)){
            for(let p of nodes)shoot(p[0],p[1],2,0,.5+grade*.014);
        }
        ward--;
    }
}
