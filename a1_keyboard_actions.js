addEventListener('keydown',event=>{
    let code=event.code;
    if(event.ctrlKey||event.altKey||event.metaKey)return;
    if(code==='Space'||code.startsWith('Arrow'))event.preventDefault();
    if(event.repeat)return;
    key[code]=press[code]=1;
    if(mode===1&&code.startsWith('Shift')){
        horse=!horse;
        trail=trail.slice(0,3);
        reject=0;
        change=20;
        chime(3);
    }
    if(!mode){
        if(code==='KeyQ')rank=(rank+2)%3-1;
        stage=(stage+total+(code==='ArrowRight')-(code==='ArrowLeft'))%total;
    }
    if(code==='Escape'){
        if(mode>1){
            chapter=mode=time=0;
            key={};
            press={};
        }else if(mode)mode=2;
    }
    if(code==='KeyM')chime(2);
    if(code==='KeyP'&&mode&&mode<3)mode=3-mode;
    if(code==='Enter')start();
});
function start(){
        chime(1);
        if(mode===2)mode=1;
        else if(!mode||mode===3||mode===5){
            life=5;
            bombs=3;
            score=mode===3?checkpoint:0;
            begin(mode===5?0:stage,mode===3&&!road);
        }
}
addEventListener('click',event=>{
    if(!mode){
        let rect=surface.getBoundingClientRect(),
            x=(event.clientX-rect.left)*1280/rect.width,
            y=(event.clientY-rect.top)*800/rect.height;
        if(x>190&&x<528&&y>425&&y<500)start();
        else if(y>508&&y<552&&x>100&&x<615)stage=(stage+total+(x<359?-1:1))%total;
    }
});
addEventListener('keyup',event=>key[event.code]=0);
addEventListener('blur',()=>{
    key={};
    press={};
    if(mode===1)mode=2;
});
