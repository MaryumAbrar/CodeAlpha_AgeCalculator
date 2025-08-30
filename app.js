// Set max selectable date to today (fixed)
const dobInput = document.getElementById('dob');
const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, '0');
const dd = String(today.getDate()).padStart(2, '0');
dobInput.max = `${yyyy}-${mm}-${dd}`;


const errEl = document.getElementById('err');
const resEl = document.getElementById('result');
const yearsEl = document.getElementById('years');
const monthsEl = document.getElementById('months');
const daysEl = document.getElementById('days');
const summaryEl = document.getElementById('summary');


function daysInMonth(y, m){
return new Date(y, m + 1, 0).getDate();
}


function calculateAge(dobStr){
const dob = new Date(dobStr + 'T00:00:00');
const now = new Date();


if (isNaN(dob.getTime())){
throw new Error('Please select a valid date of birth.');
}
if (dob > now){
throw new Error('Date of birth cannot be in the future.');
}


let y = now.getFullYear() - dob.getFullYear();
let m = now.getMonth() - dob.getMonth();
let d = now.getDate() - dob.getDate();


if (d < 0){
const prevMonthIndex = (now.getMonth() - 1 + 12) % 12;
const prevMonthYear = prevMonthIndex === 11 ? now.getFullYear() - 1 : now.getFullYear();
d += daysInMonth(prevMonthYear, prevMonthIndex);
m -= 1;
}
if (m < 0){
m += 12;
y -= 1;
}


return { years: y, months: m, days: d };
}


function clearError(){ errEl.textContent = ''; errEl.style.display = 'none'; }
function showError(msg){ errEl.textContent = msg; errEl.style.display = 'block'; resEl.style.display = 'none'; }


function showResult({years, months, days}){
yearsEl.textContent = years;
monthsEl.textContent = months;
daysEl.textContent = days;
summaryEl.textContent = `That is approximately ${(years*12 + months).toLocaleString()} months and ${days} days.`;
resEl.style.display = 'block';
}


document.getElementById('calc').addEventListener('click', () => {
clearError();
try{
const val = dobInput.value.trim();
const age = calculateAge(val);
showResult(age);
}catch(e){
showError(e.message);
}
});


document.getElementById('reset').addEventListener('click', () => {
dobInput.value = '';
clearError();
resEl.style.display = 'none';
yearsEl.textContent = monthsEl.textContent = daysEl.textContent = '—';
summaryEl.textContent = '';
dobInput.focus();
});


dobInput.addEventListener('keydown', (e)=>{
if(e.key === 'Enter'){ document.getElementById('calc').click(); }
});