import { formatCurrency } from "../../scripts/utils/money.js";

console.log('test suite: formatCurrency');
//Basic Test cases
//convert cents into dollars
console.log('convert cents into dollars');

if (formatCurrency(2095) === '20.95') {
  console.log('passed');
} else {
  console.log('failed');
}

//Edge Test cases
//works with zero
console.log('works with zero');

if (formatCurrency(0) === '0.00') {
  console.log('passed');
} else {
  console.log('failed');
}

//round up to the nearest cents 1
console.log('round up to the nearest cents 1');

if (formatCurrency(2000.5) === '20.01') {
  console.log('passed');
} else {
  console.log('failed');
}

//round up to the nearest cents 2
console.log('round up to the nearest cents 2');

if (formatCurrency(2000.4) === '20.00') {
  console.log('passed');
} else {
  console.log('failed');
}