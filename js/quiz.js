console.log('===== ნაწილი 1 =====');

const q1 = '9' + 1;
const q2 = '9' - 1;
const q3 = '3' * '3';
const q4 = 9 / '3';
const q5 = 'ცხრა' - 1;
const q6 = 1 + 2 + '9';
const q7 = '9' + 1 + 2;
const q8 = true + 9;
const q9 = null + 9;
const q10 = undefined + 9;

console.log('1)', q1, typeof q1);
console.log('2)', q2, typeof q2);
console.log('3)', q3, typeof q3);
console.log('4)', q4, typeof q4);
console.log('5)', q5, typeof q5);
console.log('6)', q6, typeof q6);
console.log('7)', q7, typeof q7);
console.log('8)', q8, typeof q8);
console.log('9)', q9, typeof q9);
console.log('10)', q10, typeof q10);

console.log('===== ნაწილი 2 =====');

const answer1 = prompt("რას დააბრუნებს '6' + 2 ?");
console.log('კითხვა 1 — შენი პასუხი: ' + answer1 + ' | სწორი: ' + ('6' + 2));

const answer2 = prompt("რას დააბრუნებს '6' - 2 ?");
console.log('კითხვა 2 — შენი პასუხი: ' + answer2 + ' | სწორი: ' + ('6' - 2));

const answer3 = prompt("რას დააბრუნებს '6' * '2' ?");
console.log('კითხვა 3 — შენი პასუხი: ' + answer3 + ' | სწორი: ' + ('6' * '2'));

console.log('===== ნაწილი 3 =====');

const tripKmText = '120';
const extraKmText = '15';
const totalKm = Number(tripKmText) + Number(extraKmText);
console.log('სულ კილომეტრი:', totalKm, typeof totalKm);

alert('ვიქტორინა დასრულდა! პასუხები Console-ში შეამოწმე.');