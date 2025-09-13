// let apiRequest = new XMLHttpRequest()
// apiRequest.open("GET","https://jsonplaceholder.typicode.com/posts");
// apiRequest.send();

// console.log(apiRequest);

// setTimeout(()=> console.log(apiRequest.response),2000)

/* 
//apicall using callback function(callhell)
function apiRequest(methodtype, url, callback) {
  try {
    let ankit = new XMLHttpRequest();
    ankit.open(methodtype, url);
    ankit.send();
    console.log(ankit);
    ankit.responseType = "json";

    ankit.onload = () => {
      callback(ankit.response);
    };
  } catch (e) {
    console.log("geting error", e);
  }
}
apiRequest("GET", "https://jsonplaceholder.typicode.com/posts", (data) => {
  console.log("post-data", data);
  let id = data[0].id;
  console.log("post id", id);
  apiRequest(
    "GET",
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    (data) => {
      console.log("Single Post-Data", data);
      apiRequest(
        "GET",
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
        (data) => {
          console.log("Comments", data);
          apiRequest(
            "GET",
            `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
            (data) => {
              console.log("Comments", data);
            }
          );
        }
      );
    }
  );
});
*/

// Fetch-> this is now day way of calling the api
// console.log(fetch("https://jsonplaceholder.typicode.com/posts"))


// bad way
// fetch("https://jsonplaceholder.typicode.com/posts").then((response) => {

//     console.log("api response", response);
//     console.log(response.json().then(i=>console.log(i)))
// }).
//     catch(err => console.log(err))

//good way  fetch("https://jsonplaceholder.typicode.com/posts")
// console.log(fetch("https://jsonplaceholder.typicode.com/posts")
// .then((Response)=>{
//   return Response.json()
// })
// )
// let arr = [];
// console.log(fetch("https://jsonplaceholder.typicode.com/posts")
// .then((Response)=>{
//   return Response.json()
// })
// ).then((data)=>{
//   console.log("api-data",data)
//   for(let i=0; i<data.length; i++){
//     arr.push(data[i])
//   }
// }). catch(error => console.log("Error aa gyi hai", error))
// console.log(arr)

// console.log(fetch("https://jsonplaceholder.typicode.com/posts")
//     .
//     then((response) => {
//         return response.json()
//     }))


// let arr = []
// fetch("https://jsonplaceholder.typicode.com/posts")
//     .
//     then((response) => {
//         return response.json()
//     }).
//     then((data) => {
//         console.log("api data", data)
//         // single index me pura data copy kar dega
//         // arr.push(data)
//         for (let i = 0; i < data.length; i++) {
//             arr.push(data[i])
//         }
//     })
//     .catch(error => console.log("Error aa gyi hai", error))
// console.log(arr)

// let arr1 = []
// async function apicall(url) {
//     try {
//         const data = await fetch(url);
//         console.log(data)
//         const res = await data.json()
//         // console.log(res)
//         for (let i = 0; i < res.length; i++) {
//             arr1.push(res[i])
//         }
//         // return arr1
//     } catch (e) {
//         console.log(e)
//     }
// }
// apicall("https://jsonplaceholder.typicode.com/posts")
// setTimeout(()=>console.log(arr1),5000)
// console.log(arr1)
// // async function fun() {
// //     let ans = await apicall("https://jsonplaceholder.typicode.com/posts");
// //    return console.log(ans)
// // }
// // fun();


// api call using async await 
// let arr= []
// async function apicall(url) {
//   try{
//   let response = await fetch(url)
//   let data = await response.json()
//   for(let i=0; i<data.length; i++){
//     arr.push(data[i])
//   }
//   console.log(arr[2].id)
// }catch(e){
// console.log(e)
// }
// }
// apicall("https://jsonplaceholder.typicode.com/posts")


// let arr = []
// fetch("https://jsonplaceholder.typicode.com/posts")
// .then((res)=>{
//   return res.json()
// }).then((data)=>{
//     console.log("our data ", data)
//     for(let i = 0;i<data.length;i++){
//       arr.push(data[i])
      
//     }
//     let id = data[0].id
//     return fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
// }).then((data)=>{
//   return data.json()}
// ).then((res)=>{
//   console.log(res)
//   arr.push(res)
//   console.log(arr)
//   let comment = res.id;
//   return fetch(`https://jsonplaceholder.typicode.com/posts/${comment}/comments`)
// }).then((data)=>{
//   return data.json()
// }).then((res)=>{
//   console.log('comments',res)
//   arr.push(res)

// })

// .catch((e)=>console.log(e))


// let obj1 = {
//   id:1,
//   fname : 'abhi',
//   mob:{
//     no:987,
//   }
// }


// //shallow copy example
// // let obj2 = obj1; //pura changes kr skte hai root me bhi or nested me bhi
// // let obj2 = Object.assign(obj1) //pura changes kr skte hai root me bhi or nested me bhi
// // let obj2 = Object.assign({},obj1) // isme root me koi changes nahi hoga nested me hoga
// // let obj2 = {...obj1} // isme root me koi changes nahi hoga nested me hoga


// //deep copy
// // let obj2 = structuredClone(obj1) //isme na root me changes hoga or na nested me
// // let obj2 = JSON.parse(JSON.stringify(obj1)) //isme na root me changes hoga or na nested me

// obj2.id = 2
// obj1.fname = 'niraj'
// obj2.mob.no = 567
// console.log("OBJECT 1: ",obj1)
// console.log("OBJECT 2 :",obj2)