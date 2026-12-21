export type Example = { x: number[]; y: number[] };
export type DatasetName = "XOR" | "AND" | "OR";

export const DATASETS: Record<DatasetName, Example[]> = {
  XOR: [
    { x: [0, 0], y: [0] },
    { x: [0, 1], y: [1] },
    { x: [1, 0], y: [1] },
    { x: [1, 1], y: [0] },
  ],
  AND: [
    { x: [0, 0], y: [0] },
    { x: [0, 1], y: [0] },
    { x: [1, 0], y: [0] },
    { x: [1, 1], y: [1] },
  ],
  OR: [
    { x: [0, 0], y: [0] },
    { x: [0, 1], y: [1] },
    { x: [1, 0], y: [1] },
    { x: [1, 1], y: [1] },
  ],
};

const sigmoid = (v: number) => 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, v))));
const rand = () => (Math.random() - 0.5) * 2;

export class NeuralEngine {
  sizes: number[];
  weights: number[][][];
  biases: number[][];
  activations: number[][];

  constructor(sizes: number[] = [2, 4, 1]) {
    this.sizes = sizes;
    this.weights = sizes.slice(1).map((size, l) =>
      Array.from({ length: size }, () => Array.from({ length: sizes[l] }, rand)),
    );
    this.biases = sizes.slice(1).map(size => Array.from({ length: size }, rand));
    this.activations = sizes.map(size => Array(size).fill(0));
  }

  forward(input: number[]) {
    this.activations = [input.slice()];
    let current = input.slice();
    for (let l = 0; l < this.weights.length; l++) {
      current = this.weights[l].map((row, j) =>
        sigmoid(row.reduce((sum, weight, i) => sum + weight * current[i], this.biases[l][j])),
      );
      this.activations.push(current);
    }
    return current.slice();
  }

  trainOne(example: Example, rate: number) {
    const output = this.forward(example.x);
    const deltas: number[][] = Array(this.weights.length);
    const last = this.weights.length - 1;
    deltas[last] = output.map((a, j) => (a - example.y[j]) * a * (1 - a));
    for (let l = last - 1; l >= 0; l--) {
      deltas[l] = this.activations[l + 1].map((a, j) => {
        const downstream = this.weights[l + 1].reduce((sum, row, k) => sum + row[j] * deltas[l + 1][k], 0);
        return downstream * a * (1 - a);
      });
    }
    for (let l = 0; l < this.weights.length; l++) {
      for (let j = 0; j < this.weights[l].length; j++) {
        this.biases[l][j] -= rate * deltas[l][j];
        for (let i = 0; i < this.weights[l][j].length; i++) {
          this.weights[l][j][i] -= rate * deltas[l][j] * this.activations[l][i];
        }
      }
    }
    return output;
  }

  loss(data: Example[]) {
    return data.reduce((sum, ex) => {
      const out = this.forward(ex.x);
      return sum + out.reduce((s, value, i) => s + (value - ex.y[i]) ** 2, 0);
    }, 0) / data.length;
  }

  train(data: Example[], epochs: number, rate: number) {
    const history: { epoch: number; loss: number }[] = [];
    for (let epoch = 1; epoch <= epochs; epoch++) {
      for (const ex of data) this.trainOne(ex, rate);
      if (epoch === 1 || epoch % Math.max(1, Math.floor(epochs / 80)) === 0 || epoch === epochs) {
        history.push({ epoch, loss: this.loss(data) });
      }
    }
    return history;
  }
}
