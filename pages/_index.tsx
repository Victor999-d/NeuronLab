import React, { useEffect, useMemo, useState } from "react";
import { Activity, BrainCircuit, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Code2, Cpu, FlaskConical, Gauge, GraduationCap, Layers3, Moon, Play, RotateCcw, Settings2, Sparkles, Sun, Target, TrendingDown, Zap, Trash2, BookOpen, Save } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/Select";
import { NeuralEngine, DATASETS, type DatasetName } from "../helpers/NeuralEngine";
import styles from "./_index.module.css";

const navItems = [
  { label: "Laboratório", icon: FlaskConical, active: true },
  { label: "Aprender", icon: GraduationCap },
  { label: "Histórico", icon: Activity },
];

type Experiment = { id: number; date: string; dataset: DatasetName; architecture: string; epochs: number; rate: number; loss: number; accuracy: number };

export default function HomePage() {
  const [collapsed, setCollapsed] = useState(false);
  const [dataset, setDataset] = useState<DatasetName>("XOR");
  const [input, setInput] = useState([0, 1]);
  const [rate, setRate] = useState("0.35");
  const [epochs, setEpochs] = useState("3000");
  const [engine, setEngine] = useState(() => new NeuralEngine([2, 4, 1]));
  const [prediction, setPrediction] = useState<number | null>(null);
  const [history, setHistory] = useState<{ epoch: number; loss: number }[]>([]);
  const [trained, setTrained] = useState(false);
  const [runCount, setRunCount] = useState(0);
  const [dark, setDark] = useState(true);
  const [activeTab, setActiveTab] = useState("network");
  const [hiddenNeurons, setHiddenNeurons] = useState("4");
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [learningStep, setLearningStep] = useState(0);
  useEffect(() => {
    try { const saved = localStorage.getItem("neuronlab-experiments-v1"); if (saved) setExperiments(JSON.parse(saved)); } catch { /* armazenamento local indisponível */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem("neuronlab-experiments-v1", JSON.stringify(experiments)); } catch { /* armazenamento local indisponível */ }
  }, [experiments]);
  const data = DATASETS[dataset];
  const currentTarget = data.find(d => d.x[0] === input[0] && d.x[1] === input[1])?.y[0];
  const currentLoss = history.length ? history[history.length - 1].loss : null;
  const accuracy = useMemo(() => {
    if (!trained) return 0;
    return Math.round(data.filter(ex => (engine.forward(ex.x)[0] >= 0.5 ? 1 : 0) === ex.y[0]).length / data.length * 100);
  }, [trained, engine, data]);

  const runPrediction = () => {
    setPrediction(engine.forward(input)[0]);
    setRunCount(v => v + 1);
  };
  const train = () => {
    const next = new NeuralEngine([2, Number(hiddenNeurons), 1]);
    const epochCount = Math.max(100, Math.min(20000, Number(epochs) || 3000));
    const learningRate = Math.max(0.001, Math.min(1, Number(rate) || 0.35));
    const points = next.train(data, epochCount, learningRate);
    const finalLoss = points[points.length - 1]?.loss ?? next.loss(data);
    const score = Math.round(data.filter(ex => (next.forward(ex.x)[0] >= 0.5 ? 1 : 0) === ex.y[0]).length / data.length * 100);
    setExperiments(prev => [{ id: Date.now(), date: new Date().toISOString(), dataset, architecture: `2–${hiddenNeurons}–1`, epochs: epochCount, rate: learningRate, loss: finalLoss, accuracy: score }, ...prev].slice(0, 20));
    setEngine(next);
    setHistory(points);
    setTrained(true);
    setPrediction(next.forward(input)[0]);
    setRunCount(v => v + 1);
  };
  const reset = () => {
    setEngine(new NeuralEngine([2, Number(hiddenNeurons), 1]));
    setPrediction(null);
    setHistory([]);
    setTrained(false);
  };
  const chooseDataset = (value: string) => {
    setDataset(value as DatasetName);
    setInput([0, 1]);
    setPrediction(null);
    setHistory([]);
    setTrained(false);
    setEngine(new NeuralEngine([2, Number(hiddenNeurons), 1]));
  };
  const chooseArchitecture = (value: string) => {
    setHiddenNeurons(value);
    setEngine(new NeuralEngine([2, Number(value), 1]));
    setPrediction(null);
    setHistory([]);
    setTrained(false);
  };
  const nodeX = [68, 250, 432];
  const distribute = (count: number) => Array.from({ length: count }, (_, i) => count === 1 ? 212 : 42 + i * (336 / (count - 1)));
  const nodeYs = [[104, 224], distribute(Number(hiddenNeurons)), [212]];
  const layers = engine.activations;
  const edges = engine.weights.flatMap((layer, l) => layer.flatMap((row, j) => row.map((weight, i) => ({ x1: nodeX[l], y1: nodeYs[l][i], x2: nodeX[l + 1], y2: nodeYs[l + 1][j], weight }))));
  const setBit = (index: number, value: string) => setInput(prev => prev.map((v, i) => i === index ? Number(value) : v));

  return (
    <div className={`${styles.app} ${dark ? styles.dark : styles.light}`}>
      <aside className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ""}`}>
        <div className={styles.brand}>
          <div className={styles.brandMark}><BrainCircuit size={21} /></div>
          {!collapsed && <div><strong>neuron<span>lab</span></strong><small>AI PLAYGROUND</small></div>}
        </div>
        <button className={styles.collapse} onClick={() => setCollapsed(v => !v)} aria-label="Recolher menu"><ChevronLeft size={16} /></button>
        {!collapsed && <div className={styles.navCaption}>WORKSPACE</div>}
        <nav className={styles.nav}>
          {navItems.map(item => <button key={item.label} className={`${styles.navItem} ${item.active ? styles.navActive : ""}`} title={item.label}><item.icon size={18} />{!collapsed && <span>{item.label}</span>}{!collapsed && item.active && <i />}</button>)}
        </nav>
        {!collapsed && <div className={styles.sideBottom}>
          <div className={styles.sideCard}><Sparkles size={16} /><div><b>Aprenda fazendo</b><p>Explore como uma rede pensa, camada por camada.</p></div></div>
          <div className={styles.profile}><div className={styles.avatar}>N</div><div><b>Neural workspace</b><small>Plano de aprendizagem</small></div><ChevronDown size={15} /></div>
        </div>}
      </aside>

      <main className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.breadcrumb}><span>Workspace</span><b>/</b><strong>Laboratório</strong></div>
          <div className={styles.topActions}><div className={styles.status}><span /> Motor local activo</div><button className={styles.iconButton} onClick={() => setDark(v => !v)} aria-label="Alternar tema">{dark ? <Sun size={17}/> : <Moon size={17}/>}</button><button className={styles.iconButton}><CircleHelp size={17}/></button></div>
        </header>

        <div className={styles.content}>
          <section className={styles.heading}>
            <div><div className={styles.eyebrow}><span className={styles.liveDot}/> AMBIENTE DE EXPERIMENTAÇÃO</div><h1>Laboratório <em>neuronal.</em></h1><p>Construa, treine e compreenda redes neuronais através da experimentação.</p></div>
            <div className={styles.headingActions}><Button variant="outline" onClick={reset}><RotateCcw size={15}/> Reiniciar</Button><Button onClick={train}><Play size={15} fill="currentColor"/> Treinar modelo</Button></div>
          </section>

          <section className={styles.metrics}>
            <div className={styles.metric}><div className={styles.metricTop}><span>ESTADO DO MODELO</span><Cpu size={16}/></div><strong className={trained ? styles.good : ""}>{trained ? "Treinado" : "Por treinar"}</strong><small>{trained ? "Modelo actualizado" : "Aguardando treino"}</small></div>
            <div className={styles.metric}><div className={styles.metricTop}><span>ÉPOCAS</span><TrendingDown size={16}/></div><strong>{history.length ? Number(epochs).toLocaleString("pt-PT") : "—"}</strong><small>Iterações de aprendizagem</small></div>
            <div className={styles.metric}><div className={styles.metricTop}><span>ERRO (MSE)</span><Gauge size={16}/></div><strong>{currentLoss === null ? "—" : currentLoss.toFixed(5)}</strong><small>{trained ? "Erro médio quadrático" : "Sem dados de treino"}</small></div>
            <div className={styles.metric}><div className={styles.metricTop}><span>PRECISÃO</span><Target size={16}/></div><strong>{trained ? `${accuracy}%` : "—"}</strong><small>Classificações correctas</small></div>
          </section>

          <section className={styles.workspaceGrid}>
            <div className={styles.panel}>
              <div className={styles.panelHeader}><div><div className={styles.panelTitle}>Arquitectura da rede <span className={styles.pill}>2–{hiddenNeurons}–1</span></div><p>Visualização em tempo real das ligações neuronais</p></div><button className={styles.moreButton}><Settings2 size={17}/></button></div>
              <div className={styles.networkLegend}><span><i className={styles.legendInput}/> Entrada</span><span><i className={styles.legendHidden}/> Camada oculta</span><span><i className={styles.legendOutput}/> Saída</span></div>
              <div className={styles.networkCanvas}>
                <div className={styles.layerLabels}><span>INPUT</span><span>HIDDEN LAYER</span><span>OUTPUT</span></div>
                <svg viewBox="0 0 500 420" role="img" aria-label={`Diagrama da rede neuronal com duas entradas, ${hiddenNeurons} neurónios ocultos e uma saída`}>
                  {edges.map((edge, i) => <line key={i} x1={edge.x1} y1={edge.y1} x2={edge.x2} y2={edge.y2} className={styles.edge} strokeWidth={Math.min(3, 0.8 + Math.abs(edge.weight) * 1.5)} opacity={0.18 + Math.min(.48, Math.abs(edge.weight) * .3)} />)}
                  {nodeYs.map((ys, l) => ys.map((y, i) => {
                    const active = layers[l]?.[i] ?? 0;
                    return <g key={`${l}-${i}`}><circle cx={nodeX[l]} cy={y} r="19" className={styles.nodeRing}/><circle cx={nodeX[l]} cy={y} r="13" className={l === 0 ? styles.inputNode : l === 2 ? styles.outputNode : styles.hiddenNode} opacity={.35 + active * .65}/><text x={nodeX[l]} y={y + 4} textAnchor="middle" className={styles.nodeText}>{l === 0 ? input[i].toFixed(0) : active.toFixed(2)}</text></g>;
                  }))}
                </svg>
                <div className={styles.networkFooter}><span><i/> {trained ? "Modelo treinado" : "A aguardar execução"}</span><span>{4 * Number(hiddenNeurons) + 1} parâmetros ajustáveis</span></div>
              </div>
              <div className={styles.diagramActions}><div><b>Propagação directa</b><small>Os sinais percorrem a rede da esquerda para a direita.</small></div><Button variant="outline" size="sm" onClick={runPrediction}><Zap size={14}/> Executar rede</Button></div>
              <div className={styles.inspector}>
                <div className={styles.inspectorTabs}>
                  <button className={activeTab === "network" ? styles.inspectorActive : ""} onClick={() => setActiveTab("network")}>Activação</button>
                  <button className={activeTab === "weights" ? styles.inspectorActive : ""} onClick={() => setActiveTab("weights")}>Pesos</button>
                </div>
                {activeTab === "network" ? <div className={styles.inspectorValues}>{engine.activations.map((values, layer) => <div key={layer}><b>{layer === 0 ? "Entrada" : layer === engine.activations.length - 1 ? "Saída" : `Camada ${layer}`}</b><div>{values.map((value, i) => <span key={i}>{value.toFixed(3)}</span>)}</div></div>)}</div> : <div className={styles.weightList}>{engine.weights.map((matrix, layer) => <div key={layer}><b>Camada {layer + 1}</b>{matrix.map((row, neuron) => <p key={neuron}>N{neuron + 1}: {row.map(value => value.toFixed(3)).join(" · ")}</p>)}</div>)}</div>}
              </div>
            </div>

            <div className={styles.rightColumn}>
              <div className={styles.panel}>
                <div className={styles.panelHeader}><div><div className={styles.panelTitle}>Configuração do modelo</div><p>Defina os dados e parâmetros</p></div><Layers3 size={17}/></div>
                <div className={styles.fieldGroup}><label>CONJUNTO DE DADOS</label><Select value={dataset} onValueChange={chooseDataset}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="XOR">XOR — Ou exclusivo</SelectItem><SelectItem value="AND">AND — E lógico</SelectItem><SelectItem value="OR">OR — Ou lógico</SelectItem></SelectContent></Select><small className={styles.fieldHint}>4 exemplos de treino binário</small></div>
                <div className={styles.fieldGroup}><label>NEURÓNIOS NA CAMADA OCULTA</label><Select value={hiddenNeurons} onValueChange={chooseArchitecture}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{[2,3,4,5,6,7,8].map(n => <SelectItem key={n} value={String(n)}>{n} neurónios</SelectItem>)}</SelectContent></Select><small className={styles.fieldHint}>Arquitectura actual: 2–{hiddenNeurons}–1</small></div>
                <div className={styles.fieldGroup}><label>ENTRADAS DO NEURÓNIO</label><div className={styles.inputPair}>{input.map((v, i) => <div key={i}><small>x{i + 1}</small><div className={styles.bitControl}><button onClick={() => setBit(i, "0")} className={v === 0 ? styles.bitActive : ""}>0</button><button onClick={() => setBit(i, "1")} className={v === 1 ? styles.bitActive : ""}>1</button></div></div>)}</div></div>
                <div className={styles.fieldGroup}><label>TAXA DE APRENDIZAGEM</label><div className={styles.inlineInput}><Input value={rate} onChange={e => setRate(e.target.value)} inputMode="decimal"/><span>η</span></div></div>
                <div className={styles.fieldGroup}><label>NÚMERO DE ÉPOCAS</label><Input value={epochs} onChange={e => setEpochs(e.target.value)} inputMode="numeric"/></div>
                <div className={styles.trainActions}><Button style={{ flex: 1 }} onClick={train}><Play size={15} fill="currentColor"/> Iniciar treino</Button><Button variant="outline" size="icon" onClick={reset} aria-label="Reiniciar modelo"><RotateCcw size={15}/></Button></div>
              </div>
              <div className={styles.predictionCard}>
                <div className={styles.predictionHeader}><span>RESULTADO DA PREDIÇÃO</span><Zap size={16}/></div>
                <div className={styles.predictionValue}>{prediction === null ? "—" : prediction.toFixed(4)}<small>{prediction === null ? "Execute a rede para obter um resultado" : prediction >= .5 ? "Classe prevista: 1" : "Classe prevista: 0"}</small></div>
                {prediction !== null && <div className={styles.progressTrack}><div style={{width: `${prediction * 100}%`}}/></div>}
                <div className={styles.predictionMeta}><span>Valor esperado</span><b>{currentTarget === undefined ? "Personalizado" : currentTarget.toFixed(1)}</b></div>
              </div>
            </div>
          </section>

          <section className={styles.lowerGrid}>
            <div className={styles.panel}>
              <div className={styles.panelHeader}><div><div className={styles.panelTitle}>Curva de aprendizagem</div><p>Evolução do erro durante o treino</p></div><span className={styles.chartBadge}><span/> MSE</span></div>
              <div className={styles.chartArea}>{history.length ? <ResponsiveContainer width="100%" height="100%"><AreaChart data={history}><defs><linearGradient id="lossFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#55d7b4" stopOpacity={.28}/><stop offset="100%" stopColor="#55d7b4" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="var(--border)" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="epoch" tick={{fill:"var(--muted-foreground)",fontSize:10}} axisLine={false} tickLine={false}/><YAxis tick={{fill:"var(--muted-foreground)",fontSize:10}} axisLine={false} tickLine={false} width={42}/><Tooltip contentStyle={{background:"var(--popup)",border:"1px solid var(--border)",borderRadius:10,color:"var(--foreground)"}}/><Area type="monotone" dataKey="loss" stroke="#55d7b4" strokeWidth={2} fill="url(#lossFill)"/></AreaChart></ResponsiveContainer> : <div className={styles.chartEmpty}><div><TrendingDown size={22}/><b>A curva aparecerá aqui</b><span>Treine a rede para acompanhar a redução do erro.</span></div></div>}</div>
            </div>
            <div className={styles.panel}>
              <div className={styles.panelHeader}><div><div className={styles.panelTitle}>Como a rede aprende</div><p>O ciclo de aprendizagem em 4 passos</p></div><Code2 size={17}/></div>
              <div className={styles.steps}>
                <div><span>01</span><div><b>Entrada</b><p>Os dados são apresentados à camada inicial.</p></div><i>✓</i></div>
                <div><span>02</span><div><b>Propagação</b><p>Os pesos e a função Sigmoid calculam a saída.</p></div><i>✓</i></div>
                <div><span>03</span><div><b>Erro</b><p>A previsão é comparada com o valor esperado.</p></div><i>↗</i></div>
                <div><span>04</span><div><b>Backpropagation</b><p>Os pesos são ajustados para reduzir o erro.</p></div><i>↗</i></div>
              </div>
            </div>
          </section>
          <section className={styles.learningGrid}>
            <div className={styles.panel}>
              <div className={styles.panelHeader}><div><div className={styles.panelTitle}><BookOpen size={16}/> Modo de aprendizagem</div><p>Avance pelas etapas para compreender o que acontece dentro da rede.</p></div><span className={styles.chartBadge}>ETAPA {learningStep + 1}/4</span></div>
              <div className={styles.lessonProgress}><span style={{ width: `${(learningStep + 1) * 25}%` }}/></div>
              <div className={styles.lessonBody}><span>0{learningStep + 1}</span><div><b>{["Entrada dos dados", "Propagação directa", "Cálculo do erro", "Backpropagation"][learningStep]}</b><p>{[
                "A rede recebe dois valores de entrada. No exemplo XOR, cada entrada pode ser 0 ou 1 e o conjunto de treino contém quatro combinações.",
                "Cada neurónio calcula a soma ponderada das entradas com o seu bias e aplica a função Sigmoid para produzir uma activação entre 0 e 1.",
                "A saída prevista é comparada com o valor esperado. O erro quadrático médio (MSE) resume a diferença entre as previsões e os resultados correctos.",
                "O erro propaga-se da saída para as camadas anteriores. Os gradientes ajustam pesos e bias para tentar reduzir o erro nas iterações seguintes."
              ][learningStep]}</p></div></div>
              <div className={styles.lessonActions}><Button variant="outline" size="sm" onClick={() => setLearningStep(v => Math.max(0, v - 1))} disabled={learningStep === 0}>Anterior</Button><Button size="sm" onClick={() => setLearningStep(v => Math.min(3, v + 1))} disabled={learningStep === 3}>Próxima etapa <ChevronRight size={14}/></Button></div>
            </div>
            <div className={styles.panel}>
              <div className={styles.panelHeader}><div><div className={styles.panelTitle}><Save size={16}/> Histórico de experiências</div><p>Os últimos 20 treinos ficam guardados neste navegador.</p></div><button className={styles.moreButton} onClick={() => setExperiments([])} title="Limpar histórico" aria-label="Limpar histórico"><Trash2 size={15}/></button></div>
              {experiments.length ? <div className={styles.experimentList}>{experiments.map(item => <div className={styles.experiment} key={item.id}><div><b>{item.dataset} <span>{item.architecture}</span></b><small>{new Date(item.date).toLocaleString("pt-PT")} · {item.epochs.toLocaleString("pt-PT")} épocas · η {item.rate}</small></div><div className={styles.experimentStats}><b>{item.loss.toFixed(5)}</b><small>MSE · {item.accuracy}% acerto</small></div></div>)}</div> : <div className={styles.historyEmpty}><Activity size={20}/><b>Ainda sem experiências guardadas</b><span>Treine um modelo para criar o primeiro registo.</span></div>}
            </div>
          </section>
          <footer className={styles.footer}><span>NEURONLAB <b>·</b> LABORATÓRIO DE INTELIGÊNCIA ARTIFICIAL</span><span><span className={styles.footerDot}/> Motor de cálculo executado localmente</span></footer>
        </div>
      </main>
    </div>
  );
}
