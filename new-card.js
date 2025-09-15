let tbody = document.querySelector("#tbody");
let search = document.querySelector("#search");
let bytitle = document.querySelector("#bytitle");
let bycategory = document.querySelector("#bycategory");
let title = document.querySelector("#title");
let price = document.querySelector("#price");
let taxes = document.querySelector("#taxes");
let ads = document.querySelector("#ads");
let discount = document.querySelector("#discount");
let total = document.querySelector("#total");
let count = document.querySelector("#count");
let category = document.querySelector("#category");
let create = document.querySelector("#create");
let products = [];
let isUpdate = false;
let updateIndex;
let deleteall = document.querySelector("#delete button");
window.onload = () => {
if(products.length >= 1){
    deleteall.style.display = "block";
    deleteall.innerHTML = `Delete All (${products.length})`;
}else{
    deleteall.style.display = "none";
}
};
function results(){
    let result = (Number(price.value) + Number(taxes.value) + Number(ads.value)) - Number(discount.value);
    total.textContent = result.toFixed(0);
    if(total.textContent == "0" || total.textContent.trim() == "" || total.textContent == null){
        total.style.backgroundColor = "red";
        total.disabled = true;
        
    }else{
        total.style.backgroundColor = "green";
        total.disabled = false;
    }
    
}
function clearInputs(){
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.textContent = "0";
    category.value = "";
    count.value = "";
}
create.addEventListener("click", () => {
    
    total.style.backgroundColor = "red";
    if(isUpdate){
        products[updateIndex].title = title.value;
        products[updateIndex].price = price.value;
        products[updateIndex].taxes = taxes.value;
        products[updateIndex].ads = ads.value;
        products[updateIndex].discount = discount.value;
        products[updateIndex].total = total.textContent;
        products[updateIndex].category = category.value;
        isUpdate = false;
        create.textContent = "Create";
        showdata();
        clearInputs();
    }else{            
    let data = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.textContent,
        category: category.value
    };
    console.log(data);
    products.push(data);
    
    

    
    showdata();          
   clearInputs();
   
   if(products.length >= 1){
  deleteall.style.display = "block";
  deleteall.innerHTML = `Delete All (${products.length})`;
   }else{
    deleteall.style.display = "none";
   }
    }
    saveLocal();
});
function showdata(){
   tbody.innerHTML = "";
   
         
    products.forEach((element, index) => {
      
            tbody.innerHTML += `
         
            <tr>
                <td>${index + 1}</td>
                <td>${element.title}</td>
                <td>${element.price}</td>
                <td>${element.taxes}</td>
                <td>${element.ads}</td>
                <td>${element.discount}</td>
                <td>${element.total}</td>
                <td>${element.category}</td>
                <td><button onclick="Update(${index})">Update</button></td>
                <td><button onclick="Delete(${index})">Delete</button></td>
            </tr>
        `;
    });
}   


function Delete(index){
    products.splice(index, 1);
    showdata();
    saveLocal();
}
function Update(index){
    title.value = products[index].title;
    price.value = products[index].price;
    taxes.value = products[index].taxes;
    ads.value = products[index].ads;
    discount.value = products[index].discount;
    total.textContent = products[index].total
    category.value = products[index].category;
    updateIndex = index;
    isUpdate = true;
    create.textContent = "Update";
    showdata();
    saveLocal();
}
bytitle.addEventListener("click", () => {
    search.value = "";
    search.focus();
    search.style.border = "1px solid blueviolet";
    search.style.transform = "scale(1.1)";
    search.select();
    searchby("title");
});
bycategory.addEventListener("click", () => {
    search.value = "";
    search.focus();
    search.style.transform = "scale(1.1)";
    search.style.border = "1px solid blueviolet";
    search.select();
    searchby("category");
});    
function searchby(type){
    search.addEventListener("keyup", () => searchdata(search.value, type));
}  
function searchdata(value, type){
    tbody.innerHTML = "";
    products.forEach((element, index) => {
        if(element[type].toLowerCase().includes(value.toLowerCase())){
            search.style.transform = "scale(1)";
            search.style.border = "none";
            tbody.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${element.title}</td>
                    <td>${element.price}</td>
                    <td>${element.taxes}</td>
                    <td>${element.ads}</td>
                    <td>${element.discount}</td>
                    <td>${element.total}</td>
                    <td>${element.category}</td>
                    <td><button onclick="Update(${index})">Update</button></td>
                    <td><button onclick="Delete(${index})">Delete</button></td>
                </tr>
            `;
        }
        else{
            tbody.innerHTML += ``;
        }
    });
}
deleteall.addEventListener("click", DELETEFORALL);
  function DELETEFORALL(){
    products = [];
    showdata();
    deleteall.style.display = "none";
    saveLocal();
}
function createMultiple() {
    let times = Number(count.value) || 1;
    for (let i = 1; i < times; i++) {
        products.push({
            title: title.value,
            price: price.value,
            taxes: taxes.value,
            ads: ads.value,
            discount: discount.value,
            total: total.textContent,
            category: category.value
        });
    }
}
count.addEventListener("change", createMultiple);


function saveLocal(){
localStorage.setItem("products", JSON.stringify(products));
}
let Product= localStorage.getItem("products");
function getLocal(){
if(Product){
    products = JSON.parse(Product);
    showdata();
}
}
getLocal();
