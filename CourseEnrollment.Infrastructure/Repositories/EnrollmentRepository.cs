using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Infrastructure.Context;
using CourseEnrollment.Infrastructure.Core;
using CourseEnrollment.Infrastructure.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CourseEnrollment.Infrastructure.Repositories
{
    public class EnrollmentRepository : BaseRepository<Enrollment>, IEnrollmentRepository
    {
        public EnrollmentRepository(CourseEnrollmentContext context) : base(context)
        {
        }

        public async Task<IEnumerable<Enrollment>> GetEnrollmentsWithDetailsAsync()
        {
            return await _dbSet
                .Include(e => e.Student)
                .Include(e => e.Course)
                .ToListAsync();
        }

        public async Task<Enrollment?> GetEnrollmentWithDetailsByIdAsync(int id)
        {
            return await _dbSet
                .Include(e => e.Student)
                .Include(e => e.Course)
                .FirstOrDefaultAsync(e => e.Id == id);
        }
    }
}
