const dark='#292044',sky='#92eeff',gold='#ffdc87',milk='#fff9ef',rose='#ff80ab',
    lilac='#aa90f1',white='#fff',aqua='#4aece7',navy='#10122f';
function pose(x,y,s=1,t=s,angle=0){
    pen.save();
    pen.translate(x,y);
    pen.rotate(angle);
    pen.scale(s,t);
}
function back(){
    pen.restore();
}
let curves={};
function paint(shape,fill,edge,width=1.5){
    if(fill){
        pen.fillStyle=fill;
        pen.fill(shape);
    }
    if(edge){
        pen.lineWidth=width;
        pen.strokeStyle=edge;
        pen.stroke(shape);
    }
}
function oval(x,y,w,h,fill,edge,width){
    let p=new Path2D();
    p.ellipse(x,y,w,h,0,0,turn);
    paint(p,fill,edge,width);
}
function path(data,fill,edge,width){
    paint(curves[data]||=new Path2D(data),fill,edge,width);
}
function points(poly,fill,edge,width){
    let p=new Path2D();
    for(let q of poly)p.lineTo(q[0],q[1]);
    if(fill)p.closePath();
    paint(p,fill,edge,width);
    return p;
}
function stroke(x,y,u,v,col,width){
    points([[x,y],[u,v]],0,col,width);
}
function star(x,y,r,color,n=4,a=0,thin=.35){
    let poly=[];
    for(let i=0;i<n*2;i++){
        let d=i%2?r*thin:r, t=a+i*PI/n;
        poly.push([x+sin(t)*d,y-cos(t)*d]);
    }
    points(poly,color);
}
function fillRect(x,y,w,h,c){
    pen.fillStyle=c;
    pen.fillRect(x,y,w,h);
}
function gradient(y,h,a,b,c,x=0,t=.56){
    let g=pen.createLinearGradient(0,y,x,h);
    g.addColorStop(0,a);
    if(c)g.addColorStop(t,c);
    g.addColorStop(1,b);
    return g;
}
function halo(x,y,r,color){
    let g=pen.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(1,color.slice(0,7)+'00');
    fillRect(x-r,y-r,r*2,r*2,g);
}
function project(x,z,h=0){
    let s=1500/(37-z*.74-h*.673);
    return [640+s*x,391+s*(.673*z-.74*h),s];
}
function draw(){
    pen.lineCap=pen.lineJoin='round';
    scenery();
    if(mode%5)arena();
    overlay();
}
requestAnimationFrame(frame);
