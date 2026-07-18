using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Infrastructure.Context;
using CourseEnrollment.Infrastructure.Core;
using CourseEnrollment.Infrastructure.Interfaces;

namespace CourseEnrollment.Infrastructure.Repositories
{
    public class CourseRepository : BaseRepository<Course>, ICourseRepository
    {
        public CourseRepository(CourseEnrollmentContext context) : base(context)
        {
        }

        public async Task<bool> HasAvailableSeatsAsync(int courseId)
        {
            var course = await _dbSet.FindAsync(courseId);
            return course != null && course.AvailableSeats > 0;
        }
    }
}
