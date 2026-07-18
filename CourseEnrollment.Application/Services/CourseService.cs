using CourseEnrollment.Application.Contract;
using CourseEnrollment.Application.Core;
using CourseEnrollment.Application.Dtos.Course;
using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Infrastructure.Interfaces;

namespace CourseEnrollment.Application.Services
{
    public class CourseService : BaseService, ICourseService
    {
        private readonly ICourseRepository _courseRepository;

        public CourseService(ICourseRepository courseRepository)
        {
            _courseRepository = courseRepository;
        }

        public async Task<IEnumerable<CourseGetDto>> GetAllAsync()
        {
            var courses = await _courseRepository.GetAllAsync();

            return courses.Select(c => new CourseGetDto
            {
                Id = c.Id,
                Name = c.Name,
                Description = c.Description,
                TotalSeats = c.TotalSeats,
                AvailableSeats = c.AvailableSeats
            });
        }

        public async Task<CourseGetDto?> GetByIdAsync(int id)
        {
            var course = await _courseRepository.GetByIdAsync(id);
            if (course == null) return null;

            return new CourseGetDto
            {
                Id = course.Id,
                Name = course.Name,
                Description = course.Description,
                TotalSeats = course.TotalSeats,
                AvailableSeats = course.AvailableSeats
            };
        }

        public async Task<ServiceResult> CreateAsync(CourseCreateDto createDto)
        {
            // Validations
            if (string.IsNullOrWhiteSpace(createDto.Name))
                return Failure("Course name is required.");

            if (createDto.Name.Length > 100)
                return Failure("Course name cannot exceed 100 characters.");

            if (string.IsNullOrWhiteSpace(createDto.Description))
                return Failure("Course description is required.");

            if (createDto.TotalSeats <= 0)
                return Failure("Total seats must be greater than zero.");

            if (createDto.TotalSeats > 500)
                return Failure("Total seats cannot exceed 500.");

            var course = new Course
            {
                Name = createDto.Name.Trim(),
                Description = createDto.Description.Trim(),
                TotalSeats = createDto.TotalSeats,
                AvailableSeats = createDto.TotalSeats
            };

            await _courseRepository.AddAsync(course);
            await _courseRepository.SaveChangesAsync();

            return Success("Course created successfully.");
        }

        public async Task<ServiceResult> UpdateAsync(int id, CourseUpdateDto updateDto)
        {
            var course = await _courseRepository.GetByIdAsync(id);
            if (course == null)
                return Failure($"Course with id {id} was not found.");

            // Validations
            if (string.IsNullOrWhiteSpace(updateDto.Name))
                return Failure("Course name is required.");

            if (updateDto.Name.Length > 100)
                return Failure("Course name cannot exceed 100 characters.");

            if (string.IsNullOrWhiteSpace(updateDto.Description))
                return Failure("Course description is required.");

            if (updateDto.TotalSeats <= 0)
                return Failure("Total seats must be greater than zero.");

            if (updateDto.AvailableSeats < 0)
                return Failure("Available seats cannot be negative.");

            if (updateDto.AvailableSeats > updateDto.TotalSeats)
                return Failure("Available seats cannot exceed total seats.");

            course.Name = updateDto.Name.Trim();
            course.Description = updateDto.Description.Trim();
            course.TotalSeats = updateDto.TotalSeats;
            course.AvailableSeats = updateDto.AvailableSeats;

            _courseRepository.Update(course);
            await _courseRepository.SaveChangesAsync();

            return Success("Course updated successfully.");
        }

        public async Task<ServiceResult> DeleteAsync(int id)
        {
            var course = await _courseRepository.GetByIdAsync(id);
            if (course == null)
                return Failure($"Course with id {id} was not found.");

            _courseRepository.Delete(course);
            await _courseRepository.SaveChangesAsync();

            return Success("Course deleted successfully.");
        }

        public async Task<bool> HasAvailableSeatsAsync(int courseId)
        {
            return await _courseRepository.HasAvailableSeatsAsync(courseId);
        }
    }
}
