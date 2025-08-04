import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatDate } from '@/lib/utils';

type SamplesTable = {
  data: {
    sampleId: string;
    patientName: string;
    testType: string;
    status: string;
    receivedAt: string;
    resultEta: string;
    priority: string;
    technician: string;
  }[];
};

export default function SamplesTable({ data }: SamplesTable) {
  const renderRows = () => {
    return data.map(
      ({
        sampleId,
        patientName,
        testType,
        status,
        receivedAt,
        resultEta,
        priority,
        technician,
      }) => (
        <TableRow key={sampleId} className="text-left">
          <TableCell>{sampleId}</TableCell>
          <TableCell>{patientName}</TableCell>
          <TableCell>{testType}</TableCell>
          <TableCell>{status}</TableCell>
          <TableCell>{formatDate(receivedAt)}</TableCell>
          <TableCell>{formatDate(resultEta)}</TableCell>
          <TableCell>{priority}</TableCell>
          <TableCell>{technician}</TableCell>
        </TableRow>
      ),
    );
  };
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Sample ID</TableHead>
          <TableHead>Patient name</TableHead>
          <TableHead>Test type</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Received at</TableHead>
          <TableHead>Result ETA</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Technician</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>{renderRows()}</TableBody>
    </Table>
  );
}
