using CourseEnrollment.Application.Contract;
using CourseEnrollment.Application.Dtos.Student;
using Microsoft.AspNetCore.Mvc;

namespace CourseEnrollment.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        private readonly IStudentService _studentService;

        public StudentsController(IStudentService studentService)
        {
            _studentService = studentService;
        }

        // GET: api/Students
        [HttpGet]
        public async Task<ActionResult<IEnumerable<StudentGetDto>>> GetStudents()
        {
            var students = await _studentService.GetAllAsync();
            return Ok(students);
        }

        // GET: api/Students/5
        [HttpGet("{id}")]
        public async Task<ActionResult<StudentGetDto>> GetStudent(int id)
        {
            var student = await _studentService.GetByIdAsync(id);
            if (student == null)
                return NotFound($"Student with id {id} was not found.");

            return Ok(student);
        }

        // POST: api/Students
        [HttpPost]
        public async Task<IActionResult> PostStudent(StudentCreateDto studentCreateDto)
        {
            var result = await _studentService.CreateAsync(studentCreateDto);
            if (!result.IsSuccess)
                return BadRequest(result.Message);

            return Ok(result.Message);
        }

        // PUT: api/Students/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutStudent(int id, StudentUpdateDto studentUpdateDto)
        {
            var result = await _studentService.UpdateAsync(id, studentUpdateDto);
            if (!result.IsSuccess)
                return BadRequest(result.Message);

            return NoContent();
        }

        // DELETE: api/Students/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteStudent(int id)
        {
            var result = await _studentService.DeleteAsync(id);
            if (!result.IsSuccess)
                return NotFound(result.Message);

            return NoContent();
        }
    }
}
