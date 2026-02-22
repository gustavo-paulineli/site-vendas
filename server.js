const express = require('express');
        preco: 450,
        descricao
         "Criação de APIs e aplicações web.",
        carga 
        "50h",
        instrutor
         "Marina Souza",
        nivel
         "Intermediário",
        vagas
         25
    }
];

// Middleware de autenticação
function auth(req,res,next){
    if(req.session.logado) next();
    else res.redirect('/login');
}

// Login
app.get('/login',(req,res)=>{
    res.sendFile(path.join(__dirname,'views/login.html'));
});

app.post('/login',(req,res)=>{
    const {email,senha} = req.body;
    if(email===USER.email && senha===USER.senha){
        req.session.logado=true;
        res.redirect('/');
    } else {
        res.send("Login inválido");
    }
});

// Página inicial
app.get('/',auth,(req,res)=>{
    let html = `<!DOCTYPE html><html><head>
    <link rel="stylesheet" href="/style.css"></head><body>
    <h1>Cursos Disponíveis</h1><div class="grid">`;

    cursos.forEach(c=>{
        html+=`
        <div class="card">
            <h2>${c.nome}</h2>
            <p>Início: ${c.inicio}</p>
            <p>Duração: ${c.duracao}</p>
            <p>Preço: R$ ${c.preco}</p>
            <a href="/curso/${c.id}">Ver detalhes</a>
        </div>`;
    });

    html+=`</div></body></html>`;
    res.send(html);
});

// Página detalhe
app.get('/curso/:id',auth,(req,res)=>{
    const curso = cursos.find(c=>c.id==req.params.id);
    if(!curso) return res.send("Curso não encontrado");

    let html = `<!DOCTYPE html><html><head>
    <link rel="stylesheet" href="/style.css">
    <script src="/script.js"></script>
    </head><body>

    <h1>${curso.nome}</h1>
    <p>${curso.descricao}</p>
    <p>Instrutor: ${curso.instrutor}</p>
    <p>Nível: ${curso.nivel}</p>
    <p>Carga horária: ${curso.carga}</p>
    <p>Preço unitário: R$ <span id="preco">${curso.preco}</span></p>

    <p>Quantidade: <input type="number" id="qtd" value="1" min="1" max="${curso.vagas}" onchange="calcular()"></p>
    <h3>Total: R$ <span id="total">${curso.preco}</span></h3>

    <a href="/">Voltar</a>
    </body></html>`;

    res.send(html);
});

app.listen(3000,()=>console.log("Servidor rodando em http://localhost:3000"));
