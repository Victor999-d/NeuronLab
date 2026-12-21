# NeuronLab

Laboratório interactivo para aprender e experimentar redes neuronais artificiais.

## Funcionalidades actuais
- Rede neuronal feed-forward com arquitectura inicial 2–4–1.
- Propagação directa com activação Sigmoid.
- Treino por backpropagation e descida do gradiente estocástico (SGD).
- Conjuntos de dados XOR, AND e OR.
- Predições, métricas de erro MSE e curva de aprendizagem.
- Interface responsiva, com tema escuro e claro.
- Motor de cálculo executado localmente no navegador.

## Estrutura
- `pages/_index.tsx`: interface principal.
- `pages/_index.module.css`: estilos da aplicação.
- `helpers/NeuralEngine.tsx`: motor neuronal.
- `base.css`: tokens visuais e temas.
- `static/manifest.json`: metadados iniciais da aplicação web instalável.

## Conceitos
1. **Entrada:** apresenta os valores à rede.
2. **Propagação directa:** calcula somas ponderadas e activações.
3. **Perda (MSE):** mede a diferença entre previsão e alvo.
4. **Backpropagation:** calcula gradientes e ajusta pesos e biases.

## Limitações conhecidas
- Arquitectura fixa em 2–4–1.
- Apenas Sigmoid nesta versão.
- Histórico de treino mantido apenas durante a sessão.
- Manifesto PWA ainda requer integração no documento e recursos visuais.
- Treino executado no fio principal do navegador.

MVP inicial em desenvolvimento. A interface e o treino XOR foram verificados no ambiente de pré-visualização; os restantes conjuntos e casos extremos continuam a necessitar de validação.
