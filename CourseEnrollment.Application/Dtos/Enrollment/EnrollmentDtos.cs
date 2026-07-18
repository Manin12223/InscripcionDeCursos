namespace CourseEnrollment.Application.Dtos.Enrollment
{
    public class EnrollmentGetDto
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

    public class EnrollmentCreateDto
    {
        public int StudentId { get; set; }
        public int CourseId { get; set; }
        public decimal AmountPaid { get; set; }
    }

    public class EnrollmentUpdateDto
    {
        public string Status { get; set; } = string.Empty;
        public decimal AmountPaid { get; set; }
    }
}
