export interface Solicitud {
  id?: number;
  employeeId: string;
  type: string;
  startDate: string;
  endDate: string;
  daysRequested?: number;
  status?: string;
  decisionComment?: string;
  reason?: string;
  createdAt?: string;
}