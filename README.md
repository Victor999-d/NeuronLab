# NeuronLab

Laboratório interactivo para aprender e experimentar redes neuronais artificiais.

## Funcionalidades actuais
- Rede neuronal feed-forward com arquitectura configurável 2–N–1 (2 a 8 neurónios na camada oculta).
- Diagrama dinâmico das ligações neuronais.
- Inspecção de activações por camada e pesos por neurónio.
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
1. **Entrada:** apresenta os dados à rede.
2. **Propagação directa:** calcula somas ponderadas e activações.
3. **Perda (MSE):** mede a diferença entre previsão e alvo.
4. **Backpropagation:** calcula gradientes e ajusta pesos e biases.

## Limitações conhecidas
- Uma camada oculta configurável nesta versão.
- Apenas Sigmoid.
- Histórico de treino mantido apenas durante a sessão.
- Manifesto PWA ainda requer integração no documento e recursos visuais.
- Treino executado no fio principal do navegador.

MVP em desenvolvimento. Arquitectura configurável, inspector de pesos/activação e treino XOR foram verificados no preview; continuar a validar os restantes conjuntos e casos extremos.


## Funcionalidades recentes

- **Histórico persistente de experiências:** os últimos 20 treinos são guardados no armazenamento local do navegador, com conjunto de dados, arquitectura, épocas, taxa de aprendizagem, MSE e precisão. Os registos não são sincronizados entre dispositivos.
- **Modo de aprendizagem:** percurso interactivo em quatro etapas — entrada dos dados, propagação directa, cálculo do erro e backpropagation.
- **Arquitectura configurável:** rede 2–N–1 com 2 a 8 neurónios na camada oculta e inspector de activações e pesos.

> Nota: o histórico guarda métricas dos treinos, não os pesos completos dos modelos; a rede continua a usar uma única camada oculta nesta versão.
