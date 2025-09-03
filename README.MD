<div align="center">

  <img src="./.github/assets/f1-logo.png" alt="Logo" height="200">
  <h1 align="center"><strong>🏎️ Fórmula 1 API MINIMAL</strong></h1>
  <p align="center">
	  Uma API feita com <b>Node.js</b> + <b>TypeScript</b> e <b>Fastify</b>, que lista e organiza informações sobre <b>equipes</b> e <b>pilotos da Fórmula 1</b>.
  </p>

</div>

---

# 📖 Descrição

O **Fórmula 1 API** tem como objetivo **centralizar e fornecer dados sobre a Fórmula 1**.  
Ele organiza informações sobre **equipes, pilotos, corridas e estatísticas**, permitindo fácil integração em aplicações e sites.  

---

# 🚀 Funcionalidades

- 🏁 **Listar todas as equipes** da Fórmula 1.  
- 👨‍🚀 **Listar todos os pilotos** da Fórmula 1.  
- 🔎 **Filtrar pilotos por equipe**.   

---

# ⚡ Exemplos de Uso

### 1️⃣ Endpoint: `GET /teams`

Retorna todas as equipes.

```json
[
  { "id": 1, "name": "Mercedes", "base": "Brackley, United Kingdom" },
  { "id": 2, "name": "Red Bull Racing", "base": "Milton Keynes, United Kingdom" },
  { "id": 3, "name": "Ferrari", "base": "Maranello, Italy" }
]
