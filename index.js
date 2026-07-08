//console.log('Happy developing ✨')


let screen = document.getElementById('screen');


let butons = document.querySelectorAll('button');

let res = "";

butons.forEach(buton => {
   buton.addEventListener('click', (e) => {
       if(e.target.innerHTML=='=') {
           res = eval(res);
           screen.value = res;
       }
       else if(e.target.innerHTML=='AC') {
           res = "";
           screen.value = res;
       }
       else if(e.target.innerHTML=='DEL') {
           res = res.substring(0,res.length-1);
           screen.value = res;
       }
       else if(e.target.innerHTML=='-/+') {
           res = '-('+res+')';
           screen.value = res;
       }
       else {
           res+= e.target.innerHTML;
           screen.value = res;
       }
   })
});