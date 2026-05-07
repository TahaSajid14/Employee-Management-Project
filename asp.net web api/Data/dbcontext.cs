using asp.net_web_api.models.Entity;
using Microsoft.EntityFrameworkCore;

namespace asp.net_web_api.Data
{
    public class dbcontext : DbContext
    {
        public dbcontext(DbContextOptions<dbcontext> options) : base(options) {}

        public DbSet<employees> Employees { get; set; }
        public DbSet<PersonalDetails> PersonalDetails{ get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<employees>()
                .HasOne(e => e.PersonalDetails)
                .WithOne(pd => pd.Employee)
                .HasForeignKey<PersonalDetails>(pd => pd.EmployeeId);
            base.OnModelCreating(modelBuilder);
        }

    }
}