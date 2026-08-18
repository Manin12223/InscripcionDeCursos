namespace CourseEnrollment.Application.Core
{
    public abstract class BaseService
    {
        protected ServiceResult Success(string message = "Operation completed successfully.")
        {
            return new ServiceResult { IsSuccess = true, Message = message };
        }

        protected ServiceResult Failure(string message)
        {
            return new ServiceResult { IsSuccess = false, Message = message };
        }
    }
}
