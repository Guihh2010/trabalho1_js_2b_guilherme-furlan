function verificar() {

    let idade =
    Number(document.getElementById("idade").value);

    let time =
    document.getElementById("time").value;

    if (idade>= 18) {
        alert("Você é foda");
    }
    else {
        alert("Você é um bosta");
    }

    if (time == "Palmeiras") {
        alert("Você torce para o Palmeiras");
    }

    if (time == "Palmeiras" || time == "Flamengo") {
        alert("Você torce para Palmeiras OU Flamengo");
    }

    if (idade >= 18 && time == "Palmeiras") {
        alert("Você é maior de idade E palmeirense");
    }

}