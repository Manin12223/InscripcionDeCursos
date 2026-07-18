namespace CourseEnrollment.Infrastructure.Models
{
    public class EnrollmentModel
    {
        public int Id { get; set; }
        public int StudentId { get; set; }
        public string StudentName { get; set; } = string.Empty;
        public int CourseId { get; set; }
        public string CourseName { get; set; } = string.Empty;
        public DateTime EnrollmentDate { get; set; }
        public string Status { get; set; } = string.Empty;
        public decimal AmountPaid { get; set; }
    }

    public class EnrollmentCreateModel
    {
        public int StudentId { get; set; }
        public int CourseId { get; set; }
        public decimal AmountPaid { get; set; }
    }

    public class EnrollmentUpdateModel
    {
        public string Status { get; set; } = string.Empty;
        public decimal AmountPaid { get; set; }
    }
}
