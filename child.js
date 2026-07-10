let data = "";

function openbox() {

    let child = document.getElementById("child").value;
    let parent = document.getElementById("parent").value;
    let mobile = document.getElementById("number").value;
    let address = document.getElementById("adress").value;

    data = `Child: ${child}
Parent: ${parent}
Mobile: ${mobile}
Address: ${address}`;

    let box = document.getElementById("box");
    let qr = document.getElementById("QR");

    if (
        child === "" ||
        parent === "" ||
        mobile === "" ||
        address === ""
    ) {
        alert("Please fill all the fields");
        box.style.display = "none";
    } else {
        box.style.display = "block";
        qr.style.display = "none";
    }
}

function generateQR() {

    let qr = document.getElementById("QR");

    qr.style.display = "block";
    qr.innerHTML = "";

    new QRCode(qr, {
        text: data,
        width: 150,
        height: 150
    });
}
