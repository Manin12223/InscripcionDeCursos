using CourseEnrollment.Application.Contract;
using CourseEnrollment.Application.Dtos.Enrollment;
using Microsoft.AspNetCore.Mvc;

namespace CourseEnrollment.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EnrollmentsController : ControllerBase
    {
        private readonly IEnrollmentService _enrollmentService;

        public EnrollmentsController(IEnrollmentService enrollmentService)
        {
            _enrollmentService = enrollmentService;
        }

        // GET: api/Enrollments
        [HttpGet]
        public async Task<ActionResult<IEnumerable<EnrollmentGetDto>>> GetEnrollments()
        {
            var enrollments = await _enrollmentService.GetAllAsync();
            return Ok(enrollments);
        }

        // GET: api/Enrollments/5
        [HttpGet("{id}")]
        public async Task<ActionResult<EnrollmentGetDto>> GetEnrollment(int id)
        {
            var enrollment = await _enrollmentService.GetByIdAsync(id);
            if (enrollment == null)
                return NotFound($"Enrollment with id {id} was not found.");

            return Ok(enrollment);
        }

        // POST: api/Enrollments
        [HttpPost]
        public async Task<IActionResult> PostEnrollment(EnrollmentCreateDto enrollmentCreateDto)
        {
            var result = await _enrollmentService.CreateAsync(enrollmentCreateDto);
            if (!result.IsSuccess)
                return BadRequest(result.Message);

            return Ok(result.Message);
        }

        // PUT: api/Enrollments/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutEnrollment(int id, EnrollmentUpdateDto enrollmentUpdateDto)
        {
            var result = await _enrollmentService.UpdateAsync(id, enrollmentUpdateDto);
            if (!result.IsSuccess)
                return BadRequest(result.Message);

            return NoContent();
        }

        // DELETE: api/Enrollments/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEnrollment(int id)
        {
            var result = await _enrollmentService.DeleteAsync(id);
            if (!result.IsSuccess)
                return NotFound(result.Message);

            return NoContent();
        }
    }
}
