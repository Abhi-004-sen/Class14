let btn = document.getElementById("btn");
let rbtn = document.getElementById("rbtn");

btn.addEventListener("click", () => {
  let main = document.getElementById("main");
  let pEle = document.createElement("p");
  let btnd = document.createElement("button");
  let btnu = document.createElement("button");
  btnd.innerText = "delete";
  btnu.innerText = "Update";
  pEle.textContent = "this is paragraph";
  main.prepend(pEle);
  pEle.append(btnd, btnu);
   btnd.setAttribute("class","dltbtn");
   btnu.setAttribute("class","updbtn");

  btnd.addEventListener("click", () => {
    main.removeChild(pEle);
  });

  btnu.addEventListener("click", () => {
    pEle.innerHTML = "this is updated";
    let btnd = document.createElement("button");
    btnd.innerText = "delete";
     btnd.setAttribute("class","dltbtn");
    pEle.style.backgroundColor = "red"
    pEle.append(btnd, btnu);
    btnd.addEventListener("click", () => {
      main.removeChild(pEle);
    });
  });
});

rbtn.addEventListener('click', ()=>{
      let main = document.getElementById('main')
      if(main.children.length>2){
        let pEle = main.children[0]
       main.removeChild(pEle)
    
      }
})
