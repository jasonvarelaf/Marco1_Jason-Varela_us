# Marco 1 — Planeamento do projeto: Marca+

## 1. Identificação

- **Aluno:** Jason Almeida Varela
- **Negócio/serviço:** Marca+ — plataforma de marcação de consultas online
- **Tema:** Aplicação web para marcação de consultas à distância, pensada para clínicas e consultórios em Cabo Verde (exemplo de aplicação: a clínica *Ginocare*)

## 2. Descrição do negócio

O Marca+ é uma proposta de aplicação web pensada para clínicas em Cabo Verde que querem organizar os seus atendimentos e simplificar a marcação de consultas. Através do site, os pacientes podem consultar os horários disponíveis de uma clínica, pedir uma marcação e acompanhar a confirmação sem se deslocarem até ao local. Para os funcionários, a aplicação permite definir os horários de atendimento, rever os pedidos recebidos e organizar a agenda do dia. O serviço destina-se sobretudo a clínicas de pequena e média dimensão — consultórios médicos, de especialidade ou de bem-estar — que ainda gerem as marcações por telefone ou presencialmente.

## 3. Público-alvo

- **Pacientes** que procuram marcar uma consulta sem precisar de telefonar ou deslocar-se à clínica.
- **Funcionários e profissionais de clínicas** que precisam de gerir a agenda diária de atendimentos.

## 4. Objetivos do site

1. Dar a conhecer o projeto Marca+ e o problema que resolve.
2. Explicar aos pacientes como pedir uma marcação e aos funcionários como gerir a agenda da clínica.
3. Facilitar o contacto com o autor do projeto para dúvidas ou sugestões.

## 5. Requisitos funcionais

| # | Requisito | Página |
|---|---|---|
| 1 | Apresentar o conceito do Marca+ e os três destaques principais | `index.html` |
| 2 | Mostrar a história, a missão, a visão e os valores do projeto | `sobre.html` |
| 3 | Disponibilizar um exemplo sonoro da confirmação de consulta | `sobre.html` |
| 4 | Explicar o processo de marcação de consulta para pacientes | `servicos.html` |
| 5 | Explicar a gestão da agenda para clínicas/funcionários | `servicos.html` |
| 6 | Apresentar, numa tabela, os serviços previstos por tipo de utilizador | `servicos.html` |
| 7 | Disponibilizar os contactos do autor e o horário institucional | `contactos.html` |
| 8 | Permitir o envio de uma mensagem através de um formulário de contacto | `contactos.html` |

## 6. Requisitos não funcionais

1. O site deve ser legível tanto em ecrãs de telemóvel como de computador.
2. A navegação deve ser possível apenas com o teclado (acessibilidade).
3. As páginas devem carregar sem erros de validação HTML/CSS nem erros 404.
4. As imagens e outros ficheiros usados devem ser próprios ou de uso livre, mantendo o site leve.

## 7. Mapa do site

```
Início (index.html)
 ├── Sobre nós (sobre.html)
 ├── Serviços (servicos.html)
 │     ├── #pacientes
 │     ├── #clinicas
 │     └── #servicos
 └── Contactos (contactos.html)
```

O menu principal (Início · Sobre nós · Serviços · Contactos) está presente e é igual nas quatro páginas; em Serviços existe ainda um menu secundário vertical que liga às três secções da própria página.

## 8. Conteúdos previstos

| Página | Textos | Imagens | Áudio/vídeo | Tabela | Formulário |
|---|---|---|---|---|---|
| Início | Apresentação do projeto e das três funções principais | 3 imagens (capturas do protótipo), com `alt` descritivo | — | — | — |
| Sobre nós | História, missão e visão, valores | — | Ficheiro áudio de confirmação de consulta | — | — |
| Serviços | Processo de marcação (lista numerada) e de gestão da agenda (lista) | — | — | Serviços previstos por tipo de utilizador | — |
| Contactos | Dados de contacto do autor e horário institucional | — | — | Horário de atendimento | Formulário de contacto (nome, e-mail, mensagem) |

## 9. Declaração de uso de IA

- **Ferramenta(s) usada(s):** Claude (Anthropic).
- **Para que a usei:** apoio na organização do documento de planeamento (README), na estruturação semântica do HTML de base das quatro páginas e na criação dos esboços em SVG a partir do conteúdo já existente do projeto.
- **O que aceitei, alterei ou rejeitei:** aceitei a estrutura geral das secções do README e do HTML; vou rever e ajustar os textos e os requisitos antes da entrega, para refletirem exatamente o que decidi para o projeto.
- **Consigo explicar todo o código que entreguei:** sim.
