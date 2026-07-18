namespace CourseEnrollment.Domain.Core.Entities
{
    public class Course : BaseEntity
    {
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public int TotalSeats { get; set; }
        public int AvailableSeats { get; set; }

        // Navigation property
        public ICollection<Enrollment>? Enrollments { get; set; }
    }
}
