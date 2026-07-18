using CourseEnrollment.Application.Core;
using CourseEnrollment.Application.Dtos.Student;

namespace CourseEnrollment.Application.Contract
{
    public interface IStudentService : IBaseService<StudentGetDto, StudentCreateDto, StudentUpdateDto>
    {
        Task<bool> ExistsByIdentificationNumberAsync(string identificationNumber);
    }
}
