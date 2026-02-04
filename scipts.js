/**
 * -----------------------------------------------------------------------------------
 * STRING MANIPULATION FUNCTIONS
 *------------------------------------------------------------------------------------
 */

// FUNCTION TO REVERSE A STRING
function reverseString(str) {
  var reversedStr = "";
  for (i = str.length - 1; i >= 0; i--) {
    reversedStr = reversedStr + str[i];
  }
  return reversedStr;
}

// COUNT CHARACTERS IN A STRING
function countCharacters(str) {
  var count = 0;
  for (var i = 0; i < str.length; i++) {
    count++;
  }
  return `Numbers of characters : ${count}.`;
}

//CAPITALIZE THE FIRST LETTER OF EACH WORD IN A SENTENCE
function capitalise(sentence) {
  var words = sentence.split(" ");
  var capitalisedWords = [];
  for (var i = 0; i < words.length; i++) {
    capitalisedWords[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  return capitalisedWords.join(" ");
}

/**
 * -----------------------------------------------------------------------------------
 * ARRAY FUNCTIONS
 *------------------------------------------------------------------------------------
 */

// FUNCTION TO FIND THE MAXIMUM AND MINIMUM VALUES IN AN ARRAY
function findMaxAndMin(arr) {
  var max = arr[0];
  var min = arr[0];
  for (var i = 0; i < arr.length; i++) {
    if (max === undefined || arr[i] > max) {
      max = arr[i];
    }
    if (min === undefined || arr[i] < min) {
      min = arr[i];
    }
  }
  return `Max: ${max}, Min: ${min}`;
}

//FUNCTION TO CALCULATE THE SUM OF ALL NUMBERS IN AN ARRAY
function sumArray(arr) {
  var sum = 0;
  for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return `Sum of all numbers in the array: ${sum}.`;
}

//FUNCTION TO FILTER OUT ELEMENTS IN AN ARRAY THAT ARE LESS THAN A SPECIFIED VALUE
function filterArray(arr, value) {
  var filteredArr = [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] <= value) {
      filteredArr.push(arr[i]);
    }
  }
  return filteredArr;
}

/**
 * -----------------------------------------------------------------------------------
 * ARRAY FUNCTIONS
 *------------------------------------------------------------------------------------
 */

//CALCULATE THE FACTORIAL OF A NUMBER
function factorial(num) {
  if (num === 0 || num === 1) {
    return 1;
  } else {
    return num * factorial(num - 1);
  }
}

//CHECK IF A NUMBER IS PRIME
function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  for (var i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

//GENERATE THE FIBONACCI SEQUENCE UP TO A SPECIFIED NUMBER
function fibonacci(n) {
  var sequence = [];
  var a = 0,
    b = 1;
  while (a <= n) {
    sequence.push(a);
    var temp = a;
    a = b;
    b = temp + b;
  }
  return sequence;
}
