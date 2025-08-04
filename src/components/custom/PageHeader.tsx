import DateRangeSelector from '@/components/custom/DateRangeSelector';

export default function PageHeader() {
  return (
    <header className="mb-10 flex justify-between items-center flex-wrap">
      <h1 className="text-2xl my-3">QBench Dashboard</h1>
      <DateRangeSelector />
    </header>
  );
}
