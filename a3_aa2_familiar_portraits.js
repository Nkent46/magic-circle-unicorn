function horn(shade,sway=0){
    path('M-8 0 0-41 8 0Q1 7-8 0',gold,shade);
    path('M0-38V1L-6 0',milk);
    path('M-6-6 5-12M-4-16 3-21M-2-26 1-29',0,'#d58b54');
    star(0,-40,5+2*sway,white);
}
function familiar(x,y,size,pony,dir=1){
    let sway=sin(time*.055),wink=time%240>232,
        hair=gradient(-56,27,white,lilac,'#c8c3ff'),
        cloth=gradient(-81,-31,'#786cec','#352061'),
        cream='#ffe4dd',shade='#57326d';
    pose(x,y,size*dir,size);
    function eye(){
        if(wink)path('M-10 0Q0 8 10-1',0,shade,3);
        else{
            oval(0,0,10,13,white);
            oval(0,0,8,12,shade);
            oval(0,2,7,9,'#4183c5');
            oval(0,5,6,6,aqua);
            oval(0,-2,5,8,dark);
            path('M-10-3Q-5-17 9-11L14-14 10-7Q15-9 15-7L10-3Q3-14-10-3',shade);
            oval(-3,-6,3.5,4,white);
            oval(4,4,1.8,2,white);
            star(-1,7,2,white);
        }
    }
    if(pony){
        pose(-42,-61,1,1,.14*sway);
        path('M3 8Q-38-26-67 25-77 43-104 39-79 72-44 43-24 19 1 20',gradient(-10,51,sky,lilac),shade,3);
        path('M-8 6Q-36 0-57 30-78 54-97 43-69 61-49 38-25 7-8 6',rose);
        back();
        for(let j=0;j<4;j++){
            let d=j%2;
            pose((j<2?-32:28)+d*7,-50,1,1,sin(time*(mode%5?.25:.114)+PI*(d+(j<2))+.13*j)*.64);
            path('M-12 0-6 40-12 49H9L12 0',d?white:lilac,shade,2);
            path('M-7 37H10V48H-11Z',gold,shade);
            back();
        }
        path('M-50-49Q-59-92-9-83 28-74 24-115L58-110Q63-43 24-34-40-25-50-49',gradient(-89,-33,white,lilac,milk),shade,3);
        path('M-30-79Q-16-30 11-69L15-79Q-1-73-30-79',cloth,gold,3);
        path('M41-124Q-8-139-11-105-21-94-35-113-28-74 18-83 18-109 41-124',gradient(-129,-78,sky,lilac,rose),shade,2);
        path('M20-118Q5-119-7-100-14-92-27-102-11-83 2-101 8-112 20-118',milk);
        star(-6,-90,6,gold);
        pose(54,-108,1,1,-.1);
        path('M-21-14-27-45-7-26Q19-33 29-10L50 11Q54 33 33 32L2 24Q-39 27-21-14',milk,shade,3);
        pose(20,-17,1,1,.67);
        horn(shade,sway);
        back();
        path('M-27-6Q-27-41 23-30 26-12 7-13L12-22Q-5-7-27-6',hair,shade,2);
        pose(3,0,.94);
        eye();
        back();
        oval(38,14,3,2,shade);
        oval(12,13,7,3,'#ffb1bb');
        path('M23 18Q26 24 33 22M-23-39-20-28-14-28',0,shade);
        back();
        path('M-36-65Q-68-91-60-114L-41-98-45-112Q-21-103-10-64',milk,shade,2);
        path('M-36-65-53-100-39-88-38-98-19-66Z',sky);
        stroke(13,-80,49,-60,shade,5);
        stroke(13,-80,49,-60,gold,3);
        star(30,-72,15,gold);
        star(30,-72,8,rose);
    }else{
        for(let s of [-1,1]){
            pose(0,0,s,1);
            pose(34,-119,1,1,.11*sway*s);
            path('M0-7C39 8 3 69 58 71 42 84 28 80 22 72Q28 87 39 87C-36 99 6 35-23 28',gradient(0,85,sky,lilac),shade,2);
            path('M5 6C22 28 2 69 46 74Q7 77 5 6',white);
            path('M-1 24Q-17 88 32 85-5 81-1 24',rose);
            path('M-6 47Q4 94 32 88 8 99-6 47',sky);
            back();
            path('M1-57 32-70 58-90Q60-69 44-62L53-63Q51-50 30-49L39-46Q28-34 7-44',milk,shade,2);
            path('M23-49 49-76 33-54 44-55Z',sky);
            pose(10,-39,1,1,-.11+s*(.13+.14*sin(time*.2)*(mode%5?1:0)));
            path('M-7 0-4 34Q12 42 13 35L6 28 7 0',cream,shade);
            path('M-6 15H7V28Q25 40 4 39L-5 37Z',cloth,shade);
            stroke(-5,17,7,17,gold,3);
            back();
            path('M12-80Q29-70 41-57L32-48 9-58',cloth,shade);
            oval(38,-52,7,7,cream,shade);
            back();
        }
        path('M-21-79H21L14-56 37-34Q34-25 25-30 19-20 10-27 0-18-10-27-19-20-25-30-34-25-37-34L-14-56Z',milk,shade,2);
        path('M-19-77H18L13-56 37-37Q0-23-37-37L-13-56Z',cloth,shade,2);
        for(let s of [-1,1]){
            pose(0,0,s,1);
            path('M0-54Q9-31 35-36 21-42 14-56',lilac,gold);
            path('M0-70 18-78 15-63Z',rose,shade);
            back();
        }
        for(let i=-2;i<=2;i++)star(i*8,-36-i*i*.9,2,milk);
        stroke(-14,-56,14,-56,gold,3);
        star(0,-69,11,gold);
        star(0,-68,6,aqua);
        pose(41,-51,1,1,.21+.04*sway+(mode%5?reload*.02:0));
        stroke(0,-50,0,40,shade,6);
        stroke(0,-50,0,40,gold,3);
        oval(0,-56,14,14,shade,gold,2);
        star(0,-56,19,gold,5,0,.51);
        star(0,-56,11,aqua,5);
        oval(-1,-57,4,4,white);
        oval(0,40,3,4,rose,gold);
        oval(0,0,6,6,cream,shade);
        back();
        pose(0,-115,1,1,.04*sway);
        oval(0,-7,48,47,hair,shade,2);
        oval(0,1,40,35,gradient(-7,32,'#ffcbca','#ffefe3',cream),shade);
        for(let s of [-1,1]){
            pose(0,0,s,1);
            path('M18-42Q25-58 42-62 46-38 32-30',milk,shade,2);
            path('M25-43 39-57 33-38',rose);
            pose(18,7,1);
            eye();
            back();
            oval(28,20,7,3,'#ffb1bb');
            path('M30-22Q48-19 41 13 38 24 46 28 27 29 32 8Z',hair,shade);
            path('M6-10Q14-18 24-11',0,shade,1);
            star(40,-13,10,gold);
            star(45,-5,5,white);
            back();
        }
        path('M-40-7Q-37-46-4-45 35-46 40-6 22-5 10-25L14-7Q3-13-3-20-13-4-24-3L-17-20Q-26-9-40-7',hair,shade);
        path('M-32-25Q-13-44 18-34-8-36-32-25',white);
        path('M-5 23Q0 29 5 23',0,shade);
        pose(0,-50);
        horn(shade,sway);
        back();
        star(0,-42,10,gold);
        star(0,-42,5,rose);
        for(let i=-3;i<=3;i++)oval(i*8,-40+i*i*.59,2,1.3,white);
        back();
    }
    back();
}
