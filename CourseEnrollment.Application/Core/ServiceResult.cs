namespace CourseEnrollment.Application.Core
{
    public class ServiceResult
    {
        public bool IsSuccess { get; set; }
        public string Message { get; set; } = string.Empty;

        public static ServiceResult Ok(string message = "Operation completed successfully.")
            => new ServiceResult { IsSuccess = true, Message = message };

        public static ServiceResult Fail(string message)
            => new ServiceResult { IsSuccess = false, Message = message };
    }
}
