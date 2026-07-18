namespace CourseEnrollment.Application.Core
{
    public interface IBaseService<TGetDto, TCreateDto, TUpdateDto>
    {
        Task<IEnumerable<TGetDto>> GetAllAsync();
        Task<TGetDto?> GetByIdAsync(int id);
        Task<ServiceResult> CreateAsync(TCreateDto createDto);
        Task<ServiceResult> UpdateAsync(int id, TUpdateDto updateDto);
        Task<ServiceResult> DeleteAsync(int id);
    }
}
