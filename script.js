'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data

const account1 = {
  owner: 'Austine Stevens',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2019-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2023-05-27T17:01:17.194Z',
    '2020-07-11T23:36:17.929Z',
    '2020-07-12T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT', // de-DE
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2018-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2021-01-25T14:18:46.235Z',
    '2021-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2021-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2021-04-10T14:43:26.374Z',
    '2022-06-25T18:49:59.371Z',
    '2023-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2021-04-10T14:43:26.374Z',
    '2021-06-25T18:49:59.371Z',
    '2022-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};
const account5 = {
  owner: 'Derrick Francis',
  movements: [200, 450, -1000, 5000, -650, -130, 70, 1300],
  interestRate: 1.8, // %
  pin: 5555,

  movementsDates: [
    '2024-11-01T13:15:33.035Z',
    '2024-11-30T09:48:16.867Z',
    '2024-12-25T06:04:23.907Z',
    '2025-02-25T14:18:46.235Z',
    '2025-09-03T14:43:26.374Z',
    '2025-09-07T18:49:59.371Z',
    '2025-09-10T12:01:20.894Z',
    '2025-09-11T16:33:06.386Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};
const accounts = [account1, account2, account3, account4, account5];
// console.log(accounts);
// console.log(accounts, `na me be this`);

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

//Functions

//Dtaes functions and variables
const formatMovementDate = function (date, locale) {
  const calcDaysPassed = (date1, date2) => {
    return Math.round(Math.abs((date2 - date1) / (1000 * 60 * 60 * 24)));
  };

  const daysPassed = calcDaysPassed(new Date(), date);
  // console.log(daysPassed);

  if (daysPassed === 0) return `Today`;
  if (daysPassed === 1) return `Yesterday`;
  if (daysPassed <= 7) return `${daysPassed} days ago`;
  else {
    // const day = `${date.getDay()}`.padStart(2, 0);
    // const month = `${date.getMonth()}`.padStart(2, 0);
    // const year = date.getFullYear();

    return new Intl.DateTimeFormat(locale).format(date);
  }
};

//Currencu Formatter
const formatCurrencyMovement = function (value, locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(value);
};

// Display Movements
const displayMovements = function (acc, sort = false) {
  containerMovements.innerHTML = '';

  const combinedMovementDate = acc.movements.map((move, index) => {
    return { movement: move, movementdate: acc.movementsDates.at(index) };
  });
  console.log(combinedMovementDate);

  // const moves = sort
  //   ? acc.movements.slice().sort((a, b) => a - b)
  //   : acc.movements;

  if (sort) {
    combinedMovementDate.sort((a, b) => a.movement - b.movement);
  }

  combinedMovementDate.forEach((obj, index) => {
    const { movement, movementdate } = obj;
    const type = movement > 0 ? 'deposit' : 'withdrawal';

    //creating and adding Dates
    const date = new Date(movementdate);
    const displayDate = formatMovementDate(date, acc.locale);

    //format currency movement
    const formattedMovement = formatCurrencyMovement(
      movement,
      acc.locale,
      acc.currency
    );

    const html = `
        <div class="movements__row">
          <div class="movements__type movements__type--${type}">
          ${index + 1} ${type}
          </div>
           <div class="movements__date">${displayDate}</div>
          <div class="movements__value">${formattedMovement}</div>
        </div>
    `;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

// Display Balance
const calDisplayBalance = function (account) {
  const balance = account.movements.reduce(function (acc, curr, index) {
    return acc + curr;
  }, 0);

  account.balance = balance;
  //format currency movement
  labelBalance.textContent = formatCurrencyMovement(
    account.balance,
    account.locale,
    account.currency
  );
  // labelBalance.textContent = `${account.balance.toFixed(2)}€`;
};

// Summary
// income
const calcDisplaySummary = function (account) {
  const incomes = account.movements
    .filter(move => move > 0)
    .reduce((acc, currmove) => acc + currmove);
  // labelSumIn.textContent = `${incomes.toFixed(2)}€`;

  //format currency movement
  labelSumIn.textContent = formatCurrencyMovement(
    Math.abs(incomes),
    account.locale,
    account.currency
  );

  const out = account.movements
    .filter(move => move < 0)
    .reduce((acc, currmove) => acc + currmove);
  // labelSumOut.textContent = `${Math.abs(out).toFixed(2)}€`;

  //format currency movement
  labelSumOut.textContent = formatCurrencyMovement(
    Math.abs(out),
    account.locale,
    account.currency
  );

  const interest = account.movements
    .filter(deposit => deposit > 0)
    .map(deposit => (deposit * account.interestRate) / 100)
    .filter((int, i, arr) => {
      return int >= 1;
    })
    .reduce((acc, int) => acc + int, 0);

  // labelSumInterest.textContent = `${interest.toFixed(2)}€`;

  //format currency movement
  labelSumInterest.textContent = formatCurrencyMovement(
    interest,
    account.locale,
    account.currency
  );
};

// create User Names
const createUsernames = function (accts) {
  accts.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
// console.log(accounts);
createUsernames(accounts);

//Login Implementation

const updateUI = function (acc) {
  //Display movements

  displayMovements(acc);
  //Display Balance
  calDisplayBalance(acc);
  //Display Summary
  calcDisplaySummary(acc);
};

const startLogOutTimer = function () {
  const tick = function () {
    const min = `${Math.trunc(time / 60)}`.padStart(2, 0);
    const sec = `${time % 60}`.padStart(2, 0);
    //In each call print the remaing time to the interface
    labelTimer.textContent = `${min}:${sec}`;

    //when time is 0 seconds stop timer and log out user
    if (time === 0) {
      clearInterval(timer);
      labelWelcome.textContent = `Login to get Started`;
      containerApp.style.opacity = 0;
    }

    //Decrease 1 second from time
    time--;
  };
  //set Time to 5 min
  let time = 120;

  //call timer every second
  tick();
  const timer = setInterval(tick, 1000);
  return timer;
};

//Event Handlers
let currentAccount;6
let timer;

// Fake Login
// currentAccount = account1;
// updateUI(currentAccount);
// containerApp.style.opacity = 100;

// Login Btn
btnLogin.addEventListener('click', function (event) {
  event.preventDefault();

  currentAccount = accounts.find(
    acc => acc.username === inputLoginUsername.value.toLowerCase()
  );

  if (currentAccount?.pin === +inputLoginPin.value) {
    console.log(`LOGIN`);

    //Clear input fields
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    // Display UI and Message
    labelWelcome.textContent = `welcome back, ${
      currentAccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 100;

    //Add loan Date
    const now = new Date();
    const options = {
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      // weekday: 'long',
    };

    // const locale = navigator.language;
    // console.log(locale);

    const international = new Intl.DateTimeFormat(
      currentAccount.locale,
      options
    ).format(now);
    // labelDate.textContent = '';
    labelDate.textContent = international;

    //timer

    if (timer) clearInterval(timer);
    timer = startLogOutTimer();
    //Update UI
    updateUI(currentAccount);
  }
});

// Implementing Transfers
btnTransfer.addEventListener('click', function (event) {
  event.preventDefault();
  const amount = +inputTransferAmount.value;
  const reviverAccount = accounts.find(
    acc => acc.username === inputTransferTo.value
  );
  inputTransferAmount.value = inputTransferTo.value = '';
  // console.log(amount, reviverAccount);

  if (
    amount > 0 &&
    reviverAccount &&
    currentAccount.balance >= amount &&
    reviverAccount?.username !== currentAccount.username
  ) {
    //Doing the transfers
    currentAccount.movements.push(-amount);
    reviverAccount.movements.push(amount);
    console.log(`Transfere valid`);

    //Add Transfere Dates
    currentAccount.movementsDates.push(new Date().toISOString());
    reviverAccount.movementsDates.push(new Date().toISOString());

    //Update UI
    updateUI(currentAccount);
  } else {
    console.log(`Invalid Transfere`);
  }

  //Reset Timer
  clearInterval(timer);
  timer = startLogOutTimer();
});

// Request loan Btn
btnLoan.addEventListener('click', function (event) {
  event.preventDefault();

  const amount = Math.floor(inputLoanAmount.value);

  if (amount > 0 && currentAccount.movements.some(move => amount * 0.1)) {
    setTimeout(function () {
      //Add movement
      currentAccount.movements.push(amount);

      //Add loan Date
      currentAccount.movementsDates.push(new Date().toISOString());

      //Update UI
      updateUI(currentAccount);
    }, 2500);
  }

  inputLoanAmount.value = ``;
  clearInterval(timer);
  timer = startLogOutTimer();
});

//close Account Btn
btnClose.addEventListener('click', function (event) {
  event.preventDefault();
  console.log(`delete`);

  //checking Credentials
  if (
    currentAccount.username === inputCloseUsername.value &&
    currentAccount.pin === +inputClosePin.value
  ) {
    // console.log(`Correct`);
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username
    );

    // console.log(index);
    //Delete Account
    accounts.splice(index, 1);
    // console.log(accounts);

    //Hide UI
    containerApp.style.opacity = 0;
  }
  //clearing input fileds
  inputCloseUsername.value = inputClosePin.value = '';
});

let sorted = false;
btnSort.addEventListener('click', function (event) {
  event.preventDefault();

  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
});

// const user = 'Steven Thomas Williams'; // userName = stw

// console.log(username);

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// /////////////////////////////////////////////////

// // Challange
// const checkdog = function (dogJulia, dogKate) {
//   // dogJulia || dogKate < 3 ?console.log( 'Puppy'): console.log('Adult');
//   const juliaCorrectedData = dogJulia.slice();
//   juliaCorrectedData.splice(0, -1);
//   juliaCorrectedData.splice(-2);
//   console.log(juliaCorrectedData);

//   const dogs = [...juliaCorrectedData, ...dogKate];
//   console.log(dogs);

//   dogs.forEach(function (dog, index) {
//     dog >= 3
//       ? console.log(
//           `Dog number ${index + 1} is an Adult and is ${dog} years old`
//         )
//       : console.log(
//           `Dog number ${index + 1} is a Puppy and is ${dog} years old`
//         );
//   });
// };

// checkdog([3, 5, 2, 12, 7], [4, 1, 15, 8, 3]);

// // TEST DATA 1: Julia's data [3,5,2,12,7],
// //              Kate's data [4,1,15,8,3]

// // TEST DATA 2: Julia's data [9,16,6,8,3],
// //              Kate's data [10,5,6,1,4]

// Challange 2

// const calcAvgHumAge = function (Ages) {
//   const humanAges = Ages.map(function (age) {
//     return age <= 2 ? 2 * age : 16 + age * 4;
//   });
//   // console.log(humanAges);
//   const adults = humanAges.filter(function (age) {
//     return age >= 18;
//   });

//   // console.log(adults);
//   // console.log(humanAges);
// };
// console.log(calcAvgHumAge([5, 2, 4, 1, 15, 8, 31]));

// // Array .map() method
// // const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
// const eurToUsd = 1.1;

// const movementsUsd = movements.map(move => Math.trunc(move * eurToUsd));

// console.log(movements);
// console.log(movementsUsd);

// const movementDes = movements.map(function (move, index) {
//   return ` Movement ${
//     index + 1
//   }: You ${move > 0 ? 'deposited' : 'withdrew'} ${move}`;
// });
// console.log(movementDes);

// console.log(movements);
// console.log(movementsUsd);

// console.log(`---FOR--OF---`);
// for (const move of movements) {
//   console.log(move);
// }

// console.log(` -----FOREACH------`);
// movements.forEach(function (move, index) {
//   console.log(`numbner ${index + 1}: ${move}`);
// });

// //filter() method
// const deposits = movements.filter(function (move, index, arr) {
//   return move > 0;
// });
// console.log(deposits);
// console.log(movements);

// const withdrawals = movements.filter(function (withdraw) {
//   return withdraw < 0;
// });
// console.log(withdrawals);

// //reduce() method

// const balance = movements.reduce(function (
//   accumulator,
//   currentValue,
//   index,
//   arr
// ) {
//   return accumulator + currentValue;
// },
// 0);
// console.log(balance);

// const avg = movements.reduce(function (accumulator, currentValue, index) {
//   return accumulator + currentValue / movements.length;
// });

// console.log(avg);

// const max = movements.reduce(function (accumulator, currentValue) {
//   if(accumulator > currentValue){
//     return accumulator
//   }
//   else{
//     return currentValue
//   }
// });
// console.log(max);

//Chainning
// const eurToUsd = 1.1;
// const totaDepositUSD = movements
//   .filter(move => move > 0)
//   .map(move => move * eurToUsd)
//   .reduce((acc, currmove) => acc + currmove, 0);
// // console.log(totaDepositUSD);

// const totalWithdrawal = Math.abs(
//   movements
//     .filter(move => move < 0)
//     .map(move => move * eurToUsd)
//     .reduce((acc, currmove) => acc + currmove)
// );
// // console.log(totalWithdrawal);

// // Find Method

// const find = movements.find(move => move < 0);
// // console.log(movements);
// console.log(find);

// console.log(accounts);

// const account = accounts.find(acc => (acc.owner = 'Jessica Davis'));
// // console.log(account);

// console.log(movements);
// const lastWithdrawal = movements.findLast(move => move < 0);
// console.log(lastWithdrawal);

//Your last large movements was X movemenets ago

// const latestLargeMovement = movements.findLastIndex(move => move > 1000);
// console.log(latestLargeMovement);

// console.log(
//   `Your lastest large movments was ${latestLargeMovement + 1} movements ago`
// );

//Includes() method
// console.log(movements);
// console.log(movements.includes(-130));

//Some Method()
// const anyDeposit = movements.some(move => move > 0);
// console.log(anyDeposit);

// const anyDepositAbove = movements.some(move => move > 5000);
// console.log(anyDepositAbove);

// const include = movements.includes(move => (move = 3000));
// console.log(include);

//Every() all the elements in the array passes all the condition

// const everyAll = [3, 5, 7, 9, 3, 6, 8];
// console.log(movements.every(move => move > 0));
// const all = everyAll.every(all => all > 0);
// console.log(all); // Satisfies all the every condition

// //seperate callBack
// const deposit = move => 0;
// console.log(movements.every(deposit));
// console.log(movements.filter(deposit));
// console.log(movements.includes(deposit));
// console.log(movements.find(deposit));
// console.log(movements.some(deposit));

//Flat() method
// const arr = [1, 2, 3, 4, 5, [6, 7, 88, 45, 87, 23]];
// console.log(arr.flat());

// //FlatMap
// const arrDeep = [1, 3, 5, [[34, 56], 72], 67];
// console.log(arrDeep.flat(2));

// console.log(accounts);
// const accountsMovements = accounts.map(acc => acc.movements);
// console.log(accountsMovements);
// const allMovements = accountsMovements.flat();
// console.log(allMovements);

// const overallBalance = allMovements.reduce((acc, curr) => acc + curr, 0);
// console.log(overallBalance);

// const total = accounts
//   .map(acc => acc.movements)
//   .flat()
//   .reduce((acc, curr) => acc + curr, 0);
// console.log(total);

// const breeds = [
//   {
//     breed: 'German Shepherd',
//     averageWeight: 32,
//     activities: ['fetch', 'swimming'],
//   },
//   {
//     breed: 'Dalmatian',
//     averageWeight: 24,
//     activities: ['running', 'fetch', 'agility'],
//   },
//   {
//     breed: 'Labrador',
//     averageWeight: 28,
//     activities: ['swimming', 'fetch'],
//   },
//   {
//     breed: 'Beagle',
//     averageWeight: 12,
//     activities: ['digging', 'fetch'],
//   },
//   {
//     breed: 'Husky',
//     averageWeight: 26,
//     activities: ['running', 'agility', 'swimming'],
//   },
//   {
//     breed: 'Bulldog',
//     averageWeight: 36,
//     activities: ['sleeping'],
//   },
//   {
//     breed: 'Poodle',
//     averageWeight: 18,
//     activities: ['agility', 'fetch'],
//   },
// ];

// Average Weight
// const huskyWeight = breeds.find(breed => breed.breed === 'Husky').averageWeight;
// console.log(huskyWeight);

// //dogBothActivities
// const dogBothActivities = breeds.find(
//   dogbreed =>
//     dogbreed.activities.includes('running') &&
//     dogbreed.activities.includes('fetch')
// );
// const dogBothActivitiesBreed = dogBothActivities.breed;
// console.log(dogBothActivitiesBreed);
// console.log(dogBothActivities);

// //AllActivities
// const allActivities = breeds.map(breed => breed.activities).flat();
// console.log(allActivities);

// //uniqueActivities
// const uniqueActivities = [...new Set(allActivities)];
// console.log(uniqueActivities);

//swimming adjacent
// const swimmingAdjacent = breeds
//   .filter(breed => breed.activities.includes('swimming'))
//   .flatMap(breed => breed.activities)
//   .filter(activity => activity !== 'swimming ');
// console.log(swimmingAdjacent);

// const swimmingAdjacentMain = [...new Set(swimmingAdjacent)];
// console.log(swimmingAdjacentMain);

//Sorting
// const owners = ['Zion', 'Derrick', 'Tony', 'Vera', 'Emma', 'Francis'];
// console.log(owners);
// console.log(owners.sort());
// console.log(owners); // Mutated because of the sort() method

// const num = [6, 9.4, 3, 1, 3, 6, 9, 32, 8, 3];
// console.log(num);
// console.log(num.sort());
// console.log(num);

// console.log(account1.movements);
// console.log(account1.movements.sort()); // sorts as though they are alphabets

//return  < 0,  A,B (keep Order)
//return  > 0,  B,A (switch order)
// const accending = account1.movements.sort((a, b) => {
//   //Acending
//   if (a > b) return 1;
//   if (b > a) return -1;
// });
// console.log(accending);

// //improved code
// const acendImproved = account1.movements.sort((a, b) => a - b);
// console.log('ImprovedAcend:', acendImproved);
// //Decending
// const decend = account1.movements.sort((a, b) => {
//   //also works with numbers

//   if (a > b) return -1;
//   if (a < b) return 1;
// });
// console.log(decend);
// //improved code
// const decendImproved = account1.movements.sort((a, b) => b - a);
// console.log('decendImproved:', decendImproved);

// Array Grouping
// console.log(account1.movements);

// const groupedMovements = Object.groupBy(account1.movements, move =>
//   move > 0 ? 'Deposits' : 'Withdrawals'
// );
// console.log(groupedMovements);

//Fill() Method
// const arr1 = [1, 2, 54, 7, 4, 4];
// arr1.fill(12, 3, 5); // USed to fill the arr from index 3 to index 5
// console.log(arr1);

// const filling = new Array(2, 5, 7, 8);
// console.log(filling);

// Filli g Empty arrays
// const arr = new Array(7);
// console.log(arr);
// arr.fill(4, 4);
// console.log(arr);

// From() Method

//Array excercises
//1.
// const bankDepositSum = accounts
//   .map(acc => acc.movements)
//   .flat()
//   .filter(acc => acc > 0)
//   .reduce((acc, curr) => acc + curr, 0);
// console.log(bankDepositSum);

//2.
// const numDposit1000 = accounts
//   .flatMap(acc => acc.movements)
//   .filter(move => move > 1000).length;

// const numDeposit2000 = accounts
//   .flatMap(acc => acc.movements)
//   .reduce((count, cur) => (cur >= 2000 ? ++count : count), 0);

// console.log(numDeposit2000);

// let a = 10;
// console.log(a++);
// console.log(a);

// let b = 12;
// console.log(++b);

// //3.
// const sums = accounts
//   .flatMap(acc => acc.movements)
//   .reduce(
//     (sums, curValue) => {
//       if (curValue > 0) sums.deposits += curValue;
//       else sums.withdrawals += curValue;
//       return sums;
//     },
//     { deposits: 0, withdrawals: 0 }
//   );
// console.log(sums);

//Timmers

 
// setTimeout(
//   (ing1, ing2) => {
//     console.log(`Made with ${ing1} and ${ing2}`);
//   },
//   5000,
//   'cheese',
//   'beef'
// );
// console.log(`waiting...`);

// const ingredients = ['Tomato', 'Cheese', 'Spinach', 'Beef'];

// const newPizzaTimer = setTimeout(
//   (ing1, ing2, ing3, ing4) => {
//     console.log(`We also have pizza made with ${ing1},${ing3},${ing3},${ing4}`);
//   },
//   2000,
//   ...ingredients
// );

// if (ingredients.includes('Beef')) clearInterval(newPizzaTimer);

//clock
setInterval(() => {
  const time = new Date();
  const hour = time.getHours(); 
  const min = time.getMinutes();
  const seconds = time.getSeconds();
  // console.log(time);
  console.log(`${hour}:${min}:${seconds}`);
}, 10000);
