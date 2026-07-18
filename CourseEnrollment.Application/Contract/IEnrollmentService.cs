using CourseEnrollment.Application.Core;
using CourseEnrollment.Application.Dtos.Enrollment;

namespace CourseEnrollment.Application.Contract
{
    public interface IEnrollmentService : IBaseService<EnrollmentGetDto, EnrollmentCreateDto, EnrollmentUpdateDto>
    {
    }
}
