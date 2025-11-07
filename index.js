const express = require('express');
const app = express();
app.use(express.json());

const livros = [
    { id: 1, titulo: 'Sei lá', autor: 'Virgulino', genero: 'Terror', anoPublicacao: '2025' },
    { id: 2, titulo: 'O joão que mora bem ali', autor: 'Dono barriga grande', genero: 'Suspense', anoPublicacao: '1548' },
    { id: 3, titulo: 'Quem sabe do seu segredo', autor: 'Faraó dos Bitcoins', genero: 'Ação', anoPublicacao: '2018' }
];

app.get('/', (req, res) => {
    res.send("A API está funcionando!");
});

// 📚 Listar todos os livros
app.get('/livros', (req, res) => {
    res.json(livros);
});

// 🔍 Buscar por ID
app.get('/livros/:id', (req, res) => {
    const id_ = Number(req.params.id);

    // Se o ID não for número, erro 400
    if (isNaN(id_)) {
        return res.status(400).json({ erro: "ID inválido. Deve ser um número." });
    }

    const id_Livro = livros.find(l => l.id === id_);
    if (!id_Livro) {
        return res.status(404).json({ erro: "Livro não encontrado." });
    }

    res.json(id_Livro);
});

// 🎭 Buscar por gênero
app.get('/livros/genero/:genero', (req, res) => {
    const genero_ = req.params.genero;

    // Se o gênero não for informado, erro 400
    if (!genero_) {
        return res.status(400).json({ erro: "Gênero não informado." });
    }

    const genero_Livro = livros.filter(g => g.genero.toLowerCase().includes(genero_.toLowerCase()));
    if (genero_Livro.length === 0) {
        return res.status(404).json({ erro: "Nenhum livro encontrado com esse gênero." });
    }

    res.json(genero_Livro);
});

// ✍️ Buscar por autor
app.get('/livros/autor/:autor', (req, res) => {
    const autor_ = req.params.autor;

    // Se o autor não for informado, erro 400
    if (!autor_) {
        return res.status(400).json({ erro: "Autor não informado." });
    }

    const autor_Livro = livros.filter(l => l.autor.toLowerCase().includes(autor_.toLowerCase()));
    if (autor_Livro.length === 0) {
        return res.status(404).json({ erro: "Nenhum livro encontrado com esse autor." });
    }

    res.json(autor_Livro);
});

const PORT = process.env.PORT || 9090;
app.listen(PORT, () => {
    const data = new Date();
    console.log(`O servidor está rodando na porta ${PORT} - ${data}`);
});

