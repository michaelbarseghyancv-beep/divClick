

let divClick = document.getElementById('divClick');
 let count = 0 

divClick.onclick = function(){
count++;
if(count % 2){
    divClick.style.backgroundColor = 'blue';
    divClick.style.border = '1px solid green';

}else if(count == 2){
    divClick.style.backgroundColor = 'orange';
    divClick.style.border = 'none';
}else{
    divClick.style.opacity = '0';
}
}