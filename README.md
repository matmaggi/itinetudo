# Itinetudo

Planejador de viagens que roda inteiro no navegador. Você informa o destino, escolhe os lugares pelas fotos e recebe um roteiro dia a dia, com horários, mapa e deslocamentos.

**[Abrir o Itinetudo](https://SEU-USUARIO.github.io/itinetudo/)**

É um único arquivo HTML: não tem servidor, cadastro nem instalação.

## O que ele faz

**Escolher lugares**
- Busca atrações perto do destino, de acordo com os seus interesses.
- Mostra fotos reais e a posição de cada lugar no mapa.
- Você decide entre "Passar" e "Quero ir" com botões, teclado ou arrastando o cartão.

**Montar o roteiro**
- Divide os lugares entre os dias por distância, horário de funcionamento e período preferido.
- Permite otimizar a rota inteira ou só um dia, fixar um lugar em um dia, refazer tudo do zero e desfazer.
- Calcula trajetos a pé, de carro ou de transporte público.
- Reserva horário para almoço e jantar e sugere restaurantes por perto.
- Aceita hotel ou outro ponto de saída e de chegada, notas e tempo de visita por lugar.
- Permite trocar a foto de cada lugar.

**Horários e preços com IA (opcional)**
- Grátis: copie o pedido pronto, cole no Claude e traga a resposta de volta.
- Automático: use a sua própria chave da API da Anthropic, cobrada por uso.

## Como usar

1. Informe destino, data de chegada, número de dias e interesses.
2. Escolha os lugares que quer visitar.
3. Clique em **Montar roteiro**.
4. Ajuste dias, horários, refeições e transporte.

Para rodar no computador, baixe o `index.html` e abra no navegador. É preciso ter internet para buscar lugares, fotos, mapas e rotas.

## Publicar a sua cópia no GitHub Pages

1. Crie um repositório e envie o `index.html` e o `README.md` para a raiz.
2. Abra **Settings > Pages**.
3. Em **Source**, escolha **Deploy from a branch**.
4. Selecione a branch `main`, a pasta `/ (root)` e salve.

O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Seus dados

- Viagens e configurações ficam salvas só no seu navegador (`localStorage`). Quem abre o site não vê as viagens de outra pessoa.
- Elas não passam de um navegador ou endereço para outro. Para levar, abra **Configurações > Cópia das viagens**, clique em **Baixar** e, no outro lugar, em **Restaurar**.
- Limpar os dados do navegador apaga as viagens.
- As buscas, como destino, nomes de lugares e coordenadas, são enviadas aos serviços listados abaixo.
- A chave da API, se você usar, fica no navegador sem criptografia e é enviada somente à Anthropic. Não use em computador compartilhado e nunca coloque a chave no código.

## Fontes e serviços

| Uso | Serviço |
| --- | --- |
| Destinos | Open-Meteo |
| Lugares e descrições | Wikipédia, Wikivoyage, Wikidata e OpenStreetMap |
| Fotos | Wikimedia Commons |
| Endereços | Nominatim |
| Restaurantes | OpenStreetMap, via Overpass |
| Rotas a pé e de carro | OSRM (routing.openstreetmap.de) |
| Transporte público | Transitous |
| Mapas | Leaflet e Esri |

São serviços públicos, com limites de uso, e podem ficar lentos ou fora do ar. O projeto foi feito para uso pessoal, não para tráfego alto. Dados do OpenStreetMap: © colaboradores do OpenStreetMap, sob a licença ODbL. Cada foto mantém a licença do seu autor no Wikimedia Commons.

## Limitações

- Horários, preços e tempos de trajeto são estimativas. Confirme antes de ir.
- O transporte público depende dos dados disponíveis em cada cidade.
- Lugares pequenos ou pouco documentados podem não aparecer.
- Não há avaliações do Google nem do TripAdvisor, apenas links para consulta.

## Tecnologia

HTML, CSS e JavaScript puros, com [Leaflet](https://leafletjs.com/) para os mapas.
