function updateCountdown(){
const now=new Date();
const next=new Date();
next.setDate(now.getDate()+((7-now.getDay())%7));
next.setHours(9,0,0,0);
const diff=next-now;
document.getElementById('days').textContent=Math.floor(diff/86400000);
document.getElementById('hours').textContent=Math.floor(diff/3600000)%24;
document.getElementById('minutes').textContent=Math.floor(diff/60000)%60;
document.getElementById('seconds').textContent=Math.floor(diff/1000)%60;
}
setInterval(updateCountdown,1000);updateCountdown();
