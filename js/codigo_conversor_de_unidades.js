const temperatura = document.querySelector("input#valor_temperatura");
const resultado = document.querySelector("p#resultado");
const botaoConverter = document.querySelector("input#botao_converter");
botaoConverter.addEventListener("click", conversaoTemperatura);

function conversaoTemperatura() {
    const seletorTemperatura = document.querySelector('input[name="seletor_temperatura"]:checked');
    const seletorConversaoTemperatura = document.querySelector('input[name="seletor_conversao_temperatura"]:checked');

    let seletorTemperaturaSelecionado = seletorTemperatura.value;
    let seletorConversaoTemperaturaSelecionado = seletorConversaoTemperatura.value;
    let valorTemperatura = null;

    if (seletorTemperaturaSelecionado === seletorConversaoTemperaturaSelecionado) {
        alert("[ERRO!] As medidas de Temperatura não podem ser iguais");
        return;
    }

    if (temperatura.value === "") {
        alert("[ERRO!] A temperatura não pode estar vazia")
    } else {
        valorTemperatura = Number(temperatura.value);
    }
    
    resultado.textContent = "";

    const calculoConversao = converterTemperatura(valorTemperatura, seletorTemperaturaSelecionado, seletorConversaoTemperaturaSelecionado);

    function converterTemperatura(valorTemperatura, seletorTemperaturaSelecionado, seletorConversaoTemperaturaSelecionado) {
        const valorMinimoConversaoKelvin = 273.15;

        switch (`${seletorTemperaturaSelecionado} - ${seletorConversaoTemperaturaSelecionado}`) {
            case "celsius - fahrenheit":
                return ((valorTemperatura * 1.8) + 32);
            case "celsius - kelvin":
                return (valorTemperatura + 273.15);
            case "fahrenheit - celsius":
                return ((valorTemperatura - 32) / 1.8);
            case "fahrenheit - kelvin":
                return (((valorTemperatura - 32) / 1.8) + 273.15);
            case "kelvin - celsius":
               if (valorTemperatura >= valorMinimoConversaoKelvin) {
                    return (valorTemperatura - 273.15);
               } else {
                    alert("[ERRO!] A temperatura informada em Kelvin está com valor inválido para cálculo;")
                    break;
               }
            case "kelvin - fahrenheit":
                if (valorTemperatura >= valorMinimoConversaoKelvin) {
                    return (((valorTemperatura - 273.15) * 1.8) + 32);
                } else {
                    alert("[ERRO!] A temperatura informada em Kelvin está com valor inválido para cálculo");
                    break;
                }
            default:
                return null
        }
    }

    resultado.textContent = formatarResultado(calculoConversao, seletorConversaoTemperaturaSelecionado);

    function formatarResultado(valorTemperatura, medida) {
        const simbolos = {
            celsius: "°C",
            fahrenheit: "°F",
            kelvin: "K"
        };
        return `${valorTemperatura.toFixed(2)}${simbolos[medida]}`
    }
}