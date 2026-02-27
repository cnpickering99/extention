const catPicUrl = "https://cataas.com/cat/";
async function fetchCatData() {
    const res= await fetch ("https://cataas.com/api/cats?tags=cute");
    const records= await res.json();
    for (let i=0; i<records.length; i++){
        let tr= document.createElement("tr");
        let td1=document.createElement("td");
        tr.appendChild(td1);
        const img=document.createElement("img");
        img.src=catPicUrl+records[i].id;
        img.width=200;
        td1.appendChild(img);
        document.getElementById("tbl").appendChild(tr);
    }
   
}

fetchCatData();