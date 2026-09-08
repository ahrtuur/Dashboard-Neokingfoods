
# NeoKing Foods — Dashboard TV Global

Painel interno, pensado para exibição em TV, com horários mundiais, feriados, cotações de moedas e comemoração de aniversários da equipe da NeoKing Foods.

## Funcionalidades

- **Relógio mundial** — horário e dia da semana em tempo real para múltiplos países: Brasil, China, Gana, Argentina, Dubai, Estados Unidos, Chile, Alemanha e México
- **Próximos feriados** — busca os próximos feriados públicos de cada país via [Nager.Date API](https://date.nager.at/), com tradução dos nomes para português
- **Cotações em tempo real** — dólar (USD/BRL), euro (EUR/BRL) e euro/dólar (EUR/USD), atualizadas a cada 30 segundos via [AwesomeAPI Economia](https://docs.awesomeapi.com.br/api-de-moedas)
- **Painel de aniversários** — exibe automaticamente uma mensagem de felicitação em tela cheia para aniversariantes do dia, das 12h00 às 12h07

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (vanilla)
- [Font Awesome](https://fontawesome.com/) e [flag-icon-css](https://github.com/lipis/flag-icons) via CDN
- APIs externas: WorldTimeAPI (sincronização de horário), Nager.Date (feriados) e AwesomeAPI (cotações)

## Como executar

Projeto estático, sem dependências ou build:

1. Clone o repositório
   ```bash
   git clone https://github.com/ahrtuur/Dashboard-Neokingfoods.git
   ```
2. Abra o arquivo `dashboard.html` diretamente no navegador (é necessária conexão com a internet, pois os dados de horário, feriados e cotações são buscados de APIs externas).

## Estrutura

```
Dashboard-Neokingfoods/
├── dashboard.html         # Estrutura da página
├── script.js               # Lógica do relógio, feriados, cotações e aniversários
└── style_dashboard.css      # Estilos do painel
```

## Personalização

A lista de países (`countries`) e de aniversariantes (`employeeBirthdays`) está definida diretamente em `script.js` e pode ser editada conforme a equipe muda.

## Status

Painel interno em uso para exibição contínua em TV corporativa.
