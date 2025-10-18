using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Iransite.Data.DataContext
{
    public class ApplicationDbContext : IdentityDbContext
    {
        public ApplicationDbContext()
        {
        } 
        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            //!--ConnectionStrimg--!
            optionsBuilder.UseSqlServer("Server=.;initial catalog=IranSite;Trusted_Connection=True;MultipleActiveResultSets=true");
        }

        //public DbSet<TblBanner> TblBanner { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
        }
    }
}
