const cookie = document.getElementById("cookie");
const buyCursor = document.getElementById("buy-cursor");
const buyUpgrade = document.getElementById("buy-upgrade");
const amount = document.getElementById("amount");
const perSec = document.getElementById("per-sec");
const perClick = document.getElementById("per-click");
const cursorPrice = document.getElementById("cursor-price")
const upgradePrice = document.getElementById("upgrade-price")
const cursorTab = document.getElementById("cursor-amount")
const upgradeTab = document.getElementById("upgrade-amount");
const save = document.getElementById("save")
const saveMessage = document.getElementById("save-message")
const DeleteSave = document.getElementById("delete")

let cookieAmount = 0;
let cursorAmount = 0;
let clickPower = 1;


function CalculPrixCurseur() {
    const base = 50;
    const alpha = 0.25
    const beta = 1.05
    const prix = base * Math.pow(1+alpha, Math.pow(cursorAmount, beta));
    return Math.round(prix);
}

function CalculPrixUpgrade() {
    const base = 100;
    const alpha = 0.25
    const beta = 1.05
    const prix = base * Math.pow(1+alpha, Math.pow(clickPower - 1, beta));
    return Math.round(prix);
}

cookie.addEventListener("click", function(){
    cookieAmount += clickPower;
    amount.innerText = cookieAmount + " biscuits"
    ShopColors()
    saveMessage.classList.add("invisible");
})

buyCursor.addEventListener("click", function(){
    var prix = CalculPrixCurseur();
    if(cookieAmount >= prix){
        cursorAmount++
        cookieAmount = cookieAmount - prix;
        cursorTab.innerText = cursorAmount;
        perSec.innerText = "par seconde : " + cursorAmount;
        amount.innerText = cookieAmount + " biscuits"
        cursorPrice.innerText = CalculPrixCurseur() + " biscuits";
        ShopColors()
        saveMessage.classList.add("invisible");
    }
})

buyUpgrade.addEventListener("click", function(){
    var prix = CalculPrixUpgrade();
    console.log(prix)
    if(cookieAmount >= prix){
        clickPower++
        cookieAmount = cookieAmount - prix;
        upgradeTab.innerText = clickPower - 1;
        perClick.innerText = "par click : " + clickPower;
        amount.innerText = cookieAmount + " biscuits"
        upgradePrice.innerText = CalculPrixUpgrade() + " biscuits";
        ShopColors()
        saveMessage.classList.add("invisible");
    }
})


function everySec() {
    cookieAmount += cursorAmount;
    amount.innerText = cookieAmount + " biscuits"
    ShopColors()
}

const intervalID = setInterval(everySec, 1000)

function ShopColors() {
    if(cookieAmount >= CalculPrixCurseur()){
        buyCursor.classList.add("cursor-canbuy")
        buyCursor.classList.remove("cursor-unavailable")
    }
    else {
        buyCursor.classList.remove("cursor-canbuy")
        buyCursor.classList.add("cursor-unavailable")
    }

    if(cookieAmount >= CalculPrixUpgrade()){
        buyUpgrade.classList.add("upgrade-canbuy")
        buyUpgrade.classList.remove("upgrade-unavailable")
    }
    else {
        buyUpgrade.classList.remove("upgrade-canbuy")
        buyUpgrade.classList.add("upgrade-unavailable")
    }
  
}

save.addEventListener("click", function(){
    localStorage.setItem("cookie", cookieAmount);
    localStorage.setItem("cursor", cursorAmount);
    localStorage.setItem("power", clickPower);
    console.log(cookieAmount)
    console.log(localStorage.getItem("cookie"))
    saveMessage.classList.remove("invisible")
})

document.addEventListener('DOMContentLoaded', function() {
    console.log("iamhere")

    cookieAmount = Number(localStorage.getItem("cookie"));
    cursorAmount = Number(localStorage.getItem("cursor"));
    clickPower = Number(localStorage.getItem("power"));

    cursorTab.innerText = cursorAmount;
    upgradeTab.innerText = clickPower - 1;
    perSec.innerText = "par seconde : " + cursorAmount;
    perClick.innerText = "par click : " + clickPower;
    amount.innerText = cookieAmount + " biscuits"
    cursorPrice.innerText = CalculPrixCurseur() + " biscuits";
    upgradePrice.innerText = CalculPrixUpgrade() + " biscuit";
    ShopColors()
    saveMessage.classList.add("invisible")
})

DeleteSave.addEventListener("click", function(){
    
    let choice = confirm("Supprimer la sauvegarde?")

    if(choice) {
        localStorage.setItem("cookie", 0);
        localStorage.setItem("cursor", 0);
        localStorage.setItem("power", 1);
        location.reload();
    }
})