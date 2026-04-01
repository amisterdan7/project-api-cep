
const InputCep = document.querySelector("#InputCep")
const Cepform = document.querySelector("#Cep-form")
const result = document.querySelector("#result")



async function buascarCep(){


    Cepform.addEventListener("submit", async function (bug) {
        bug.preventDefault();
        const cep = InputCep.value;
        result.innerHTML = `
            <div class="result-card result-card--loading">
                <p class="result-status">Buscando CEP...</p>
            </div>
        `; 
    
    
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    
        if (!response.ok){
    
            console.error("Erro ao buscar o CEP:", response.statusText);
            // throw new Error("Erro ao buscar o CEP");
        }

        const cepLimpo = cep.replace(/\D/g, ''); // Remove caracteres não numéricos
        if (cepLimpo.length !== 8){
            console.log("CEP inválido. O CEP deve conter 8 dígitos.");
            // throw new Error("CEP inválido. O CEP deve conter 8 dígitos.")
        }
    
        const data = await response.json();
        if(data.error){
            result.innerHTML = `
                <div class="result-card result-card--error">
                    <p class="result-status">CEP não encontrado.</p>
                </div>
            `;
        } 
        else {
            result.innerHTML = `
            <div class="result-card">
                <div class="result-header">
                    <span class="result-kicker">Resultado da busca</span>
                    <h2>${data.localidade} - ${data.uf}</h2>
                    <p>CEP ${data.cep}</p>
                </div>

                <div class="result-grid">
                    <div class="result-item">
                        <span class="result-label">Logradouro</span>
                        <span class="result-value">${data.logradouro || "Não informado"}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Complemento</span>
                        <span class="result-value">${data.complemento || "Não informado"}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Bairro</span>
                        <span class="result-value">${data.bairro || "Não informado"}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Cidade</span>
                        <span class="result-value">${data.localidade || "Não informado"}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Estado</span>
                        <span class="result-value">${data.uf || "Não informado"}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">CEP</span>
                        <span class="result-value">${data.cep || "Não informado"}</span>
                    </div>
                </div>
            </div>
            `;
        }
        
    } catch (error) {
        result.innerHTML = `
            <div class="result-card result-card--error">
                <p class="result-status">${error.message}</p>
            </div>
        `;
        console.error(error);
    }
    });
}

console.log("Iniciando a busca de CEP...");
buascarCep();

