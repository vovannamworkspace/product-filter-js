import { phones } from "./data.js";
import { filterState } from "./filter.js";

export function filterData(){
    let results = [...phones];

    const keyword = filterState.keyword.trim().toLowerCase();
    const brand = filterState.brand.toLowerCase();

    if(filterState.keyword !== ''){
        results = results.filter(p=> 
            p.name.trim().toLowerCase().includes(keyword)
        );
    }

    if(filterState.brand !== 'Tất cả brand'){
        results = results.filter(p=>
            p.brand.toLowerCase() == brand
        );
    }

    results = results.filter(p=>
            p.price >= filterState.price[0] && 
            p.price <= filterState.price[1]
    )

    results = results.filter(p=> 
            p.ram >= filterState.ram[0] && 
            p.ram <= filterState.ram[1]
    )
    

    results = results.filter(p=> 
            p.storage >= filterState.storage[0] && 
            p.storage <= filterState.storage[1]
    )

    if(filterState.inStock !== null){
            results = results.filter(p=>
                p.inStock === filterState.inStock
        )
    }

    switch(filterState.sortBy){
        case 'price-desc': 
            results = results.sort(function(a,b){
                return b.price -a.price;
            })
            break;

        case 'price-asc': 
            results = results.sort(function(a,b){
                return a.price -b.price;
            });
            break;

        case 'newest': 
            results = results.sort(function(a,b){
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            })
            break;

        case 'default':
        
        default: 
            break;
    }

    return results;
}