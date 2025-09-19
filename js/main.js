function getApi(){

    var xhttp= new XMLHttpRequest;

    xhttp.onreadystatechange=function(){
        if(this.readyState==4 && this.status==200){
            var result=this.responseText;
            var asm=JSON.parse(result);
            var ali= asm.recipes;

            var mytext="";

            for(var i=0;i<ali.length;i++){

            var asmaa = `
                        <div class="col-md-4 text-center mb-5">
                              <img src="${ ali[i].image_url}" class='w-100'>
                              <h5>${ali[i].title}</h5>
                              <h6>${ali[i].publisher}</h6>
                              <h6>${ali[i].recipe_id}</h6>
                            </div>`;
                            mytext = mytext + asmaa;

             }
     document.querySelector(".test").innerHTML=mytext;

        }
    }
    xhttp.open("GET", " https://forkify-api.herokuapp.com/api/search?q=pizza",true); 
    xhttp.send();


}
getApi();