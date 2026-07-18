using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Domain.Core.Repository;

namespace CourseEnrollment.Infrastructure.Interfaces
{
    public interface IStudentRepository : IRepository<Student>
    {
        Task<bool> ExistsByIdentificationNumberAsync(string identificationNumber);
    }
}
