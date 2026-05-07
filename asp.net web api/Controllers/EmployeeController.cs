using asp.net_web_api.Data;
using asp.net_web_api.models;
using asp.net_web_api.models.Entity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace asp.net_web_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {
        private readonly dbcontext dbcontext;

        public EmployeeController(dbcontext dbcontext)
        {
            this.dbcontext = dbcontext;
        }

        [HttpGet]
        public IActionResult GetAllEmployee()
        {
            var allEmployees = dbcontext.Employees
                .Include(e => e.PersonalDetails)
                .ToList();

            return Ok(allEmployees);
        }

        [HttpGet("{id:Guid}")]
        public async Task<IActionResult> GetEmployeeById(Guid id)
        {
            var employee = await dbcontext.Employees
                .Include(e => e.PersonalDetails)
                .FirstOrDefaultAsync(e => e.Id == id);

            if (employee is null)
            {
                return NotFound("not found");
            }

            return Ok(employee);
        }

        [HttpPost]
        public IActionResult AddEmployee(AddEmployeeDTO addEmployeeDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var employeeEntity = new employees
            {
                Name = addEmployeeDto.Name,
                Email = addEmployeeDto.Email,
                Salary = addEmployeeDto.Salary,
                PersonalDetails = addEmployeeDto.EmployeeDetails is null
                    ? null
                    : new PersonalDetails
                    {
                        CNIC = addEmployeeDto.EmployeeDetails.Cnic,
                        Number = addEmployeeDto.EmployeeDetails.Phone,
                        City = addEmployeeDto.EmployeeDetails.City
                    }
            };

            dbcontext.Employees.Add(employeeEntity);
            dbcontext.SaveChanges();

            var createdEmployee = dbcontext.Employees
                .Include(e => e.PersonalDetails)
                .First(e => e.Id == employeeEntity.Id);

            return Ok(createdEmployee);
        }

        [HttpPut("{id:Guid}")]
        public async Task<IActionResult> UpdateEmployee(Guid id, UpdateEmployeeDTO updateEmployeeDto)
        {
            var employee = await dbcontext.Employees
                .Include(e => e.PersonalDetails)
                .FirstOrDefaultAsync(e => e.Id == id);

            if (employee is null)
            {
                return NotFound("not found");
            }

            employee.Name = updateEmployeeDto.Name;
            employee.Email = updateEmployeeDto.Email;
            employee.Salary = updateEmployeeDto.Salary;

            if (updateEmployeeDto.EmployeeDetails is not null)
            {
                if (employee.PersonalDetails is null)
                {
                    employee.PersonalDetails = new PersonalDetails();
                }

                employee.PersonalDetails.EmployeeId = employee.Id;
                employee.PersonalDetails.CNIC = updateEmployeeDto.EmployeeDetails.Cnic;
                employee.PersonalDetails.Number = updateEmployeeDto.EmployeeDetails.Phone;
                employee.PersonalDetails.City = updateEmployeeDto.EmployeeDetails.City;
            }

            dbcontext.SaveChanges();
            return Ok(employee);
        }

        [HttpDelete("{id:Guid}")]
        public IActionResult DeleteEmployee(Guid id)
        {
            var employee = dbcontext.Employees.Find(id);

            if (employee is null)
            {
                return NotFound("not found");
            }

            dbcontext.Employees.Remove(employee);
            dbcontext.SaveChanges();
            return Ok();
        }
    }
}
