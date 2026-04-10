const butn = document.querySelector(".btn");
butn.addEventListener("click", ()=>{
    createPwd()
})

const inpt = document.getElementById("input");
const alrt = document.querySelector(".alert-cont");

function createPwd(){
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+[]{}|;:,.<>?"
    const pwdLength = 12;
    let pwd = "";
    for (let index = 0; index < pwdLength; index++) {
       const ranNum =  Math.floor(Math.random() * chars.length);
       pwd += chars.substring(ranNum, ranNum+1);
    //    console.log(ranNum,pwd);
        }

        inpt.value = pwd;
         alrt.innerText = pwd+ "  copied!";
}



const copyicon = document.querySelector(".fa-copy");
copyicon.addEventListener("click", ()=>{
    inpt.select();
    inpt.setSelectionRange(0,9999);
    navigator.clipboard.writeText(inpt.value);

    if(inpt.value){
         alrt.classList.remove("active");
    setTimeout(()=>{
     alrt.classList.add("active");
    }, 1500)
    }   
})


