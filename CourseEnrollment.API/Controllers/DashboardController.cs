using CourseEnrollment.Application.Contract;
using Microsoft.AspNetCore.Mvc;

namespace CourseEnrollment.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly ICourseService _courseService;
        private readonly IStudentService _studentService;
        private readonly IEnrollmentService _enrollmentService;

        public DashboardController(
            ICourseService courseService,
            IStudentService studentService,
            IEnrollmentService enrollmentService)
        {
            _courseService = courseService;
            _studentService = studentService;
            _enrollmentService = enrollmentService;
        }

        // GET: api/Dashboard/summary
        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary()
        {
            var courses = await _courseService.GetAllAsync();
            var students = await _studentService.GetAllAsync();
            var enrollments = await _enrollmentService.GetAllAsync();

            var enrollmentList = enrollments.ToList();

            var summary = new
            {
                TotalCourses = courses.Count(),
                TotalStudents = students.Count(),
                TotalEnrollments = enrollmentList.Count,
                PendingEnrollments = enrollmentList.Count(e => e.Status == "Pending"),
                PaidEnrollments = enrollmentList.Count(e => e.Status == "Paid"),
                CancelledEnrollments = enrollmentList.Count(e => e.Status == "Cancelled"),
                TotalRevenue = enrollmentList
                    .Where(e => e.Status == "Paid")
                    .Sum(e => e.AmountPaid)
            };

            return Ok(summary);
        }

        // GET: api/Dashboard/enrollments-by-status
        [HttpGet("enrollments-by-status")]
        public async Task<IActionResult> GetEnrollmentsByStatus()
        {
            var enrollments = await _enrollmentService.GetAllAsync();

            var result = enrollments
                .GroupBy(e => e.Status)
                .Select(g => new { Status = g.Key, Count = g.Count() });

            return Ok(result);
        }

        // GET: api/Dashboard/enrollments-by-course
        [HttpGet("enrollments-by-course")]
        public async Task<IActionResult> GetEnrollmentsByCourse()
        {
            var enrollments = await _enrollmentService.GetAllAsync();

            var result = enrollments
                .GroupBy(e => e.CourseName)
                .Select(g => new
                {
                    CourseName = g.Key,
                    TotalEnrollments = g.Count(),
                    TotalRevenue = g.Where(e => e.Status == "Paid").Sum(e => e.AmountPaid)
                });

            return Ok(result);
        }
    }
}
