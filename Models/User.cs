namespace httponly.Models
{
    public class User
    {
        public int Id { get; set; }
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty; // En producción se debe hashear
        public string Role { get; set; } = string.Empty;     // "usuario" o "master"

    }
}
