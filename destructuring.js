const restaurant = {
    name: "Class italino",
    location: "Via Angelo Tavanti 23, Frienze italy",
    categories: ['Italian', "pizzeria", "vegeterian", "organic"],
    starterMenu: ['Focaccia', "Bruschetta", "garlic Bread", "Capresa Salad"],
    mainMenu: ['Pizza', "pasta", 'Risotto'],
    openingHours: {
        thu: {
            open: 12,
            close: 22,
        },
        fri: {
            open: 11,
            close: 23,
        },
        sat: {
            open: 0,
            close: 24,
        },
    },
    order: function (starterIndex, mainIndex) {
        return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
    },

    //------We Get That multiple parameters are passed as Objects so '{}'is needed------------------------------
    orderDelivery: function ({ time, starterIndex, mainIndex, address }) {
        console.log(`Ordered received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} to ${time}.`);
    },
    orderPasta: function (ing1, ing2, ing3) {
        console.log(`here is your delicious pasta with ${ing1}, ${ing2} and ${ing3}`);
    }
}

//---------------------------Nullish Value-------------------------------
// restaurant.numGuests = 0;
// const guests1 = restaurant.numGuests || 10;
// console.log(guests1);


//Nullish: null and undefined (NOT 0 or "")
// const guestCorrect = restaurant.numGuests ?? 10;
// console.log(guestCorrect)

//------------------------------Logical Assignment Operators----------------------------------
const rest1 = {
    name: 'Capri',
    numGuests: 0,
}

const rest2 = {
    name: 'La Piazza',
    owner: 'Giovanni Rossi',
}
//-----------------------------Or Assignment Operators-----------------------------------------
// rest1.numGuests = rest1.numGuests || 10;
// rest2.numGuests = rest2.numGuests || 10;
// rest1.numGuests ||= 10;
// rest2.numGuests ||= 10;
// console.log(rest1);
// console.log(rest2);

//-----------------------------Nullish Assignment Operator---------------------------------------
// rest1.numGuests = rest1.numGuests ?? 10;
// rest2.numGuests = rest2.numGuests ?? 10;
// console.log(rest1);
// console.log(rest2);

//-----------------------------AND Operator------------------------------------------------
// rest1.owner = rest1.owner && '<ANONYMOUS>';
// rest2.owner = rest2.owner && '<ANONYMOUS';
// console.log(rest1);
// console.log(rest2);


const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
for (const item of menu) console.log(item);

for (let item of menu.entries()) {
    console.log(`${item[0] + 1}: ${item[1]}`);
}

for (const [i, el] of menu.entries()) {
    console.log(`${i + 1}:${el}`);
}
// console.log([...menu.entries()]);



//use ANY data type,return ANY data type,short circuiting
// console.log("Suman" || 3);
// console.log("" || "Suman");
// console.log(true || 0);
// console.log(undefined || null);
// console.log("0" || true);
// console.log(undefined || 0 || "" || 'hello' || 23 || null);

// console.log("-----------AND------------------");
// console.log(0 && 'Jonas');
// console.log(7 && "Jonas");
// console.log("Hello" && 23 && null && 'Jonas');

// if (restaurant.orderPizza) {
//     restaurant.orderPizza("mushrooms", "spinach");
// }



// const ingredients = [prompt("Let's make a general Pasta Ingredient 1?"), prompt("Ingredient 2 ?"), prompt('Ingredient 3?')];
// restaurant.orderPasta(...ingredients);

// //-------------------------------------Destructuring objects------------------------------------------------
// restaurant.orderDelivery({
//     time: '22:30',
//     address: 'manigram, tillottama',
//     mainIndex: 2,
//     starterIndex: 2,
// });

// const { name, categories, openingHours } = restaurant;
// const { fri: { open, close } } = openingHours;
// console.log(open, close);

// console.log(name, categories, openingHours);

// const { name: RestaurantName, categories: tags, openingHours: Hours } = restaurant;
// console.log(RestaurantName, tags, Hours);



//------------------------Default values----------------------------------
// const { menu = [], starterMenu: starters = [] } = restaurant;
// console.log(menu, starters);



//------------------------Mutating Variables------------------------------
// let a = 999;
// let b = 2333;
// const obj = { a: 23, b: 7, c: 14 };
// ({ a, b } = obj);
// console.log(a, b);


//-----------------------Nested Objects------------------------------
// const { fri: { open: o, close: c } } = openingHours;
// console.log(o, c);





//--------------------------------- Destructuring Arrays-----------------------------------------------------------------------
// const [starter, main] = restaurant.order(2, 1);
// console.log(starter, main);

// //---------------------------nested Destructuring------------------------------
// const nested = [2, 4, [5, 6]];
// // const [i, , j] = nested;
// // console.log(i, j);

// const [i, , [j, k]] = nested;
// console.log(i, j, k);

// //-----------------------------Defaulted values--------------------
// const [x = 1, y = 1, z = 1] = [8, 2];
// console.log(x, y, z);


//--------------------------------Spread Operators-----------------------------
// const arr = [7, 8, 9];
// const badNewArr = [1, 2, arr[0], arr[1], arr[2]];
// console.log(badNewArr);

// const newArr = [1, 2, ...arr];
// console.log(newArr);

// const newMenu = [...restaurant.mainMenu, 'Gnocci'];
// console.log(newMenu);

//----------------------------------------Spread Operators---------------------------------------------------
//Iterables: arrays, strings, maps, sets but not objects
// const str = "Suman";
// console.log(...str);


//-----------------------------------------Rest Operators---------------
// const arr = [1, 2, 3, ...[4, 5]];
// console.log(arr);

//------------------------------here (...others) is using rest operator because it is on the left side of the assignment operator
// const [a, b, ...others] = arr;
// console.log(a, b, others);

// const [pizza, , risotto, ...otherfood] = [...restaurant.mainMenu, ...restaurant.starterMenu];
// console.log(pizza, risotto, otherfood);

// const { sat, ...weekdays } = restaurant.openingHours;
// console.log(weekdays);

//---------------------------------------Spread Operator expands the elements of the array but Rest operator combines all the elements into an array
// const add = function (...numbers) {
//     let sum = 0;
//     for (let i = 0; i < numbers.length; i++) {
//         sum += numbers[i];
//     }
//     console.log(sum);
// }
//here ...numbers is using rest operator to combine all the parameters in single array
// add(2, 3);
// add(2, 3, 4, 5, 6);
// add(1, 2, 3, 4);
// const x = [25, 67, 23];
// add(...x);//We are first of all expanding the array x here because add function only accept the multiple elements