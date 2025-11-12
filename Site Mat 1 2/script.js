// ======== FORMULÁRIO DE CURRÍCULO ========
document.getElementById("cvForm").addEventListener("submit", (e) => {
  e.preventDefault();
  
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const area = document.getElementById("area").value;
  const experiencia = document.getElementById("experiencia").value.trim();
  const link = document.getElementById("link").value.trim();
  const arquivo = document.getElementById("curriculo").files[0];
  const statusCV = document.getElementById("statusCV");

  if(!arquivo || arquivo.type !== "application/pdf") {
    statusCV.textContent = "❌ Anexe um arquivo PDF válido!";
    statusCV.className = "error";
    return;
  }

  // Cria objeto do currículo
  const dados = {
    nome,
    email,
    area,
    experiencia,
    link,
    arquivoNome: arquivo.name,
    data: new Date().toLocaleString()
  };

  // Salva no localStorage (opcional, para histórico local)
  let curriculos = JSON.parse(localStorage.getItem("curriculos")) || [];
  curriculos.push(dados);
  localStorage.setItem("curriculos", JSON.stringify(curriculos));

  statusCV.textContent = "✅ Currículo enviado com sucesso!";
  statusCV.className = "success";

  document.getElementById("cvForm").reset();
});
