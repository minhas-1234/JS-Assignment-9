// Task 1: Add Two Numbers
function add(a, b) {
  return a + b;
}
console.log("Task 1:", add(3, 5)); // 8

// Task 2: Check Even or Odd
function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
console.log("Task 2:", checkEvenOdd(7)); // Odd

// Task 3: Celsius to Fahrenheit
function celsiusToFahrenheit(c) {
  return c * 1.8 + 32;
}
console.log("Task 3:", celsiusToFahrenheit(0)); // 32

// Task 4: Return Full Name
function fullName(first, last) {
  return first + " " + last;
}
console.log("Task 4:", fullName("Ali", "Khan")); // Ali Khan

// Task 5: Square a Number
function square(num) {
  return num * num;
}
console.log("Task 5:", square(4)); // 16

// Task 6: Count Vowels
function countVowels(str) {
  let count = 0;
  let word = str.toLowerCase();
  for (let i = 0; i < word.length; i++) {
    if (word[i] === "a" || word[i] === "e" || word[i] === "i" || word[i] === "o" || word[i] === "u") {
      count++;
    }
  }
  return count;
}
console.log("Task 6:", countVowels("Hello")); // 2

// Task 7: Find Maximum of Three Numbers
function findMax(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}
console.log("Task 7:", findMax(3, 9, 5)); // 9

// Task 8: Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log("Task 8:", reverseString("abc")); // cba

// Task 9: Palindrome Check
function isPalindrome(str) {
  let word = str.toLowerCase();
  let reversed = word.split("").reverse().join("");
  return word === reversed;
}
console.log("Task 9:", isPalindrome("Madam")); // true

// Task 10: Factorial
function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result = result * i;
  }
  return result;
}
console.log("Task 10:", factorial(5)); // 120

// Task 11: Largest Number in Array
function largestInArray(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log("Task 11:", largestInArray([3, 9, 5, 7])); // 9

// Task 12: Return Even Numbers Only
function evenNumbers(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      result.push(arr[i]);
    }
  }
  return result;
}
console.log("Task 12:", evenNumbers([1, 2, 3, 4])); // [2, 4]

// Task 13: Sum of Array Numbers
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum;
}
console.log("Task 13:", sumArray([1, 2, 3])); // 6

// Task 13 (Discount): Calculate Discount Price
function discountPrice(price, discount) {
  let discountAmount = price * discount / 100;
  return price - discountAmount;
}
console.log("Task 13 Discount:", discountPrice(100, 20)); // 80

// Task 14: Generate 4-Digit OTP
function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000);
}
console.log("Task 14 OTP:", generateOTP());

// Task 15: Count Words in a Sentence
function countWords(sentence) {
  let clean = sentence.trim();
  if (clean === "") {
    return 0;
  }
  return clean.split(" ").length;
}
console.log("Task 15:", countWords(" Hello world ")); // 2

// Task 16: Student Grade Calculator
function getGrade(marks) {
  if (marks >= 90) {
    return "A";
  } else if (marks >= 75) {
    return "B";
  } else if (marks >= 50) {
    return "C";
  } else {
    return "Fail";
  }
}
console.log("Task 16:", getGrade(85)); // B

// Task 17: Voting Eligibility
function canVote(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}
console.log("Task 17:", canVote(17)); // Not Eligible