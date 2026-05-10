using System.Linq.Expressions;

namespace SkillBridge.Domain.Interfaces.IRepository
{
    public interface IRepository<T> where T : class
    {
        Task<IEnumerable<T>> GetAllAsync();
        Task<T?> GetByIdAsync(int id);
        Task AddAsync(T entity);
        Task UpdateAsync(T entity);
        Task DeleteAsync(T entity);
        Task<IEnumerable<T>> GetAllAsyncInclude(Expression<Func<T, bool>>? criteria, params Expression<Func<T, object>>[] includes);
        Task<T?> GetOneAsyncInclude(Expression<Func<T, bool>> criteria, params Expression<Func<T, object>>[] includes);

        Task<T> GetMaxAsync<T>(string propertyName);
        Task<T> GetMinAsync<T>(string propertyName);
        IQueryable<T> GetQueryable();

    }
}
