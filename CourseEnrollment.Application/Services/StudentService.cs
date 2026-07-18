using CourseEnrollment.Application.Contract;
using CourseEnrollment.Application.Core;
using CourseEnrollment.Application.Dtos.Student;
using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Infrastructure.Interfaces;

namespace CourseEnrollment.Application.Services
{
    public class StudentService : BaseService, IStudentService
    {
        private readonly IStudentRepository _studentRepository;

        public StudentService(IStudentRepository studentRepository)
        {
            _studentRepository = studentRepository;
        }

        public async Task<IEnumerable<StudentGetDto>> GetAllAsync()
        {
            var students = await _studentRepository.GetAllAsync();

            return students.Select(s => new StudentGetDto
            {
                Id = s.Id,
                FirstName = s.FirstName,
                LastName = s.LastName,
                IdentificationNumber = s.IdentificationNumber,
                Email = s.Email,
                Phone = s.Phone
            });
        }

        public async Task<StudentGetDto?> GetByIdAsync(int id)
        {
            var student = await _studentRepository.GetByIdAsync(id);
            if (student == null) return null;

            return new StudentGetDto
            {
                Id = student.Id,
                FirstName = student.FirstName,
                LastName = student.LastName,
                IdentificationNumber = student.IdentificationNumber,
                Email = student.Email,
                Phone = student.Phone
            };
        }

        public async Task<ServiceResult> CreateAsync(StudentCreateDto createDto)
        {
            // Validations
            if (string.IsNullOrWhiteSpace(createDto.FirstName))
                return Failure("First name is required.");

            if (createDto.FirstName.Length > 50)
                return Failure("First name cannot exceed 50 characters.");

            if (string.IsNullOrWhiteSpace(createDto.LastName))
                return Failure("Last name is required.");

            if (createDto.LastName.Length > 50)
                return Failure("Last name cannot exceed 50 characters.");

            if (string.IsNullOrWhiteSpace(createDto.IdentificationNumber))
                return Failure("Identification number is required.");

            if (createDto.IdentificationNumber.Length > 20)
                return Failure("Identification number cannot exceed 20 characters.");

            if (string.IsNullOrWhiteSpace(createDto.Email))
                return Failure("Email is required.");

            if (!createDto.Email.Contains("@") || !createDto.Email.Contains("."))
                return Failure("Email format is not valid.");

            if (createDto.Email.Length > 100)
                return Failure("Email cannot exceed 100 characters.");

            if (string.IsNullOrWhiteSpace(createDto.Phone))
                return Failure("Phone is required.");

            if (createDto.Phone.Length > 20)
                return Failure("Phone cannot exceed 20 characters.");

            var exists = await _studentRepository
                .ExistsByIdentificationNumberAsync(createDto.IdentificationNumber);

            if (exists)
                return Failure("A student with this identification number is already registered.");

            var student = new Student
            {
                FirstName = createDto.FirstName.Trim(),
                LastName = createDto.LastName.Trim(),
                IdentificationNumber = createDto.IdentificationNumber.Trim(),
                Email = createDto.Email.Trim(),
                Phone = createDto.Phone.Trim()
            };

            await _studentRepository.AddAsync(student);
            await _studentRepository.SaveChangesAsync();

            return Success("Student created successfully.");
        }

        public async Task<ServiceResult> UpdateAsync(int id, StudentUpdateDto updateDto)
        {
            var student = await _studentRepository.GetByIdAsync(id);
            if (student == null)
                return Failure($"Student with id {id} was not found.");

            // Validations
            if (string.IsNullOrWhiteSpace(updateDto.FirstName))
                return Failure("First name is required.");

            if (updateDto.FirstName.Length > 50)
                return Failure("First name cannot exceed 50 characters.");

            if (string.IsNullOrWhiteSpace(updateDto.LastName))
                return Failure("Last name is required.");

            if (updateDto.LastName.Length > 50)
                return Failure("Last name cannot exceed 50 characters.");

            if (string.IsNullOrWhiteSpace(updateDto.IdentificationNumber))
                return Failure("Identification number is required.");

            if (updateDto.IdentificationNumber.Length > 20)
                return Failure("Identification number cannot exceed 20 characters.");

            if (string.IsNullOrWhiteSpace(updateDto.Email))
                return Failure("Email is required.");

            if (!updateDto.Email.Contains("@") || !updateDto.Email.Contains("."))
                return Failure("Email format is not valid.");

            if (updateDto.Email.Length > 100)
                return Failure("Email cannot exceed 100 characters.");

            if (string.IsNullOrWhiteSpace(updateDto.Phone))
                return Failure("Phone is required.");

            if (updateDto.Phone.Length > 20)
                return Failure("Phone cannot exceed 20 characters.");

            var exists = await _studentRepository
                .ExistsByIdentificationNumberAsync(updateDto.IdentificationNumber);

            if (exists && student.IdentificationNumber != updateDto.IdentificationNumber)
                return Failure("Another student with this identification number is already registered.");

            student.FirstName = updateDto.FirstName.Trim();
            student.LastName = updateDto.LastName.Trim();
            student.IdentificationNumber = updateDto.IdentificationNumber.Trim();
            student.Email = updateDto.Email.Trim();
            student.Phone = updateDto.Phone.Trim();

            _studentRepository.Update(student);
            await _studentRepository.SaveChangesAsync();

            return Success("Student updated successfully.");
        }

        public async Task<ServiceResult> DeleteAsync(int id)
        {
            var student = await _studentRepository.GetByIdAsync(id);
            if (student == null)
                return Failure($"Student with id {id} was not found.");

            _studentRepository.Delete(student);
            await _studentRepository.SaveChangesAsync();

            return Success("Student deleted successfully.");
        }

        public async Task<bool> ExistsByIdentificationNumberAsync(string identificationNumber)
        {
            return await _studentRepository.ExistsByIdentificationNumberAsync(identificationNumber);
        }
    }
}
