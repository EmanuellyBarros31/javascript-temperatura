var temperatura= Number (prompt("digite a temperatura"))
if (temperatura >0 && temperatura<15) {
    alert("frio")
} else if ( temperatura>= 15 &&  temperatura<= 25) {
    alert("agradavel")
}else if (temperatura >=26 && temperatura <=35) {
    alert("quente")
}else if (temperatura >=35 && temperatura <=60)
    {
    alert("muito quente")
}else
{alert ("temperatura invalida")}