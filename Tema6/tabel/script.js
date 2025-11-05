let first = document.querySelector('tbody tr:first-child');
let odd = document.querySelectorAll('tbody tr:nth-child(odd)');
let last = document.querySelector('tbody tr:last-child');


for(let item of odd) {
    item.bgColor = "pink";
}
first.bgColor = "blue";
last.bgColor = "green";