class Sensor {

    constructor(nome, tipo, valor) {

        this.nome = nome;
        this.tipo = tipo;
        this.valor = valor;

        this.status = this.calcularStatus();
    }

    calcularStatus() {

        if (this.tipo === "Temperatura") {

            if (this.valor > 50) {
                return "CRÍTICO";
            }

            return "NORMAL";
        }

        if (this.tipo === "Pressão") {

            if (this.valor > 100) {
                return "CRÍTICO";
            }

            return "NORMAL";
        }

        return "NORMAL";
    }
}

// ELEMENTOS DO HTML
const nome = document.getElementById("nome");
const tipo = document.getElementById("tipo");
const valor = document.getElementById("valor");
const btnAdicionar = document.getElementById("btnAdicionar");

const cards = document.getElementById("cards");

const total = document.getElementById("total");
const criticos = document.getElementById("criticos");
const media = document.getElementById("media");

// LOCAL STORAGE
let sensores =
    JSON.parse(localStorage.getItem("sensores")) || [];

let grafico;

// EVENTO KEYUP
nome.addEventListener("keyup", () => {

    nome.value = nome.value.toUpperCase();

});

// EVENTO BLUR
valor.addEventListener("blur", () => {

    if (valor.value < 0) {

        alert("Digite um valor válido.");

        valor.value = "";
    }

});

// EVENTO CLICK
btnAdicionar.onclick = () => {

    const nomeSensor =
        nome.value.trim().toUpperCase();

    const valorSensor =
        Number(valor.value);

    if (nomeSensor === "" || valor.value === "") {

        alert("Preencha todos os campos.");

        return;
    }

    const sensor = new Sensor(
        nomeSensor,
        tipo.value,
        valorSensor
    );

    sensores.push(sensor);

    localStorage.setItem(
        "sensores",
        JSON.stringify(sensores)
    );

    renderizar();

    nome.value = "";
    valor.value = "";
};

// MÉDIA
function calcularMedia() {

    if (sensores.length === 0) {
        return 0;
    }

    const soma = sensores.reduce(
        (acumulador, sensor) =>
            acumulador + sensor.valor,
        0
    );

    return (
        soma / sensores.length
    ).toFixed(2);
}

// FILTRO DE CRÍTICOS
function obterCriticos() {

    return sensores.filter(
        sensor => sensor.status === "CRÍTICO"
    );
}

// RENDERIZAÇÃO DOS CARDS
function renderizar() {

    cards.innerHTML = "";

    sensores.forEach(sensor => {

        cards.innerHTML += `

        <div class="card ${
            sensor.status === "CRÍTICO"
                ? "critico"
                : "normal"
        }">

            <h3>📡 ${sensor.nome}</h3>

            <p><strong>Tipo:</strong> ${sensor.tipo}</p>

            <p><strong>Valor:</strong> ${sensor.valor}</p>

            <p class="${
                sensor.status === "CRÍTICO"
                    ? "status-critico"
                    : "status-normal"
            }">

                ${sensor.status}

            </p>

        </div>

        `;
    });

    total.textContent =
        sensores.length;

    criticos.textContent =
        obterCriticos().length;

    media.textContent =
        calcularMedia();

    atualizarGrafico();
}

// GRÁFICO
function atualizarGrafico() {

    const ctx =
        document.getElementById("grafico");

    if (grafico) {
        grafico.destroy();
    }

    grafico = new Chart(ctx, {

        type: "bar",

        data: {

            labels: sensores.map(
                sensor => sensor.nome
            ),

            datasets: [{
                label: "Valor dos Sensores",

                data: sensores.map(
                    sensor => sensor.valor
                ),

                backgroundColor: [
                    "#3b82f6",
                    "#06b6d4",
                    "#10b981",
                    "#f97316",
                    "#8b5cf6",
                    "#ef4444"
                ]
            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    labels: {
                        color: "#000"
                    }
                }
            },

            scales: {

                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// INICIALIZAÇÃO
renderizar();