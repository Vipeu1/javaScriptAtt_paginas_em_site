const express = require("express");
const path = require("path");
const app = express();

app.get("/", function(req, res){
    res.send('<h1 style = "background-color:#ff0000">Bem-Vindo</h1>')
})

app.get("/mensagem/:texto", function(req, res){
    res.send("<h1>mensagem: </h1><hr>"+
        "<h2>texto: "+req.params.texto+"</h2>"
    )
})

app.get("/dobro/:numero", function(req, res){
    let n = parseFloat(req.params.numero)
    let y = n*2
    res.send("<h1> dobro numero : </h1><hr>"+
        `<h2> mensagem: ${y}</h2>`
    )    
})

app.get("/idade/:anoNascimento", function(req, res){
    let n = parseInt(req.params.anoNascimento)
    let y = new Date().getFullYear();
    let z = y - n;
    res.send("<h1> Data nasimento </h1>"+
        `<h2>Ano: ${z}</h2>`
    )
})

app.get("/saudacao/:nome/:periodo", function(req, res){
    if(req.params.periodo.toLowerCase() == "dia"){
        res.send("<h1>Bom "+req.params.periodo+", "+req.params.nome+"</h1>")
    }else{
        res.send("<h1>Boa "+req.params.periodo+", "+req.params.nome+"</h1>")
    }
})

app.get("/tabuada/:numero",function(req,res){
    let n = parseFloat(req.params.numero);
    let tabuada = "<br>"
    for(let i=1;i<=10;i++){
        tabuada += n + "x"+i+"="+n*i+"<br>"
    }
    res.send("<h1> tabuada: "+tabuada+"</h1>")
})

app.get("/usuario/:nome/:idade/:cidade", function(req, res){
    res.send("<h1> Usuário: </h1><hr>"+
        "<h2>Nome: "+req.params.nome+"</h2>"+
        "<h2>Idade: "+req.params.idade+"</h2>"+
        "<h2>Cidade: "+req.params.cidade+"</h2>"
    )
})

app.get("/media/:n1/:n2/:n3", function(req, res){
    let media = (parseFloat(req.params.n1) + parseFloat(req.params.n2) + parseFloat(req.params.n3)) / 3
    if (media >= 7) {
        op = "Aprovado"
    } 
    if (media >= 3 && media < 7) {
        op = "Recuperação"
    }
    if (media < 3) {
        op = "Reprovado"
    }
    res.send("<h1>Media: </h1><hr>"+
        "<h2>N1: "+req.params.n1+"</h2>"+
        "<h2>N2: "+req.params.n2+"</h2>"+
        "<h2>N3: "+req.params.n3+"</h2>"
        +"<h2>Média: "+media.toFixed(2)+"</h2>"
        +"<h2>Situação: "+op+"</h2>"
    )
    
})

app.get("/arquivo", (req, res) => {
    res.sendFile(path.join(__dirname, "pagina.html"))
})

app.get("/aleatorio", function(req, res){
    let n = Math.random() * 100;
    let inteiro = Math.floor(n)
    res.send("<h1> °-° : </h1><hr>"+
        `<h2> Numero aleatorio: ${inteiro}</h2>`
    )    
})

app.listen(8081, function(){
    console.log("servidor rodando em localhost:");
    
})




//http://localhost:8081
//npm install express **Comando pra inicializar o express do node.js
//node Nome:(ponto.js) **Comando pra rodar o arquivo no node.js
//inicializar o local host: npm --watch Nome:(ponto.js)