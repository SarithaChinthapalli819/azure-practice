using Api.Models;

namespace Api.Services
{
    public interface IUserService
    {
        List<UserModel> getUsers();
    }
}
