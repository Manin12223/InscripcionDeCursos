using CourseEnrollment.Application.Core;
using CourseEnrollment.Application.Dtos.Course;

namespace CourseEnrollment.Application.Contract
{
    public interface ICourseService : IBaseService<CourseGetDto, CourseCreateDto, CourseUpdateDto>
    {
        Task<bool> HasAvailableSeatsAsync(int courseId);
    }
}
