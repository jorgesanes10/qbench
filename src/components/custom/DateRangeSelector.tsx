import DatePicker from '@/components/ui/DatePicker';

export default function DateRangeSelector() {
  return (
    <div className="flex gap-3">
      <DatePicker label="Initial date" />
      <DatePicker label="Final date" />
    </div>
  );
}
