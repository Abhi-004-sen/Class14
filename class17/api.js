async function ApiCall(url) {
  try {
    let res = await fetch(url);
    let data = await res.json();
    let container = document.getElementById('output');

    data.forEach(p => {
      let col = document.createElement('div');
      col.classList.add('col-md-3','col-sm-6' , 'mb-3'); 

      col.innerHTML = `
        <div class="card h-100">
          <img class="card-img-top" src="${p.img}" alt="Card image">
          <div class="card-body">
            <h4 class="card-title">${p.id}</h4>
            <p class="card-text">${p.dsc}</p>
          </div>
        </div>
      `;
      container.appendChild(col);
    });

  } catch (err) {
    console.log("Error:", err);
  }
}

ApiCall('https://free-food-menus-api-two.vercel.app/bbqs');