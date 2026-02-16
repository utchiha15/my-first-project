function verifNombre(id){
    let v = document.getElementById(id).value;
    if (v === "" || isNaN(v)){
        document.getElementById(id).style.backgroundColor = "red";
        alert("Entrer un nombre valide !");
        return null;
    }
    document.getElementById(id).style.backgroundColor = "white";
    return Number(v);
}


function verifier() {
    let a = verifNombre("a");
    let b = verifNombre("b");
    if (a === null || b === null) return;

    let s = a + b;
    document.getElementById("res").innerHTML = "La somme est : " + s;
}

function abs(){
    let x = verifNombre("x");
    if (x === null) return;

    let s = Math.abs(x);
    document.getElementById("res2").innerHTML =
        "La valeur absolue de " + x + " est : " + s;
}

function distinct(){
    let a = verifNombre("e");
    let b = verifNombre("r");
    if (a === null || b === null) return;

    let s;
    if (a == 0 && b != 0){
        s = "pas de solution";
    }
    else if(a == 0 && b == 0){
        s = "la solution est tout R";
    }
    else{
        s = "la solution = " + (-b/a);
    }

    document.getElementById("res3").innerHTML = s;
}

function determiner(){
    let a = verifNombre("t");
    if (a === null) return;

    let x = (a >= 18) ?
        "l'utilisateur est MAJEUR" :
        "l'utilisateur est MINEUR";

    document.getElementById("res4").innerHTML = x;
}

function afficher(){
    let m = verifNombre("y");
    if (m === null) return;

    let res5;
    switch(m){
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            res5="il y a 31 jours dans ce mois";
            break;

        case 4: case 6: case 9: case 11:
            res5="il y a 30 jours dans ce mois";
            break;

        case 2:
            let an = prompt("donner l'année !");
            if (an%4==0) res5="29 jours";
            else res5="28 jours";
            break;

        default:
            res5="mois invalide";
    }

    document.getElementById("res5").innerHTML=res5;
}

function factorielle(){
    let u = verifNombre("u");
    if (u === null) return;

    let f=1;
    for(let i=1;i<=u;i++){
        f*=i;
    }

    document.getElementById("res6").innerHTML=f;
}

function paire_ou_impaire(){
    let n = verifNombre("i");
    if (n === null) return;

    let sp=0;
    let simp=0;

    for(let j=1;j<=n;j++){
        if (j%2==0) sp++;
        else simp++;
    }

    document.getElementById("res7").innerHTML =
        "paire: "+ sp +" | impaire: "+ simp;
}


function vide(){
    document.getElementById("XD").style.backgroundColor="yellow";
    document.getElementById("XD").value="";
    document.getElementById("res8").innerHTML="";
}
function premier(){
    let x=document.getElementById("XD").value;
    if (verif(x)==false){
        alert("errrur")
        document.getElementById("XD").style.backgroundColor="red";
        document.getElementById("XD").value="";
    }
    else{
        f=document.getElementById("XD").value;
        if (verif(x)){
            c=2;
            while (c <= Math.trunc(f/2) && x% c !=0){
                c=c+1
            }
            if(c==Math.trunc(x/2)+1){
                r=x+"est un nombre primier";

            }else{
            r=x+"n n'est pas un nombre premier";
        }
        }
        
    }
    document.getElementById("res8").innerHTML=r;
}
function verif(f){
    if (f=="" || isNaN(f) || f<0){
        return false;
    }
    else{
        return true;
    }
}
function factorielle(){
    let f=document.getElementById("XD").value;
    let w=2;
    let r="";
    while(f!=1){
        if (f%w==0){
            r=r+w+ "*";
            x=Math.trunc(x/w);
        }else{
            w=w+1
        }
    }
    r=r.substring(0,r.length-1);
    document.getElementById("res8").innerHTML=r;
}



function vide1(){
    document.getElementById("a").style.backgroundColor="yellow";
    document.getElementById("a").value="";
    document.getElementById("res").innerHTML="";
}
function vide11(){
    document.getElementById("b").style.backgroundColor="yellow";
    document.getElementById("b").value="";
    document.getElementById("res").innerHTML="";
}
function vide2(){
    document.getElementById("x").style.backgroundColor="yellow";
    document.getElementById("x").value="";
    document.getElementById("res2").innerHTML="";
}
function vide3(){
    document.getElementById("e").style.backgroundColor="yellow";
    document.getElementById("e").value="";
    document.getElementById("res3").innerHTML="";
}
function vide33(){
    document.getElementById("r").style.backgroundColor="yellow";
    document.getElementById("r").value="";
    document.getElementById("res3").innerHTML="";
}
function vide4(){
    document.getElementById("t").style.backgroundColor="yellow";
    document.getElementById("t").value="";
    document.getElementById("res4").innerHTML="";
}
function vide5(){
    document.getElementById("y").style.backgroundColor="yellow";
    document.getElementById("y").value="";
    document.getElementById("res5").innerHTML="";
}
function vide6(){
    document.getElementById("u").style.backgroundColor="yellow";
    document.getElementById("u").value="";
    document.getElementById("res6").innerHTML="";
}
function vide7(){
    document.getElementById("i").style.backgroundColor="yellow";
    document.getElementById("i").value="";
    document.getElementById("res7").innerHTML="";
}