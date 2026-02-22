function calcular(){
    let preco = document.getElementById('preco').innerText;
    let qtd = document.getElementById('qtd').value;
    document.getElementById('total').innerText = preco*qtd;
}
