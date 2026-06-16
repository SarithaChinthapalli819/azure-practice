using Api.Models;
using Dapper;
using Microsoft.AspNetCore.Identity;
using Microsoft.Data.SqlClient;
using System.Data;

namespace Api.Repository
{
    public class UserRepository : IUserRepository
    { 
        private readonly IConfiguration _configuration;
        public UserRepository(IConfiguration configuration)
        {
            _configuration = configuration;
        }
        public List<UserModel> getUsers()
        {
            var connectionString = _configuration.GetConnectionString("DefaultConnection");
            using(var sqlconnection = new SqlConnection(connectionString))
            {
               sqlconnection.Open();
               return  sqlconnection.Query<UserModel>("GetUsers",CommandType.StoredProcedure).ToList();
            }
        }
    }
}
