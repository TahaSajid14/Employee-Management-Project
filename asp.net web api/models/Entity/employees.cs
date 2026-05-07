using System.Text.Json.Serialization;

namespace asp.net_web_api.models.Entity
{
    public class employees
    {
        public Guid Id { get; set; }
        public required string Name { get; set; }
        public required string Email { get; set; }
        public decimal Salary { get; set; }

        [JsonPropertyName("employeeDetails")]
        public PersonalDetails? PersonalDetails { get; set; }
    }
}
