using System.Text.Json.Serialization;

namespace asp.net_web_api.models.Entity
{
    public class PersonalDetails
    {
        [JsonPropertyName("employeeId")]
        public Guid EmployeeId { get; set; }

        public Guid Id { get; set; }

        [JsonPropertyName("cnic")]
        public string CNIC { get; set; } = string.Empty;

        [JsonPropertyName("phone")]
        public string Number { get; set; } = string.Empty;

        [JsonPropertyName("city")]
        public string City { get; set; } = string.Empty;

        [JsonIgnore]
        public employees? Employee { get; set; }
    }
}
