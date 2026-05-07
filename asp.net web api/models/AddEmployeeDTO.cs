namespace asp.net_web_api.models
{
    public class AddEmployeeDTO
    {
        public required string Name { get; set; }
        public required string Email { get; set; }
        public decimal Salary { get; set; }
        public AddEmployeeDetailsDTO? EmployeeDetails { get; set; }
    }

    public class AddEmployeeDetailsDTO
    {
        public required string Cnic { get; set; }
        public required string Phone { get; set; }
        public required string City { get; set; }
    }
}
