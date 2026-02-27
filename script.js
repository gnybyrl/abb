function hideAll() {
    document.getElementById("kredit").style.display = "flex"
    document.getElementById("depozit").style.display = "none"
}

hideAll()

//                 KREDIT BASLADI

function showKredit() {
    hideAll();
    document.getElementById("kredit").style.display = "flex"
    kreditHesabla();
}

    let kreditMebleg = document.getElementById("kreditMebleg")
    let kreditMuddet = document.getElementById("kreditMuddet")
    let kreditFaiz = document.getElementById("kreditFaiz")
    let ntcKredit = document.getElementById("ntcKredit")


    let meblegK = 5000
    let muddetK = 12
    let faizK = 10.9


    function kreditHesabla() {

        let ayliqFaizK = faizK / 100 / 12;

        let ust = ayliqFaizK * Math.pow(1 + ayliqFaizK, muddetK)
        let alt = Math.pow(1 + ayliqFaizK, muddetK) - 1

        let ayliqOdenisK = meblegK * (ust / alt)

        ayliqOdenisK = ayliqOdenisK.toFixed(2)

        ntcKredit.innerHTML = ayliqOdenisK
    }



    function meblegDeyisK(value) {
        meblegK = value
        kreditMebleg.innerHTML = value
        kreditHesabla()
    }

    function muddetDeyisK(value) {
        muddetK = value
        kreditMuddet.innerHTML = value
        kreditHesabla()
    }

    function faizDeyisK(value) {
        faizK = value
        kreditFaiz.innerHTML = value
        kreditHesabla()
    }


//               KREDIT BITDI


//                 DEPOZIT BASLADI



let faizD = 8
let muddetD = 12
let zamanTipiD = "ay"

let depozitMebleg = document.getElementById("depozitMebleg")
let netice = document.getElementById("ntcDepozit")
let faizAy = document.getElementById("faizAy")
let range = document.getElementById("rangeD")
let manat = document.getElementById("manat")
let valyuta = '₼'

function meblegDeyisD(value) {
    depozitMebleg.innerHTML = value + valyuta
    depozitHesabla()
}


let btnler = document.querySelectorAll("#aylar button")

btnler.forEach(btn => {
    btn.onclick = function () {
        muddetD = Number(this.textContent) 
        depozitHesabla()
    }
})

function aylarBtn() {
    zamanTipiD = "ay"
    depozitHesabla()
}

function illerBtn() {
    zamanTipiD = "il"
    depozitHesabla()
}

function showDepozit() {
    hideAll()
    document.getElementById("depozit").style.display = "flex"
    depozitHesabla()
}

function azBtn(){
    valyuta = '₼'
    manat.innerHTML = '₼'
    depozitHesabla()
}

function usdBtn() {
    manat.innerHTML = '$'
    valyuta = '$'
    depozitHesabla()
}


function depozitHesabla() {

    document.getElementById("kredit").style.display = "none"

    let meblegD = range.value * 1
    let qazancD = 0

    if (zamanTipiD == "ay") {
        qazancD = meblegD * faizD / 100 * muddetD / 12
    } else {
        qazancD = meblegD * faizD / 100 * muddetD
    }

    let ayliqD = qazancD / muddetD

    netice.innerHTML = qazancD.toFixed(2) + valyuta
    faizAy.innerHTML = ayliqD.toFixed(2) + valyuta

    
}


function aylarBtn() { 

    zamanTipiD = "ay"
    document.getElementById("aylar").innerHTML = 
    "<button>3</button>" + 
    "<button>6</button>" +
    "<button>12</button>" + 
    "<button>18</button>" + 
    "<button>24</button>" + 
     "<button>36</button>" 

    depozitHesabla()
} 
     
     
function illerBtn() { document.getElementById("aylar").innerHTML =
    
    
    "<button>1</button>" + 
    "<button>3</button>" + 
    "<button>6</button>" + 
    "<button>12</button>" + 
    "<button>18</button>" 
    
    zamanTipiD = "il"
    depozitHesabla()

}



//  DEPOZIT BITDI





