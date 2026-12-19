let motif;
function barrage(){
    let t=tick%480-120,
        order=0,speed=.88+.22*(stage/total)+rank*.09;
    let k=floor(tick/480),s=k%2?1:-1;
    function scatter(x,z,vx,vz,h,r=.17,style=0,height=0){
        if(rank<0&&(road||t&&!ricochet()||frenzy())&&++order%3===0)return;
        bolts.push({x_:x,z_:z,vx_:vx*speed,vz_:vz*speed,hue_:(h+700)%7,r_:r,style_:style,age_:0,height_:height});
    }
    function ray(x,z,a,v,h,r,style){
        scatter(x,z,sin(a)*v,cos(a)*v,h,r,style);
    }
    if(road){
        if(tick%120===1){
            let s=floor(tick/120)%3-1;
            for(let i=-1;i<=1;i++)foes.push({x_:i*(4+s)+2*s,z_:-10+abs(i)*2*s,hp_:7+stage,age_:0});
        }
        foes=foes.filter(b=>{
            let j=++b.age_;
            b.x_+=.066*cos(j*.04+floor((tick-j)/120)+stage);
            b.z_+=.089;
            if(j%(64-16*rank)===35)for(let i=-2;i<=2;i++)ray(b.x_,b.z_,atan2(heroX-b.x_,heroZ-b.z_)+i*(.23+stage*.02),.08,stage+i,.16,stage%3);
            return b.z_<10;
        });
        return;
    }
    if(t<0){
        if(t===-120)bolts=[];
        return;
    }
    if(ricochet()){
        for(let i=0;i<=2+stage/2;i++)if(t===120*(i%2))ray(bossX,bossZ,(i-1)*.63-.28,.21+i*.015,i,.78);
        return;
    }
    if(frenzy()){
        let j=t/floor(96/(stage*2+3));
        if(!(j%1))for(let s of [-1,1])for(let i=0;i<6;i++){
            let a=i*turn/6+s*j*.098+.22*sin(j*.51);
            if(cos(a)>-.22)ray(bossX,bossZ,a,.096+s*.01,i+s,.178);
        }
        return;
    }
    if(!t||t===30){
        if(!t)motif=(chapter+(k&&bossLife<fullLife*.58?page+1:bar))%7;
        let n=(t?60:100)+20*rank;
        for(let i=0;i<n;i++){
            let a=turn*i/n,u=sin(a),v=cos(a),d=.053*(1+.41*cos(5*a+k*.72)),
                x=d*u,z=d*v,c=k+floor(i*7/n),style=0;
            if(motif===1){
                x=.067*u**3;
                z=-.0036*(13*v-5*cos(2*a)-2*cos(3*a)-cos(4*a));
                c=abs(i-n/2)<n*.28?0:1;
            }
            if(motif===2){
                let f=10*i/n,m=floor(f);
                function point(j){
                    let b=PI*j/5+.28*k,r=j%2?.034:.077;
                    return [r*sin(b),-r*cos(b)];
                }
                let l=point(m),h=point(m+1);
                x=l[0]+(h[0]-l[0])*(f-m);
                z=l[1]+(h[1]-l[1])*(f-m);
                c=1+m%2;
                style=2;
            }
            if(motif===3){
                d=.044-.032*cos(4*a);
                x=(1.23+.31*v)*d*u;
                z=-d*v;
                c=v>0?3:4;
            }
            if(motif===4){
                let f=i%(n/2)*2/n,b=turn*f*1.27+k*.4;
                x=(i<n/2?-1:1)*(.039+.042*f*cos(b));
                z=.05*f*sin(b);
                c=4+floor(f*3);
            }
            if(motif===5){
                let ring=i<n/2;
                x=(ring?.079:.036)*sin(2*a);
                z=(ring?.014:.042)*cos(2*a)+(ring?x*.36*s:0);
                c=ring?2:5;
                style=ring?2:0;
            }
            if(motif===6){
                x=.057*u+.016*sin(8*a);
                z=.048*v+.015*cos(8*a);
                style=2;
            }
            scatter(bossX,bossZ,x,.066+z,c,.17,style);
        }
    }
    if(t===120){
        for(let i=-12;i<=12;i++){
            let a=i*PI/12;
            if(page===0)ray(bossX,bossZ,a*.46,.072,chapter,.16,2);
            if(page===1)ray(s*9,-9,-s*(.63+a*.32),.084,k,.165);
            if(page===2)scatter(bossX,bossZ,.05*sin(a)**3,.077-.004*(8*cos(a)-3*cos(2*a)-cos(3*a)),0,.195);
            if(page===3)scatter(i*.8,-10,.034*sin(k),.087+.023*sin(i*.6),3,.17,1);
            if(page===4)ray(bossX,bossZ,atan2(heroX-bossX,heroZ-bossZ)+i*.077,.075+.01*cos(i*.6),4,.16,1);
            if(page===5)scatter(i*.8,-10,.018*s,.08+.016*cos(i*.4),5,.165);
            if(page===6)ray(bossX,bossZ,i*.138,.073+.032*cos(7*a),i,.17,2);
            if(page===7&&i%3===0)scatter(heroX+2*i/3,heroZ+1.4*sin(a*3),0,0,i,.34,2,12);
            if(page===8)ray(bossX,bossZ,i*.11+.33*sin(k),.075+i*.0027,i+k,.166,1);
            if(page===9)scatter(i*.85,-10,.019*s,.08+.016*sin(i*.6+k),4,.17,2,i%2?12:0);
            if(page===10)ray(s*5,-9,-s*(.32+a*.35),.083+.012*cos(5*a),3,.185,1);
            if(page===11)scatter(bossX,bossZ,.067*sin(a),.073+.037*cos(2*a),i,.163);
            if(page===13)scatter(bossX,bossZ,i*.006,.054+.048*abs(sin(a)),i,.16,1);
            if(page===14)ray(bossX,bossZ,a,.081+.036*cos(4*a+k),i+k,.17,2);
            if(page===15)scatter(i*.83,-10,.02*s,.086,4,.2,2,8+4*sin(a*3));
            if(page===16)scatter(i*.9,-9,-i*.006,.092+.016*cos(a*2),i,.17,1);
            if(page===17)scatter(heroX+4*sin(a),heroZ+3*cos(a),0,0,i,.22,2,12+5*sin(a));
            if(page===18)scatter(bossX,bossZ,.069*sin(a),.079+.038*sin(2*a),i+k,.17);
            if(page===19)ray(9*s,-9,-s*(.75+a*.32),.09+.037*cos(5*a),i,.17,2);
            if(page===20)scatter(i*.8,-9,.025*cos(a),.094+.027*cos(6*a),i,.17,2);
            if(page===21)scatter(i*.8,-10,.013*sin(a),.08+.02*cos(2*a),i+k,.17,1);
            if(page===22)ray(bossX,bossZ,a*.55,.085+.025*sin(3*a+k),i+k,.17,2);
            if(page===23)for(let j of [-1,1])ray(j*8,-8,-j*(.57+a*.31),.095,i,.14);
            if(page===24)scatter(heroX+6*sin(a),heroZ+5*cos(a),-.04*sin(a),-.04*cos(a),i,.2,2,12);
            if(page===25)for(let j of [-1,1])scatter(bossX,bossZ,.057*sin(a)+j*.01,.074+.04*cos(a+j),i+k,.166,2);
            if(page===12){
                if(i%4===0)scatter(heroX+3*cos(a),heroZ+3*sin(a),0,0,i,.32,2,13);
                ray(bossX,bossZ,a*.43,.098,i,.153,2);
            }
        }
    }
}
