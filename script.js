
const cursos = ["HTML", "Css", "Javascript", "PHP", "React", "Python"] 
// A cada interação o map recebe um elemento e um indice 
cursos.map((el,i) =>{
    alert (" O curso é " + el +  "  posição " + i )  
}) 


const converterInt1= (e) => parseInt(e) 
let num1 = ["1", "2", "3", "4"].map(converterInt1)  



console.log(num1) 


// Dobrar valores 

const converterInt= (e) => parseInt(e) 
const dobrar = (e) => e * 2
let num = ["1", "2", "3", "4"].map(dobrar)   



console.log(num) 