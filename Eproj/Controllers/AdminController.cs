using Microsoft.AspNetCore.Mvc;

namespace Eproj.Controllers
{
    public class AdminController : Controller
    {
        public IActionResult dashboard()
        {
            return View();
        }
    }
}
