using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Domain.Core.Repository;

namespace CourseEnrollment.Infrastructure.Interfaces
{
    public interface IEnrollmentRepository : IRepository<Enrollment>
    {
        Task<IEnumerable<Enrollment>> GetEnrollmentsWithDetailsAsync();
        Task<Enrollment?> GetEnrollmentWithDetailsByIdAsync(int id);
    }
}
