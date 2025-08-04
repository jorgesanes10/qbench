import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

type CustomBarChartProps = {
  data: object[];
  dataKeys: string[];
  colors: string[];
};

export default function CustomBarChart({
  data,
  dataKeys,
  colors,
}: CustomBarChartProps) {
  const renderBars = () => {
    return dataKeys.map((dataKey, index) => (
      <Bar key={`${dataKey}-${index}`} dataKey={dataKey} fill={colors[index]} />
    ));
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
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
        {renderBars()}
      </BarChart>
    </ResponsiveContainer>
  );
}
