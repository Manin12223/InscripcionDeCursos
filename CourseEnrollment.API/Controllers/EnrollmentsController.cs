using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Infrastructure.Interfaces;
using CourseEnrollment.Infrastructure.Models;
using Microsoft.AspNetCore.Mvc;

namespace CourseEnrollment.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EnrollmentsController : ControllerBase
    {
        private readonly IEnrollmentRepository _enrollmentRepository;
        private readonly ICourseRepository _courseRepository;
        private readonly IStudentRepository _studentRepository;

        public EnrollmentsController(
            IEnrollmentRepository enrollmentRepository,
            ICourseRepository courseRepository,
            IStudentRepository studentRepository)
        {
            _enrollmentRepository = enrollmentRepository;
            _courseRepository = courseRepository;
            _studentRepository = studentRepository;
        }

        // GET: api/Enrollments
        [HttpGet]
        public async Task<ActionResult<IEnumerable<EnrollmentModel>>> GetEnrollments()
        {
            var enrollments = await _enrollmentRepository.GetEnrollmentsWithDetailsAsync();

            var enrollmentModels = enrollments.Select(e => new EnrollmentModel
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

            return Ok(enrollmentModels);
        }

        // GET: api/Enrollments/5
        [HttpGet("{id}")]
        public async Task<ActionResult<EnrollmentModel>> GetEnrollment(int id)
        {
            var enrollment = await _enrollmentRepository.GetEnrollmentWithDetailsByIdAsync(id);

            if (enrollment == null)
                return NotFound($"Enrollment with id {id} was not found.");

            var enrollmentModel = new EnrollmentModel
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

            return Ok(enrollmentModel);
        }

        // POST: api/Enrollments
        [HttpPost]
        public async Task<ActionResult<EnrollmentModel>> PostEnrollment(EnrollmentCreateModel enrollmentCreateModel)
        {
            var course = await _courseRepository.GetByIdAsync(enrollmentCreateModel.CourseId);
            if (course == null)
                return NotFound($"Course with id {enrollmentCreateModel.CourseId} was not found.");

            var student = await _studentRepository.GetByIdAsync(enrollmentCreateModel.StudentId);
            if (student == null)
                return NotFound($"Student with id {enrollmentCreateModel.StudentId} was not found.");

            if (course.AvailableSeats <= 0)
                return BadRequest("There are no available seats for this course.");

            var enrollment = new Enrollment
            {
                StudentId = enrollmentCreateModel.StudentId,
                CourseId = enrollmentCreateModel.CourseId,
                EnrollmentDate = DateTime.Now,
                Status = "Pending",
                AmountPaid = enrollmentCreateModel.AmountPaid
            };

            course.AvailableSeats -= 1;
            _courseRepository.Update(course);

            await _enrollmentRepository.AddAsync(enrollment);
            await _enrollmentRepository.SaveChangesAsync();

            var enrollmentModel = new EnrollmentModel
            {
                Id = enrollment.Id,
                StudentId = enrollment.StudentId,
                StudentName = student.FirstName + " " + student.LastName,
                CourseId = enrollment.CourseId,
                CourseName = course.Name,
                EnrollmentDate = enrollment.EnrollmentDate,
                Status = enrollment.Status,
                AmountPaid = enrollment.AmountPaid
            };

            return CreatedAtAction(nameof(GetEnrollment), new { id = enrollment.Id }, enrollmentModel);
        }

        // PUT: api/Enrollments/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutEnrollment(int id, EnrollmentUpdateModel enrollmentUpdateModel)
        {
            var enrollment = await _enrollmentRepository.GetEnrollmentWithDetailsByIdAsync(id);

            if (enrollment == null)
                return NotFound($"Enrollment with id {id} was not found.");

            var validStatuses = new[] { "Pending", "Paid", "Cancelled" };
            if (!validStatuses.Contains(enrollmentUpdateModel.Status))
                return BadRequest("Status must be 'Pending', 'Paid' or 'Cancelled'.");

            if (enrollmentUpdateModel.Status == "Cancelled" && enrollment.Status != "Cancelled")
            {
                enrollment.Course!.AvailableSeats += 1;
                _courseRepository.Update(enrollment.Course);
            }

            if (enrollment.Status == "Cancelled" && enrollmentUpdateModel.Status != "Cancelled")
            {
                if (enrollment.Course!.AvailableSeats <= 0)
                    return BadRequest("There are no available seats to reactivate this enrollment.");

                enrollment.Course.AvailableSeats -= 1;
                _courseRepository.Update(enrollment.Course);
            }

            enrollment.Status = enrollmentUpdateModel.Status;
            enrollment.AmountPaid = enrollmentUpdateModel.AmountPaid;

            _enrollmentRepository.Update(enrollment);
            await _enrollmentRepository.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Enrollments/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEnrollment(int id)
        {
            var enrollment = await _enrollmentRepository.GetEnrollmentWithDetailsByIdAsync(id);

            if (enrollment == null)
                return NotFound($"Enrollment with id {id} was not found.");

            if (enrollment.Status != "Cancelled")
            {
                enrollment.Course!.AvailableSeats += 1;
                _courseRepository.Update(enrollment.Course);
            }

            _enrollmentRepository.Delete(enrollment);
            await _enrollmentRepository.SaveChangesAsync();

            return NoContent();
        }
    }
}
