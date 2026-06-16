using Api.Models;

namespace Api.Repository
{
    public interface IUserRepository
    {
        List<UserModel> getUsers();
    }
}
