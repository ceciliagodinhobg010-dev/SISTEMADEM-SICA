import express from "express";
const app = express();
const PORT = 3000;
// Configura o EJS como motor de views
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
// pasta onde ficam os arquivos .ejs
app.set("views", "./views"); 
//Liberar acesso a pasta public
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use(express.static(__dirname + '/public'))



app.get("/", (req, res) => {
  res.render("index");
});

app.get("/artista", (req, res) => {
  res.render("artista");
});

app.get("/artista/novo", (req, res) => {
  res.render("artistaNovo");
});

app.post("/artista/novo", (req, res) => {
    const { nome, pais, anoInicio } = req.body;
  res.render("artistaOk", {nome, pais, anoInicio});
});

app.get("/artista/:detalhe", (req, res) => {
  const parametro = req.params.detalhe;
  let nome, pais, anoInicio, musica1, musica2;
  switch (parametro) {
    case "PadreZezinho":
      nome = "Padre Zezinho";
      pais = "Brasil";
      anoInicio = "1967";
      musica1 = "Um Certo Galileu";
      musica2 = "Maria de Nazaré";
      break;
    case "PadreMarcelo":
        nome = "Padre Marcelo Rossi";
        pais = "Brasil";
        anoInicio = "1998";
        musica1 = "Anjos de Resgate";
        musica2 = "Sabor de Mel";
        break;
    case "FreiGilson":
        nome = "Frei Gilson";
        pais = "Brasil";
        anoInicio = "2000";
        musica1 = "Tu És o Centro";
        musica2 = "Oração de São Francisco";
        break;
    default:
        nome = "errou o parâmetro";
        pais = "";
        anoInicio = "";
        break;  
    }
  res.render("artistaDetalhe", { nome, pais, anoInicio, musica1, musica2 });
});

app.get("/musica", (req, res) => {
  res.render("musica");
});

app.get("/musica/nova", (req, res) => {
  res.render("musicaNova");
});

app.post("/musica/nova", (req, res) => {
    const { nome, artista} = req.body;
  res.render("musicaOk", {nome, artista});
});

app.get("/musica/:detalhe", (req, res) => {
  const parametro = req.params.detalhe;
  let nome, artista;
  switch (parametro) {
    case "Galileu":
      artista = "Padre Zezinho";
      nome = "Um Certo Galileu";
      break;
    case "Centro":
        nome = "Tu És o Centro";
        artista = "Frei Gilson";
        break;
    default:
        nome = "errou o parâmetro";
        artista = "";
        anoInicio = "";
        break;  
    }
  res.render("musicaDetalhe", { nome, artista});
});


app.listen(PORT, ()=>{
 console.log(
    `Servidor rodando em http://localhost:${PORT}`)
});