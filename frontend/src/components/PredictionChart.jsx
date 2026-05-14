import { Bar, BarChart, Cell, ResponsiveContainer, XAxis, YAxis } from "recharts";

const modelData = [
  { model: "ANN", score: 0.97 },
  { model: "DNN", score: 0.97 },
  { model: "CNN", score: 1.0 },
  { model: "LSTM", score: 0.94 },
  { model: "GRU", score: 0.93 },
];

const PredictionChart = () => (
  <div className="glass rounded-2xl p-4">
    <h3 className="mb-3 text-lg font-semibold text-cyan-300">Model Comparison</h3>
    <div className="h-64">
      <ResponsiveContainer>
        <BarChart data={modelData}>
          <XAxis dataKey="model" stroke="#7dd3fc" />
          <YAxis domain={[0.9, 1.02]} stroke="#a5b4fc" />
          <Bar dataKey="score">
            {modelData.map((entry) => (
              <Cell key={entry.model} fill={entry.model === "CNN" ? "#22d3ee" : "#8b5cf6"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default PredictionChart;
