const express = require("express");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const session = require("express-session");

// ======================================================
// CONTROLLERS
// ======================================================

const AuthController = require("./src/controllers/AuthController");
const DashboardController = require("./src/controllers/DashboardController");

// ======================================================
// ROTAS
// ======================================================

const authRoutes = require("./src/routes/auth");
const clientesRoutes = require("./src/routes/clientes");
const produtosRoutes = require("./src/routes/produtos");
const orcamentosRoutes = require("./src/routes/orcamentos");
const ordensRoutes = require("./src/routes/ordens");
const financeiroRoutes = require("./src/routes/financeiro");

// ======================================================
// APP
// ======================================================

const app = express();

// ======================================================
// VIEW ENGINE
// ======================================================

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(expressLayouts);
app.set("layout", "layouts/main");

// ======================================================
// ARQUIVOS ESTÁTICOS
// ======================================================

app.use(express.static(path.join(__dirname, "public")));

// ======================================================
// FORMULÁRIOS
// ======================================================

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ======================================================
// SESSÃO
// ======================================================

app.use(session({

    secret: "grafcontrolerp",

    resave: false,

    saveUninitialized: false,

    cookie: {

        maxAge: 1000 * 60 * 60 * 8

    }

}));

// ======================================================
// DISPONIBILIZA USUÁRIO NAS VIEWS
// ======================================================

app.use((req, res, next) => {

    res.locals.usuario = req.session.usuario || null;

    next();

});

// ======================================================
// LOGIN
// ======================================================

app.use("/", authRoutes);

// ======================================================
// PROTEGE TODO O SISTEMA
// ======================================================

app.use(AuthController.verificarLogin);

// ======================================================
// DASHBOARD
// ======================================================

app.get("/", DashboardController.index);

// ======================================================
// MÓDULOS
// ======================================================

app.use("/clientes", clientesRoutes);

app.use("/produtos", produtosRoutes);

app.use("/orcamentos", orcamentosRoutes);

app.use("/ordens", ordensRoutes);

app.use("/financeiro", financeiroRoutes);

// ======================================================
// ERRO 404
// ======================================================

app.use((req, res) => {

    res.status(404).send("Página não encontrada.");

});

// ======================================================
// INICIAR SERVIDOR
// ======================================================

const PORT = 3000;

app.listen(PORT, () => {

    console.clear();

    console.log("========================================");
    console.log("        GRAFCONTROL ERP");
    console.log("========================================");
    console.log("");
    console.log("Servidor iniciado com sucesso.");
    console.log("");
    console.log("Acesse:");
    console.log(`http://localhost:${PORT}`);
    console.log("");
    console.log("Login:");
    console.log("Usuário: admin");
    console.log("Senha:   123456");
    console.log("");
    console.log("========================================");

});