/*
Codes couleurs

jaune: #efec4f;
orange: #eca45c;
rouge: #e85b69;
violet: #956caf;
bleu: #427cf5;
vert: #4cee7e;
noir: #020e13;

*/

function grid1()
{
 let grille1 = document.querySelectorAll(".grid:first-child div")
 grille1.forEach(caseElement =>{

 caseElement.style.backgroundColor = "#020e13";
});
}

function grid2()
{
let grille2 = document.querySelectorAll(".grid:nth-child(2) div");
grille2.forEach((caseElement, index) =>{
   if(index % 2 === 0){
    caseElement.style.backgroundColor = "#4cee7e";
   } else {
    caseElement.style.backgroundColor = "#efec4f";
   }
})
}

function grid3()
{
let grille3 = document.querySelectorAll(".grid:nth-of-type(3) div");
grille3[0].style.backgroundColor = "#e85b69";
grille3[1].style.backgroundColor = "#eca45c";
grille3[2].style.backgroundColor = "#efec4f";
grille3[3].style.backgroundColor = "#4cee7e";
grille3[4].style.backgroundColor = "#427cf5";
grille3[5].style.backgroundColor = "#956caf";
}


function grid4()
{
let grille4 = document.querySelectorAll(".grid:nth-of-type(4) div");
grille4.forEach(caseElement =>{
    caseElement.style.backgroundColor = "#020e13";
});
grille4[4].style.backgroundColor = "#4cee7e"
}

function grid5()
{
let grille5 = document.querySelectorAll(".grid:nth-of-type(5) div");
grille5.forEach((caseElement, index) =>{
     if(index >= 0 && index <= 2){
        caseElement.style.backgroundColor = "#427cf5"
     }
     
})
grille5[3].style.backgroundColor ="#956caf";
grille5[4].style.backgroundColor ="#e85b69";
grille5[5].style.backgroundColor ="#956caf";
grille5[6].style.backgroundColor ="#eca45c";
grille5[7].style.backgroundColor ="#efec4f";
grille5[8].style.backgroundColor ="#eca45c";
}

function grid6()
{
    const bleuviolet = "linear-gradient(to bottom, #956caf , #427cf5)";
    const vertjaune = "linear-gradient(to bottom, #4cee7e , #efec4f)";
    const orangerouge ="linear-gradient(to bottom, #eca45c , #e85b69)";

let grille6 = document.querySelectorAll(".grid:nth-of-type(6) div");
grille6.forEach((caseElement, index) => {
    if(index >= 0 && index <= 2){
        caseElement.style.backgroundImage = bleuviolet
    } else if(index >= 3 && index <= 5) {
        caseElement.style.backgroundImage = vertjaune
    } else {
        caseElement.style.backgroundImage = orangerouge
    }
})
}

grid1();
grid2();
grid3();
grid4();
grid5();
grid6();