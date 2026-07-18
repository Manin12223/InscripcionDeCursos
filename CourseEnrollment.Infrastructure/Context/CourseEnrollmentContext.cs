using CourseEnrollment.Domain.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace CourseEnrollment.Infrastructure.Context
{
    public class CourseEnrollmentContext : DbContext
    {
        public CourseEnrollmentContext(DbContextOptions<CourseEnrollmentContext> options)
            : base(options)
        {
        }

        public DbSet<Course> Courses { get; set; }
        public DbSet<Student> Students { get; set; }
        public DbSet<Enrollment> Enrollments { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Relationship: Course -> Enrollments
            modelBuilder.Entity<Enrollment>()
                .HasOne(e => e.Course)
                .WithMany(c => c.Enrollments)
                .HasForeignKey(e => e.CourseId)
                .OnDelete(DeleteBehavior.Restrict);

            // Relationship: Student -> Enrollments
            modelBuilder.Entity<Enrollment>()
                .HasOne(e => e.Student)
                .WithMany(s => s.Enrollments)
                .HasForeignKey(e => e.StudentId)
                .OnDelete(DeleteBehavior.Restrict);

            // Student identification number must be unique
            modelBuilder.Entity<Student>()
                .HasIndex(s => s.IdentificationNumber)
                .IsUnique();

            // Decimal precision
            modelBuilder.Entity<Enrollment>()
                .Property(e => e.AmountPaid)
                .HasPrecision(10, 2);

            base.OnModelCreating(modelBuilder);
        }
    }
}
