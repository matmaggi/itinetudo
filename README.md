# Itinetudo

Planejador de viagens que funciona no navegador. Informe o destino, escolha os lugares pelas fotos e receba um roteiro dia a dia, com mapa, horários e rotas.

### [Abrir o Itinetudo](https://matmaggi.github.io/itinetudo/)

## Como funciona

1. Informe o destino, a data de chegada, o número de dias e o que você curte.
2. Veja as fotos e a posição de cada lugar no mapa e escolha entre **Passar** e **Quero ir**.
3. Clique em **Montar roteiro**.
4. Ajuste os dias, os horários e o transporte como preferir.

## Recursos

- Roteiro dividido por distância, horário de funcionamento e período do dia
- Várias cidades na mesma viagem, com datas que se ajustam juntas
- Trajetos a pé, de carro ou de transporte público
- Horários marcados para ingressos e reservas, e lugares fixos em um dia
- Lugares adicionados por nome, endereço ou lista, com conferência no mapa
- Pausas para almoço e jantar, com sugestões de restaurantes por perto
- Previsão do tempo nos próximos dias e resumo de gastos
- Roteiro compartilhado por link, em PDF ou no calendário
- Funciona sem internet depois da primeira visita e pode ser instalado no celular

As viagens ficam salvas no seu próprio navegador, sem cadastro. O link compartilhado leva o roteiro dentro dele e não passa por nenhum servidor do projeto.

## Tecnologia

HTML, CSS e JavaScript puros, sem etapa de compilação, com [Leaflet](https://leafletjs.com/) para os mapas. O aplicativo inteiro está no `index.html`; o `sw.js` cuida do uso sem internet.

## Créditos

- **Lugares e textos:** Wikipédia, Wikivoyage, Wikidata e © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright)
- **Fotos:** Wikimedia Commons, com a licença de cada autor
- **Mapas:** Esri
- **Fonte:** Outfit, licença OFL
- **Busca, clima e rotas:** Open-Meteo, Photon, Overpass, OSRM e Transitous

Horários, preços e tempos de trajeto são estimativas. Confirme antes de ir.
