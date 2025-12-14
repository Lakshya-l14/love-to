function love(){
    var name1=document.getElementById("name1").value;
    var name2=document.getElementById("name2").value;
    var par=document.getElementById("par");
    if(percentage>50%){
        //alert(' eligible');
        par.innerHTML="you are eligile"
    }else{
        //alert('not eligible');
        par.innerHTML="you are still a child🤣"
    }  
}