using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Infrastructure.Context;
using CourseEnrollment.Infrastructure.Core;
using CourseEnrollment.Infrastructure.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CourseEnrollment.Infrastructure.Repositories
{
    public class StudentRepository : BaseRepository<Student>, IStudentRepository
    {
        public StudentRepository(CourseEnrollmentContext context) : base(context)
        {
        }

        public async Task<bool> ExistsByIdentificationNumberAsync(string identificationNumber)
        {
            return await _dbSet.AnyAsync(s => s.IdentificationNumber == identificationNumber);
        }
    }
}
