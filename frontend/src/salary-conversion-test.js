// Test salary conversion logic
const monthlyToAnnual = (monthly) => Math.round((monthly * 12) / 100000); // Convert monthly (k) to LPA
const annualToMonthly = (annual) => Math.round((annual * 100000) / 12 / 1000); // Convert LPA to monthly (k)

console.log('=== Salary Conversion Test ===');
console.log('Monthly 41k -> Annual:', monthlyToAnnual(41), 'LPA'); // Should be ~5 LPA
console.log('Monthly 83k -> Annual:', monthlyToAnnual(83), 'LPA'); // Should be ~10 LPA
console.log('Annual 5 LPA -> Monthly:', annualToMonthly(5), 'k'); // Should be ~41k
console.log('Annual 10 LPA -> Monthly:', annualToMonthly(10), 'k'); // Should be ~83k

console.log('\n=== Examples ===');
console.log('5 LPA = ₹500,000/year = ₹41,667/month ≈ ₹41k/month');
console.log('10 LPA = ₹1,000,000/year = ₹83,333/month ≈ ₹83k/month');
