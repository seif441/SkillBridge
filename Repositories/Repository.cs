using SkillBridge.Data;
using SkillBridge.Domain.Interfaces.IRepository;
using System.Runtime.InteropServices;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace SkillBridge.Repositories
{
    public class Repository<T> : IRepository<T> where T : class
    {
        private readonly AppDbContext _db;
        private readonly DbSet<T> _table;
        public Repository(AppDbContext db) {
                        _db = db;
                        _table = _db.Set<T>();
        }

        async Task<IEnumerable<T>> IRepository<T>.GetAllAsync()
        {
            return await _table.ToListAsync();
        }

        public async Task<T?> GetByIdAsync(int id)
        {
            return await _table.FindAsync(id);
        }

        public async Task AddAsync(T entity)
        {
            await _table.AddAsync(entity);
            await _db.SaveChangesAsync();
        }

        public async Task UpdateAsync(T entity)
        {
            _table.Update(entity);
            await _db.SaveChangesAsync();
        }

        public async Task DeleteAsync(T entity)
        {
            _table.Remove(entity);
            await _db.SaveChangesAsync();
        }

        public async Task<IEnumerable<T>> GetAllAsyncInclude(Expression<Func<T, bool>>? criteria, params Expression<Func<T, object>>[] includes)
        {
            IQueryable<T> query = _table;

            if (includes != null)
            {
                query = includes.Aggregate(query, (current, include) => current.Include(include));
            }

            if (criteria != null)
            {
                query = query.Where(criteria);
            }

            return await query.ToListAsync();
        }

        public async Task<T?> GetOneAsyncInclude(Expression<Func<T, bool>> criteria, params Expression<Func<T, object>>[] includes)
        {
            IQueryable<T> query = _table;

            if (includes != null)
            {
                query = includes.Aggregate(query, (current, include) => current.Include(include));
            }
            
            return await query.FirstOrDefaultAsync(criteria);
        }
        public async Task<T> GetMinAsync<T> (string propertyName)
        {
            var minvalue=await  _table.MinAsync(e => EF.Property<T>(e, propertyName));
           
            if(minvalue== null)
            {
                throw new Exception("No entities found.");
            }

            return minvalue;

        }

        public async Task<T> GetMaxAsync<T>(string propertyName)
        {
           
            var maxvalue = await _table.MaxAsync(e => EF.Property<T>(e, propertyName));

            if (maxvalue == null)
            {
                throw new Exception("No entities found.");
            }

            return maxvalue;

        }

        public IQueryable<T> GetQueryable()
        {
            return _table.AsQueryable();
        }


    }
}
