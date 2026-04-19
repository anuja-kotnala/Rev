const btn=document.querySelector("#B1");
btn.onclick = ()=>alert("Hi there");

const btn2=document.querySelector("#B2");
btn2.addEventListener("click", ()=>{
    alert("hello there");
})

const container=document.querySelector("#container");

const content=document.createElement("div");
content.classList.add("content");
content.textContent="This is the text-content!!";

container.appendChild(content);

const para=document.createElement("p");
para.classList.add("para");
para.style.color='red';
para.textContent="Hey I am red";
container.appendChild(para);

const heading=document.createElement("h3");
heading.classList.add("heading");
heading.style.color='blue';
heading.textContent="I am blue in H3";
container.appendChild(heading);


const box=document.createElement("div");
box.classList.add("box");
box.style.backgroundColor="pink";
box.style.borderColor='black';

const para2=document.createElement("p");
para2.classList.add("para2");
para2.textContent="I am inside div";
box.appendChild(para2);

const head2=document.createElement("h1");
head2.classList.add("head2");
head2.style.color='yellow';
head2.textContent="ME TOO !!";
box.appendChild(head2);

container.appendChild(box);


