var carpeta;
var carpeta2;
var carpeta3;
var esperando = false;
var imagen_temporal;
var tarjetas = ["1.png", "1.png",
                "2.png", "2.png",
                "3.png", "3.png",
                "4.png", "4.png",
                "5.png", "5.png",
                "6.png", "6.png",
                "7.png", "7.png",
                "8.png", "8.png",
                "9.png", "9.png",
                "10.png", "10.png"
];

function elegirTema(tema){
    if(tema == 1){
        carpeta = "./img/girl/0.png";
        carpeta2 = "./img/girl/";
        carpeta3 = "./img/background/girl/"
    } else if(tema == 2){
        carpeta = "./img/boy/0.png"
        carpeta2 = "./img/boy/";
        carpeta3 = "./img/background/boy/"
    } 
       //Destruimos el modal

       document.getElementById("modal").style.display = "none";

    construirJuego();
    revolverArreglo();
    alert(tarjetas.join("-"));
}

function revolverArreglo() {
    var j = 0;
    for (let i = tarjetas.length - 1; i > 0; i--) {
        j = Math.floor(Math.random()*(i+1));
        [tarjetas[i],tarjetas[j]] = [tarjetas[j], tarjetas[i]]; 
    }
}

function construirJuego(){
    var html = `
    <table style="background-image: url('${carpeta3 + (Math.floor(Math.random()*3) + 1) + ".png"}');
    background-size: cover;
    background-position: center; 
    background-repeat: no-repeat;">
        <tr>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 0)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 1)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 2)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 3)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 4)"></td>
        </tr>
        <tr>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 5)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 6)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 7)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 8)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 9)"></td>
        </tr>
        <tr>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 10)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 11)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 12)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 13)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 14)"></td>
        </tr>
        <tr>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 15)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 16)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 17)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 18)"></td>
            <td><img src="${carpeta}" alt="" srcset="" onclick="cambiar(this, 19)"></td>
        </tr>
    </table>
    `;

    document.getElementById("juego").innerHTML = html;
}


function cambiar(img, indice) {
    //alert(img.src);
    img.src = carpeta2 + tarjetas[indice];
    if (!esperando) {
        imagen_temporal = img;
    } else {
        if (imagen_temporal.src === img.src) {
            //alert("¡Encontramos un par!");
            setTimeout(function(){borrar(img,imagen_temporal)},500);
            
        } else {
            //alert("No encontramos un par...");
            setTimeout(function(){regresar(img,imagen_temporal)},500);
        }
    }
    esperando = !esperando;
}

function regresar(img1, img2) {
    img1.src = carpeta;
    img2.src = carpeta;

}

function borrar(img1,img2) {
    img1.style.visibility = "hidden";
    img2.style.visibility = "hidden";    
}