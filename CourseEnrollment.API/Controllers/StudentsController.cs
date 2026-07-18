using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Infrastructure.Interfaces;
using CourseEnrollment.Infrastructure.Models;
using Microsoft.AspNetCore.Mvc;

namespace CourseEnrollment.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        private readonly IStudentRepository _studentRepository;

        public StudentsController(IStudentRepository studentRepository)
        {
            _studentRepository = studentRepository;
        }

        // GET: api/Students
        [HttpGet]
        public async Task<ActionResult<IEnumerable<StudentModel>>> GetStudents()
        {
            var students = await _studentRepository.GetAllAsync();

            var studentModels = students.Select(s => new StudentModel
            {
                Id = s.Id,
                FirstName = s.FirstName,
                LastName = s.LastName,
                IdentificationNumber = s.IdentificationNumber,
                Email = s.Email,
                Phone = s.Phone
            });

            return Ok(studentModels);
        }

        // GET: api/Students/5
        [HttpGet("{id}")]
        public async Task<ActionResult<StudentModel>> GetStudent(int id)
        {
            var student = await _studentRepository.GetByIdAsync(id);

            if (student == null)
                return NotFound($"Student with id {id} was not found.");

            var studentModel = new StudentModel
            {
                Id = student.Id,
                FirstName = student.FirstName,
                LastName = student.LastName,
                IdentificationNumber = student.IdentificationNumber,
                Email = student.Email,
                Phone = student.Phone
            };

            return Ok(studentModel);
        }

        // POST: api/Students
        [HttpPost]
        public async Task<ActionResult<StudentModel>> PostStudent(StudentCreateModel studentCreateModel)
        {
            var exists = await _studentRepository
                .ExistsByIdentificationNumberAsync(studentCreateModel.IdentificationNumber);

            if (exists)
                return BadRequest("A student with this identification number is already registered.");

            var student = new Student
            {
                FirstName = studentCreateModel.FirstName,
                LastName = studentCreateModel.LastName,
                IdentificationNumber = studentCreateModel.IdentificationNumber,
                Email = studentCreateModel.Email,
                Phone = studentCreateModel.Phone
            };

            await _studentRepository.AddAsync(student);
            await _studentRepository.SaveChangesAsync();

            var studentModel = new StudentModel
            {
                Id = student.Id,
                FirstName = student.FirstName,
                LastName = student.LastName,
                IdentificationNumber = student.IdentificationNumber,
                Email = student.Email,
                Phone = student.Phone
            };

            return CreatedAtAction(nameof(GetStudent), new { id = student.Id }, studentModel);
        }

        // PUT: api/Students/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutStudent(int id, StudentUpdateModel studentUpdateModel)
        {
            var student = await _studentRepository.GetByIdAsync(id);

            if (student == null)
                return NotFound($"Student with id {id} was not found.");

            var exists = await _studentRepository
                .ExistsByIdentificationNumberAsync(studentUpdateModel.IdentificationNumber);

            if (exists && student.IdentificationNumber != studentUpdateModel.IdentificationNumber)
                return BadRequest("Another student with this identification number is already registered.");

            student.FirstName = studentUpdateModel.FirstName;
            student.LastName = studentUpdateModel.LastName;
            student.IdentificationNumber = studentUpdateModel.IdentificationNumber;
            student.Email = studentUpdateModel.Email;
            student.Phone = studentUpdateModel.Phone;

            _studentRepository.Update(student);
            await _studentRepository.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Students/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteStudent(int id)
        {
            var student = await _studentRepository.GetByIdAsync(id);

            if (student == null)
                return NotFound($"Student with id {id} was not found.");

            _studentRepository.Delete(student);
            await _studentRepository.SaveChangesAsync();

            return NoContent();
        }
    }
}
