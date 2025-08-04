import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

type CustomLineChartProps = {
  data: object[];
  dataKeys: string[];
  colors: string[];
};

export default function CustomLineChart({
  data,
  dataKeys,
  colors,
}: CustomLineChartProps) {
  const renderLines = () => {
    return dataKeys.map((dataKey, index) => (
      <Line
        key={`${dataKey}-${index}`}
        dataKey={dataKey}
        stroke={colors[index]}
      />
    ));
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        width={500}
        height={300}
        data={data}
        margin={{
          top: 5,
          right: 20,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        {renderLines()}
      </LineChart>
    </ResponsiveContainer>
  );
}
