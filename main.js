import { phones } from "./data.js";
import { filterState } from "./filter.js";
import {filterData} from "./engine.js";

const productList = document.querySelector('#productList');
const nameKey = document.querySelector('#searchInput');
const brand = document.querySelector('#filter-brand');
const price = document.querySelector('#filter-price');
const ram = document.querySelector('#filter-ram');
const storage = document.querySelector('#filter-storage');
const stockCheck = document.querySelector('#stockCheckbox');
const sortSelect = document.querySelector('#sortSelect');

function render(p){
    productList.innerHTML ='';

    p.forEach(function(e){
        const element = document.createElement('div');

        element.innerHTML = 
        `<div class = layer>
            <div class="name">${e.name}</div>

            <div class = "brandPrice">
                <div class="brand"><p>${e.brand}</p></div>
                <div class="price"><p>Giá: ${e.price}<p></div>
            </div>

            <div class = "storageRamBattery">
                <div class="storage"><p>Dung lượng: ${e.storage}</p></div>
                <div class="ram"><p>Ram: ${e.ram}</p></div>
                <div class="battery"><p>Pin: ${e.battery}</p></div>
            </div>

            <div class = "inStock">Còn hàng: ${e.inStock}</div>
        </div>`;

        productList.append(element);
    })
    
}


function filterName(){
    nameKey.addEventListener('input', () => {
        filterState.keyword = nameKey.value;
        render(filterData());
    });
}
filterName();


function nameBrand(){
    brand.innerHTML = '';
    const arrayBrand = [];
    const all = document.createElement('option');
    all.textContent = 'Tất cả brand';
    
    brand.prepend(all);
    phones.forEach(function(p){
        
        if(!arrayBrand.includes(p.brand)){
            const element = document.createElement('option');

            arrayBrand.push(p.brand);

            element.textContent = p.brand
            brand.append(element);
        }
       
    })
}
nameBrand();


function filterBrand(){
    brand.addEventListener('change', function(){
        filterState.brand = brand.value;
        render(filterData());
    })
}
filterBrand();

function filterPrice(){
    price.addEventListener('change', function(){
        const option = this.options[this.selectedIndex];
        const optionMin = Number(option.dataset.min); 
        const optionMax = option.dataset.max ? Number(option.dataset.max) : Infinity ;
        
        filterState.price = [optionMin,optionMax];
        render(filterData());       
    })
}
filterPrice();

function filterRam(){
    ram.addEventListener('change', function(){
        const option = this.options[this.selectedIndex];
        const optionMin = Number(option.dataset.min); 
        const optionMax = option.dataset.max ? Number(option.dataset.max) : Infinity ;
        
        filterState.ram = [optionMin,optionMax];
        
        render(filterData());          
    })
}
filterRam();


function filterStorage(){
    storage.addEventListener('change', function(){
        const option = this.options[this.selectedIndex];
        const optionMin = Number(option.dataset.min); 
        const optionMax = option.dataset.max ? Number(option.dataset.max) : Infinity ;
        
        filterState.storage = [optionMin,optionMax];
        
        render(filterData());          
    })
}
filterStorage();

function filterStock(){
    stockCheck.addEventListener('change',()=>{
            filterState.inStock = stockCheck.checked ? true : null;
            render(filterData()); 
    })
}
filterStock();

function filterSortSelect(){
    sortSelect.addEventListener('change',function(){
        const option = this.options[this.selectedIndex];
        filterState.sortBy = option.value; 
        render(filterData());
    })
}
filterSortSelect();


render(phones);



