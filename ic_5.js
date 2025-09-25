// Esports Arena catalog (price per unit)
const products = [
  { id: 201, name: "Pro Mouse (wired)",   category: "gear",    price: 39.99 },
  { id: 202, name: "Team Jersey",         category: "apparel", price: 49.5  },
  { id: 203, name: "Energy Drink 6-pack", category: "snacks",  price: 12.0  },
  { id: 204, name: "Arena Day Pass",      category: "access",  price: 15.0  },
  { id: 205, name: "Switchable Keycaps",  category: "gear",    price: 19.0  }
];

// Example cart (product & quantity)
const cart = [
  { productId: 202, qty: 1 },
  { productId: 203, qty: 2 },
  { productId: 204, qty: 1 },
  { productId: 205, qty: 1 }
];

// Try: "regular", "student", "member", or "vip"
const customerType = "member";

//TASK 1: get category discount
function getCategoryDiscount(category){
     switch (product.category){
       case "gear":
         return 0.10
         break;
        case "apparel":
            return 0.15
        break;
        case "snacks":
            return 0.08
        break;
        case "access":
            return 0.05
        break;
        default:
            return 0
        break;

    }
}

//TASK 2: price after category discount(product)
function priceAfterCateogoryDiscount(product.category)
let rate = getCategoryDiscount(product.category);
return product.price * [1-rate];

//check
console.log(priceAfterCateogoryDiscount(products[0]));

//TASK 3: find Product by id
function findProductbyID(id){
    for (let p of products){
        if (p.id === id)
            return p:
    }
    return null;
}

//TASK 4: line item total 
function lineItemTotal(cart item){
    function findProductbyID
    function priceAfterCateogoryDiscount
    return qty * discountedUnitPrice
}
//TASK 
