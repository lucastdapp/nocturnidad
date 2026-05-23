function calcular() {
    // Obtener el valor de total de noches
    const totalNoches = parseFloat(document.getElementById('totalNoches').value);

    // Calcular horas al 100%
    const horas100 = totalNoches * 2;
    document.getElementById('horas100').value = horas100;

    // Calcular horas simples
    const hsSimples = Math.floor((totalNoches * 56) / 60);
    document.getElementById('hsSimples').value = hsSimples;

    // Calcular minutos simples
    const resultadoDivision = (totalNoches * 56) / 60;
    const decimales = resultadoDivision - Math.floor(resultadoDivision);
    const minutosSimples = Math.floor(decimales * 60);
    document.getElementById('minutosSimples').value = minutosSimples;
}