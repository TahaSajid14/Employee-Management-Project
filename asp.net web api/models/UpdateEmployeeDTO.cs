namespace asp.net_web_api.models
{
    public class UpdateEmployeeDTO
    {
        public required string Name { get; set; }
        public required string Email { get; set; }
        public decimal Salary { get; set; }
        public UpdateEmployeeDetailsDTO? EmployeeDetails { get; set; }
    }

    public class UpdateEmployeeDetailsDTO
    {
        public Guid? Id { get; set; }
        public Guid? EmployeeId { get; set; }
        public required string Cnic { get; set; }
        public required string Phone { get; set; }
        public required string City { get; set; }
    }
}
