import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomLineChart from '@/components/charts/CustomLineChart';
import CustomBarChart from '@/components/charts/CustomBarChart';
import CustomPieChart from '@/components/charts/CustomPieChart';
import { recentSamples, chartsData } from '@/data';
import SamplesTable from '@/components/custom/SamplesTable';
import PageHeader from '@/components/custom/PageHeader';
import './App.css';

interface ChartProps {
  data: object[];
  dataKeys: string[];
  colors: string[];
}

const componentsMap: Record<string, FC<ChartProps>> = {
  line: CustomLineChart,
  bar: CustomBarChart,
  pie: CustomPieChart,
};

function App() {
  const renderCharts = () => {
    return chartsData.map(({ title, data, keys, colors, chartType }) => {
      const ChartComponent = componentsMap[chartType];

      return (
        <article key={title} className="grow basis-[calc(50%-20px)] min-w-96">
          <Card>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent style={{ height: '300px' }}>
              <ChartComponent data={data} dataKeys={keys} colors={colors} />
            </CardContent>
          </Card>
        </article>
      );
    });
  };

  return (
    <>
      <PageHeader />
      <main>
        <section className="flex gap-10 flex-wrap">
          {renderCharts()}

          <article className="grow max-w-[calc(100vw-64px)]">
            <Card>
              <CardHeader>
                <CardTitle>Most recent samples</CardTitle>
              </CardHeader>
              <CardContent className="overflow-auto">
                <SamplesTable data={recentSamples} />
              </CardContent>
            </Card>
          </article>
        </section>
      </main>
    </>
  );
}

export default App;
