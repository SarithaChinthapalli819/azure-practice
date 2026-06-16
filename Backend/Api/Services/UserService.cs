using Api.Models;
using Api.Repository;

namespace Api.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        public UserService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }
        public List<UserModel> getUsers()
        {
            return _userRepository.getUsers();   
        }
    }
}
