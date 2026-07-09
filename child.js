function openbox(){
    box.style.display="block";
    QR.style.display="none";
}

function generateQR(){
       QR.style.display="block";
        let child=document.getElementById("child").value;
        let parent=document.getElementById("parent").value;
        let mobile=document.getElementById("number").value;
        let add=document.getElementById("adress").value;
        let data=`child:${child}
                  parent:${parent}
                  mobile:${mobile}
                  adress:${adress}`

        document.getElementById("QR").innerHTML=` `;

        new QRCode(document.getElementById("QR"),{
            text:data,
            width:150,
            height:150
        });
}
