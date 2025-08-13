let imagebox=document.getElementById("imagebox");
let qrimage=document.getElementById("qrimage");
let qrText=document.getElementById("qrText");

function generateQR (){
    if(qrText.value.length > 0){
        qrimage.src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrText.value;
        imagebox.classList.add("show-image");
    }
    else{
        qrText.classList.add('error');
        setTimeout(() => {
            qrText.classList.remove('error');
        }, 1000);
    }

}