let btn = document.getElementById('btn')

let rbtn = document.getElementById('rbtn')

btn.addEventListener('click',()=>{
      let main = document.getElementById('main')
      let pEle = document.createElement('p')
      pEle.textContent = "this is paragraph"
     main.prepend(pEle)
}
)
rbtn.addEventListener('click', ()=>{
      let main = document.getElementById('main')
      if(main.children.length>2){
        let pEle = main.children[0]
       main.removeChild(pEle)
    
      }
})
