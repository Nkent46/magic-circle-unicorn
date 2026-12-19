function territory(){
    let k=(tick-215)/480;
    if(!(k%1)&&!frenzy()){
        shape=(stage+bar+k)%6;
        huge=stage>0&&shape!==5&&(page+k)%4===2;
        pulse=huge?89:116;
        if(huge)chime(10);
        fields=[];
        function rect(x,z,w,d){
            fields.push([[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d]]);
        }
        if(!shape){
            let w=huge?22:1.37;
            if((stage+k)%4)rect(heroX,0,w,10);
            else rect(0,heroZ,10.6,w);
        }else if(shape===2){
            let s=heroX<0?1:-1,tile=min(4,floor((heroX+10)/4))+floor((heroZ+6)/4);
            if(huge)rect(-5*s,0,5,10);
            for(let i=0;i<5;i++)for(let j=0;j<4;j++){
                if(huge){
                    if(i<4&&(i+j)%2)rect(s*(i+.5)*2.5,4*j-4,1.25,2);
                }else if(!((i+j+tile)%2))rect(4*i-8,4*j-4,2,2);
            }
        }else if(shape===5){
            fields.push([[-1,-12],[1,-12],[1,-1],[22,-1],[22,1],[1,1],[1,15],[-1,15],[-1,1],[-22,1],[-22,-1],[-1,-1]].map(p=>[heroX+p[0],heroZ+p[1]]));
        }else{
            let n=shape===3?3:shape===4?10:48,poly=[];
            for(let i=0;i<n;i++){
                let a=turn*i/n+k*.6,r=shape===3?4.6:shape===4?i%2?2.18:5:3;
                if(huge)r*=3;
                poly.push([heroX+sin(a)*r,heroZ-cos(a)*r]);
            }
            fields.push(poly);
        }
    }
    if(!pulse)return false;
    if(!--pulse)fields=[];
    return pulse<=20&&(shape||!rise)&&fields.some(poly=>{
        let inside=false,a=poly.at(-1);
        for(let b of poly){
            if((heroZ-a[1])*(b[0]-a[0])===(heroX-a[0])*(b[1]-a[1])&&(heroX-a[0])*(heroX-b[0])<=0&&(heroZ-a[1])*(heroZ-b[1])<=0)return true;
            if((a[1]>heroZ)!==(b[1]>heroZ)&&heroX<a[0]+(b[0]-a[0])*(heroZ-a[1])/(b[1]-a[1]))inside=!inside;
            a=b;
        }
        return inside;
    });
}
