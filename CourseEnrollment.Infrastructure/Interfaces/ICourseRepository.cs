using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Domain.Core.Repository;

namespace CourseEnrollment.Infrastructure.Interfaces
{
    public interface ICourseRepository : IRepository<Course>
    {
        Task<bool> HasAvailableSeatsAsync(int courseId);
    }
}
