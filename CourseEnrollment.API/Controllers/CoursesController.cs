using CourseEnrollment.Domain.Core.Entities;
using CourseEnrollment.Infrastructure.Interfaces;
using CourseEnrollment.Infrastructure.Models;
using Microsoft.AspNetCore.Mvc;

namespace CourseEnrollment.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CoursesController : ControllerBase
    {
        private readonly ICourseRepository _courseRepository;

        public CoursesController(ICourseRepository courseRepository)
        {
            _courseRepository = courseRepository;
        }

        // GET: api/Courses
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CourseModel>>> GetCourses()
        {
            var courses = await _courseRepository.GetAllAsync();

            var courseModels = courses.Select(c => new CourseModel
            {
                Id = c.Id,
                Name = c.Name,
                Description = c.Description,
                TotalSeats = c.TotalSeats,
                AvailableSeats = c.AvailableSeats
            });

            return Ok(courseModels);
        }

        // GET: api/Courses/5
        [HttpGet("{id}")]
        public async Task<ActionResult<CourseModel>> GetCourse(int id)
        {
            var course = await _courseRepository.GetByIdAsync(id);

            if (course == null)
                return NotFound($"Course with id {id} was not found.");

            var courseModel = new CourseModel
            {
                Id = course.Id,
                Name = course.Name,
                Description = course.Description,
                TotalSeats = course.TotalSeats,
                AvailableSeats = course.AvailableSeats
            };

            return Ok(courseModel);
        }

        // POST: api/Courses
        [HttpPost]
        public async Task<ActionResult<CourseModel>> PostCourse(CourseCreateModel courseCreateModel)
        {
            if (courseCreateModel.TotalSeats <= 0)
                return BadRequest("Total seats must be greater than zero.");

            var course = new Course
            {
                Name = courseCreateModel.Name,
                Description = courseCreateModel.Description,
                TotalSeats = courseCreateModel.TotalSeats,
                AvailableSeats = courseCreateModel.TotalSeats
            };

            await _courseRepository.AddAsync(course);
            await _courseRepository.SaveChangesAsync();

            var courseModel = new CourseModel
            {
                Id = course.Id,
                Name = course.Name,
                Description = course.Description,
                TotalSeats = course.TotalSeats,
                AvailableSeats = course.AvailableSeats
            };

            return CreatedAtAction(nameof(GetCourse), new { id = course.Id }, courseModel);
        }

        // PUT: api/Courses/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCourse(int id, CourseUpdateModel courseUpdateModel)
        {
            var course = await _courseRepository.GetByIdAsync(id);

            if (course == null)
                return NotFound($"Course with id {id} was not found.");

            if (courseUpdateModel.AvailableSeats < 0)
                return BadRequest("Available seats cannot be negative.");

            course.Name = courseUpdateModel.Name;
            course.Description = courseUpdateModel.Description;
            course.TotalSeats = courseUpdateModel.TotalSeats;
            course.AvailableSeats = courseUpdateModel.AvailableSeats;

            _courseRepository.Update(course);
            await _courseRepository.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Courses/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCourse(int id)
        {
            var course = await _courseRepository.GetByIdAsync(id);

            if (course == null)
                return NotFound($"Course with id {id} was not found.");

            _courseRepository.Delete(course);
            await _courseRepository.SaveChangesAsync();

            return NoContent();
        }
    }
}
