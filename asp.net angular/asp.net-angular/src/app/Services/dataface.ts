export interface Employee {
    id : string | null;
    name: string | null;
    email: string | null;
    salary: number;
    employeeDetails: EmployeeDetails | null;
}

export interface CreateEmployeeDetails {
    cnic: string | null;
    phone: string | null;
    city: string | null;
}

export interface CreateEmployeePayload {
    id: string | null;
    name: string | null;
    email: string | null;
    salary: number;
    employeeDetails: CreateEmployeeDetails | null;
}

export interface EmployeeDetails {
    id: string | null;
    employeeId: string | null;
    cnic: string | null;
    phone: string | null;
    city : string | null;
}
