# Marca+ — Marco 2

## Melhorias introduzidas

- As quatro páginas usam a mesma folha de estilos, [css/style.css](css/style.css). O cabeçalho, os menus, os botões, as tabelas, os formulários e o rodapé seguem as cores do Marca+.
- O Flexbox organiza o cabeçalho e os destaques. O Grid distribui o conteúdo de Serviços e Contactos por colunas. As imagens ajustam-se ao espaço disponível e as media queries adaptam a disposição ao ecrã.
- A navegação por teclado inclui uma ligação para saltar o menu e um contorno visível no elemento com foco. As transições são desativadas quando o utilizador prefere menos movimento.
- A página Sobre nós inclui o áudio de confirmação do projeto. A página Contactos verifica o nome, o e-mail e a mensagem no navegador, sem enviar dados.
- Nos dois formulários, cada erro aparece junto do campo correspondente. O primeiro campo inválido recebe o foco e a mensagem desaparece quando o valor é corrigido.

## Onde encontrar o simulador

Abra [Serviços](servicos.html#simulador) e escolha **Simulador de orçamento**. Também pode usar **Simular orçamento** na página inicial. O ficheiro [js/script.js](js/script.js) é carregado com `defer`.

## Regras de negócio

O catálogo da Ficha 5 contém três serviços com preços de simulação.

| Código | Serviço | Preço unitário |
| --- | --- | ---: |
| C | Consulta | 250 CVE |
| P | Pedido de marcação | 150 CVE |
| D | Diagnóstico | 600 CVE |

1. Escolha um serviço e indique uma quantidade inteira de 1 a 20 por linha.
2. Cada clique em **Adicionar ao orçamento** acrescenta uma linha ao array `carrinho`, mesmo que o serviço se repita. O JavaScript atualiza a lista sem recarregar a página. Um erro mantém o orçamento anterior.
3. O subtotal de cada linha é o preço unitário multiplicado pela quantidade. A soma dos subtotais dá o total bruto.
4. Se o total bruto for igual ou superior a 1 000 CVE, o desconto é de 10% sobre todo o valor. Abaixo desse limite, o desconto é zero. O valor a pagar é o total bruto menos o desconto.

## Testes efetuados

Testes realizados no Chrome. Os valores monetários da tabela estão em CVE.

| Teste | Resultado esperado | Resultado observado | Estado |
| --- | --- | --- | --- |
| Abrir o simulador | Lista vazia e totais a zero | Bruto 0, desconto 0 e valor a pagar 0 | Passou |
| Adicionar 1 consulta pelo teclado | Aceitar o limite mínimo e cobrar 250 | Uma linha de 250, sem desconto | Passou |
| Adicionar 2 consultas e depois mais 2 | Duas linhas de 500 e desconto de 10% no limite de 1 000 | Duas linhas, bruto 1 000, desconto 100 e valor a pagar 900 | Passou |
| Adicionar 2 consultas e 1 diagnóstico | Somar 500 e 600 e descontar 110 | Bruto 1 100, desconto 110 e valor a pagar 990 | Passou |
| Testar a função de desconto com 999, 1 000 e 1 001 | Devolver 0, 100 e 100,10 | A função devolveu 0, 100 e 100,10 | Passou |
| Acrescentar 20 pedidos de marcação a um bruto de 1 000 | Aceitar o limite máximo e acrescentar 3 000 | Bruto 4 000, desconto 400 e valor a pagar 3 600 | Passou |
| Omitir o serviço ou usar o código inexistente X | Recusar a compra e focar o serviço | Aviso junto da lista e orçamento preservado | Passou |
| Deixar a quantidade vazia ou indicar −1, 0, 1,5 ou 21 | Recusar todas as entradas e manter as duas linhas anteriores | Foco na quantidade, duas linhas e valor a pagar de 900 | Passou |
| Corrigir os campos inválidos | Retirar cada aviso após a correção | Os avisos desapareceram sem nova submissão | Passou |
| Deixar os contactos vazios ou escrever apenas espaços no nome e na mensagem | Assinalar os campos em falta | Avisos junto dos campos e foco inicial no nome | Passou |
| Indicar um e-mail incompleto e depois corrigir os dados | Recusar o e-mail e confirmar os dados válidos sem envio | O e-mail recebeu o foco. Depois da correção surgiu a confirmação local, sem pedido de rede | Passou |
| Usar Tab e Enter desde o início até ao simulador | Saltar o menu, ver o foco e adicionar um serviço | Percurso concluído a 320 e 1 280 px | Passou |
| Abrir as quatro páginas em 14 larguras entre 320 e 1 440 px | Manter o conteúdo dentro do ecrã | Nenhuma página apresentou deslocamento horizontal | Passou |
| Verificar ligações internas, imagens e áudio | Encontrar os destinos e carregar os recursos | Todos os destinos existiam, as imagens carregaram e o navegador reconheceu a duração do áudio | Passou |

## Declaração de uso de IA

- **Ferramentas usadas** — Codex (OpenAI) neste marco. As fichas anteriores que serviram de base já tinham apoio do Claude (Anthropic) no CSS e do Codex no simulador.
- **Para que as usei** — Comparar o Marco 1 com as fichas, adaptar a apresentação das quatro páginas, implementar as validações, testar o site e organizar o README.
- **O que aceitei, alterei ou rejeitei** — Mantive as cores, os serviços e os preços das fichas. Adaptei o layout e o simulador para mostrar os erros e limitar a quantidade a 20. Deixei de fora os exemplos da Ficha 5 que apenas escreviam na consola.
- **Consigo explicar todo o código que entreguei** — Sim.
