using CourseEnrollment.Application.Contract;
using CourseEnrollment.Application.Core;
using CourseEnrollment.Application.Dtos.Enrollment;
using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Infrastructure.Interfaces;

namespace CourseEnrollment.Application.Services
{
    public class EnrollmentService : BaseService, IEnrollmentService
    {
        private readonly IEnrollmentRepository _enrollmentRepository;
        private readonly ICourseRepository _courseRepository;
        private readonly IStudentRepository _studentRepository;

        public EnrollmentService(
            IEnrollmentRepository enrollmentRepository,
            ICourseRepository courseRepository,
            IStudentRepository studentRepository)
        {
            _enrollmentRepository = enrollmentRepository;
            _courseRepository = courseRepository;
            _studentRepository = studentRepository;
        }

        public async Task<IEnumerable<EnrollmentGetDto>> GetAllAsync()
        {
            var enrollments = await _enrollmentRepository.GetEnrollmentsWithDetailsAsync();

            return enrollments.Select(e => new EnrollmentGetDto
            {
                Id = e.Id,
                StudentId = e.StudentId,
                StudentName = e.Student!.FirstName + " " + e.Student!.LastName,
                CourseId = e.CourseId,
                CourseName = e.Course!.Name,
                EnrollmentDate = e.EnrollmentDate,
                Status = e.Status,
                AmountPaid = e.AmountPaid
            });
        }

        public async Task<EnrollmentGetDto?> GetByIdAsync(int id)
        {
            var enrollment = await _enrollmentRepository.GetEnrollmentWithDetailsByIdAsync(id);
            if (enrollment == null) return null;

            return new EnrollmentGetDto
            {
                Id = enrollment.Id,
                StudentId = enrollment.StudentId,
                StudentName = enrollment.Student!.FirstName + " " + enrollment.Student!.LastName,
                CourseId = enrollment.CourseId,
                CourseName = enrollment.Course!.Name,
                EnrollmentDate = enrollment.EnrollmentDate,
                Status = enrollment.Status,
                AmountPaid = enrollment.AmountPaid
            };
        }

        public async Task<ServiceResult> CreateAsync(EnrollmentCreateDto createDto)
        {
            // Validations
            if (createDto.StudentId <= 0)
                return Failure("A valid student must be selected.");

            if (createDto.CourseId <= 0)
                return Failure("A valid course must be selected.");

            if (createDto.AmountPaid < 0)
                return Failure("Amount paid cannot be negative.");

            var student = await _studentRepository.GetByIdAsync(createDto.StudentId);
            if (student == null)
                return Failure($"Student with id {createDto.StudentId} was not found.");

            var course = await _courseRepository.GetByIdAsync(createDto.CourseId);
            if (course == null)
                return Failure($"Course with id {createDto.CourseId} was not found.");

            if (course.AvailableSeats <= 0)
                return Failure("There are no available seats for this course.");

            var enrollment = new Enrollment
            {
                StudentId = createDto.StudentId,
                CourseId = createDto.CourseId,
                EnrollmentDate = DateTime.Now,
                Status = "Pending",
                AmountPaid = createDto.AmountPaid
            };

            course.AvailableSeats -= 1;
            _courseRepository.Update(course);

            await _enrollmentRepository.AddAsync(enrollment);
            await _enrollmentRepository.SaveChangesAsync();

            return Success("Enrollment created successfully.");
        }

        public async Task<ServiceResult> UpdateAsync(int id, EnrollmentUpdateDto updateDto)
        {
            var enrollment = await _enrollmentRepository.GetEnrollmentWithDetailsByIdAsync(id);
            if (enrollment == null)
                return Failure($"Enrollment with id {id} was not found.");

            // Validations
            if (string.IsNullOrWhiteSpace(updateDto.Status))
                return Failure("Status is required.");

            var validStatuses = new[] { "Pending", "Paid", "Cancelled" };
            if (!validStatuses.Contains(updateDto.Status))
                return Failure("Status must be 'Pending', 'Paid' or 'Cancelled'.");

            if (updateDto.AmountPaid < 0)
                return Failure("Amount paid cannot be negative.");

            if (updateDto.Status == "Cancelled" && enrollment.Status != "Cancelled")
            {
                enrollment.Course!.AvailableSeats += 1;
                _courseRepository.Update(enrollment.Course);
            }

            if (enrollment.Status == "Cancelled" && updateDto.Status != "Cancelled")
            {
                if (enrollment.Course!.AvailableSeats <= 0)
                    return Failure("There are no available seats to reactivate this enrollment.");

                enrollment.Course.AvailableSeats -= 1;
                _courseRepository.Update(enrollment.Course);
            }

            enrollment.Status = updateDto.Status;
            enrollment.AmountPaid = updateDto.AmountPaid;

            _enrollmentRepository.Update(enrollment);
            await _enrollmentRepository.SaveChangesAsync();

            return Success("Enrollment updated successfully.");
        }

        public async Task<ServiceResult> DeleteAsync(int id)
        {
            var enrollment = await _enrollmentRepository.GetEnrollmentWithDetailsByIdAsync(id);
            if (enrollment == null)
                return Failure($"Enrollment with id {id} was not found.");

            if (enrollment.Status != "Cancelled")
            {
                enrollment.Course!.AvailableSeats += 1;
                _courseRepository.Update(enrollment.Course);
            }

            _enrollmentRepository.Delete(enrollment);
            await _enrollmentRepository.SaveChangesAsync();

            return Success("Enrollment deleted successfully.");
        }
    }
}
